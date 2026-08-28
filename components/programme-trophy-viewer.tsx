"use client";

import dynamic from "next/dynamic";

const ModelViewer = dynamic(() => import("./ModelViewer"), {
  ssr: false,
  loading: () => <div className="grid h-full w-full place-items-center text-[10px] font-bold uppercase tracking-[.2em] text-ink/45">Preparing award model</div>,
});

export function ProgrammeTrophyViewer() {
  return (
    <div className="absolute inset-0">
      <ModelViewer
        url="/models/global-synergy-award-old.glb"
        width="100%"
        height="100%"
        defaultRotationX={18}
        defaultRotationY={-6}
        minZoomDistance={0.65}
        maxZoomDistance={2.2}
        ambientIntensity={0.24}
        keyLightIntensity={3.1}
        fillLightIntensity={0.85}
        rimLightIntensity={2.25}
        environmentPreset="studio"
        autoFrame
        enableMouseParallax={false}
        enableHoverRotation={false}
        enableManualRotation
        enableManualZoom={false}
        showScreenshotButton={false}
        fadeIn
        autoRotate
        autoRotateSpeed={0.1}
        modelVerticalOffset={0}
        materialTreatment="premium-gold"
      />
    </div>
  );
}
