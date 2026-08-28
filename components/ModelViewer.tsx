"use client";

import { Suspense, useEffect, useLayoutEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export interface ViewerProps {
  url: string;
  width?: number | string;
  height?: number | string;
  defaultRotationX?: number;
  defaultRotationY?: number;
  minZoomDistance?: number;
  maxZoomDistance?: number;
  enableMouseParallax?: boolean;
  enableManualRotation?: boolean;
  enableHoverRotation?: boolean;
  enableManualZoom?: boolean;
  ambientIntensity?: number;
  keyLightIntensity?: number;
  fillLightIntensity?: number;
  rimLightIntensity?: number;
  environmentPreset?: "city" | "sunset" | "night" | "dawn" | "studio" | "apartment" | "forest" | "park" | "none";
  autoFrame?: boolean;
  showScreenshotButton?: boolean;
  fadeIn?: boolean;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  modelVerticalOffset?: number;
  materialTreatment?: "default" | "premium-gold";
  onModelLoaded?: () => void;
}

function enhancePremiumGold(source: THREE.Material) {
  const material = source.clone();

  if (!(material instanceof THREE.MeshStandardMaterial)) {
    material.needsUpdate = true;
    return material;
  }

  const hasTextureDetail = Boolean(material.map || material.normalMap || material.roughnessMap || material.metalnessMap);
  const isDarkBronze = material.name === "Material.001";
  const isSculpturalGold = material.name === "Material.003";

  material.color.set(
    hasTextureDetail
      ? "#d9a33a"
      : isDarkBronze
        ? "#5c3319"
        : isSculpturalGold
          ? "#e7ba55"
          : "#d9a33a",
  );
  material.metalness = hasTextureDetail ? 0.9 : isDarkBronze ? 0.84 : 0.92;
  material.roughness = hasTextureDetail ? 0.34 : isDarkBronze ? 0.32 : 0.24;
  material.envMapIntensity = 1.75;

  if (material instanceof THREE.MeshPhysicalMaterial) {
    material.clearcoat = isDarkBronze ? 0.22 : 0.4;
    material.clearcoatRoughness = isDarkBronze ? 0.22 : 0.14;
  }

  material.needsUpdate = true;
  return material;
}

function AwardModel({ url, modelVerticalOffset = 0, materialTreatment = "default", onModelLoaded }: Pick<ViewerProps, "url" | "modelVerticalOffset" | "materialTreatment" | "onModelLoaded">) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);

  useLayoutEffect(() => {
    // Start from the model's native transform before measuring it. This makes
    // live updates and prop changes re-frame the asset consistently.
    model.position.set(0, 0, 0);
    model.rotation.set(0, 0, 0);
    model.scale.set(1, 1, 1);
    model.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z) || 1;
    // Keep a generous margin around portrait models. The award is deliberately
    // framed as an object within the editorial panel rather than filling it edge-to-edge.
    const scale = 0.9 / largestDimension;

    model.scale.setScalar(scale);
    bounds.setFromObject(model);
    const scaledCenter = bounds.getCenter(new THREE.Vector3());
    model.position.set(-scaledCenter.x, -bounds.min.y + modelVerticalOffset, -scaledCenter.z);

    model.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      node.castShadow = true;
      node.receiveShadow = true;
      const sourceMaterials = Array.isArray(node.material) ? node.material : [node.material];
      const materials = sourceMaterials.map((material) => {
        if (materialTreatment === "premium-gold") return enhancePremiumGold(material);
        material.needsUpdate = true;
        return material;
      });
      node.material = Array.isArray(node.material) ? materials : materials[0];
    });

    onModelLoaded?.();
  }, [materialTreatment, model, modelVerticalOffset, onModelLoaded]);

  return <primitive object={model} />;
}

function LoadingState() {
  return <Html center><span className="rounded-full border border-white/50 bg-black/30 px-3 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white">Loading award</span></Html>;
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

const ModelViewer = ({
  url,
  width = "100%",
  height = "100%",
  defaultRotationX = 18,
  defaultRotationY = -6,
  minZoomDistance = 2.4,
  maxZoomDistance = 5,
  enableManualRotation = true,
  enableManualZoom = false,
  ambientIntensity = 0.55,
  keyLightIntensity = 2.4,
  fillLightIntensity = 0.9,
  rimLightIntensity = 1.6,
  autoRotate = false,
  autoRotateSpeed = 0.24,
  modelVerticalOffset = 0,
  materialTreatment = "default",
  onModelLoaded,
}: ViewerProps) => {
  useEffect(() => {
    useGLTF.preload(url);
  }, [url]);

  return (
    <div className="relative" style={{ width, height, touchAction: "pan-y pinch-zoom" }}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ fov: 36, position: [0, 0.72, 5.1], near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true }}
        style={{ touchAction: "pan-y pinch-zoom" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1;
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={ambientIntensity} />
        <hemisphereLight args={["#fff8e6", "#3d2b52", 0.42]} />
        <directionalLight position={[4, 5, 5]} intensity={keyLightIntensity} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <spotLight position={[2.5, 4, 5]} angle={0.48} penumbra={1} intensity={keyLightIntensity * 1.15} color="#fff2c5" castShadow />
        <directionalLight position={[-4, 2, 3]} intensity={fillLightIntensity} color="#bda5e8" />
        <directionalLight position={[0, 5, -4]} intensity={rimLightIntensity} color="#ffd56e" />
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={5} color="#fff4cf" position={[4, 4, 3]} scale={[5, 5, 1]} />
          <Lightformer form="ring" intensity={3} color="#d5c2ff" position={[-4, 2, -2]} scale={[5, 5, 1]} />
          <Lightformer form="rect" intensity={2.5} color="#f6bd57" position={[0, -2, 4]} scale={[3, 2, 1]} />
        </Environment>

        <group rotation={[toRadians(defaultRotationY), toRadians(defaultRotationX), 0]}>
          <Suspense fallback={<LoadingState />}>
            <AwardModel url={url} modelVerticalOffset={modelVerticalOffset} materialTreatment={materialTreatment} onModelLoaded={onModelLoaded} />
          </Suspense>
        </group>
        <ContactShadows position={[0, 0.002, 0]} opacity={0.38} scale={5.5} blur={2.2} far={3.8} />
        <OrbitControls
          enablePan={false}
          enableRotate={enableManualRotation}
          enableZoom={enableManualZoom}
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
          minDistance={minZoomDistance}
          maxDistance={maxZoomDistance}
          minPolarAngle={Math.PI / 3.3}
          maxPolarAngle={Math.PI / 1.65}
          target={[0, 0.5, 0]}
        />
      </Canvas>
    </div>
  );
};

export default ModelViewer;
