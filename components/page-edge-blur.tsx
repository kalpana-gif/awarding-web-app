"use client";

import GradualBlur from "./GradualBlur";

export function PageEdgeBlur() {
  const blurProps = {
    target: "page" as const,
    height: "7rem",
    strength: 4.25,
    divCount: 7,
    curve: "ease-out" as const,
    exponential: true,
    opacity: 1,
    zIndex: -90,
  };

  return (
    <div aria-hidden="true">
      <GradualBlur {...blurProps} position="top" className="page-top-blur" />
    </div>
  );
}
