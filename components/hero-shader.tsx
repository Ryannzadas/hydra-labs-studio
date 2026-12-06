"use client";

import { useSyncExternalStore } from "react";
import { RadialGradient, Satin, Shader } from "shaders/react";

// Fundo do topo: seda roxa escura (feita no Shaders.com).
// Sem WebGPU o canvas fica transparente e as manchas em CSS por baixo continuam aparecendo.
export function HeroShader({ className }: { className?: string }) {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  // No celular a esfera fica em cima e o texto embaixo: o brilho sobe pra trás da esfera.
  const stacked = useMedia("(max-width: 1023px)");

  return (
    <Shader className={className} aria-hidden="true">
      <Satin
        color="#120726"
        highlightColor="#7c4ae8"
        foldCount={5}
        foldDirection={70}
        fiberAngle={70}
        foldWidth={0.2}
        pinning={0.2}
        gloss={0.55}
        sheen={0.25}
        bloom={0.2}
        weave={0.05}
        fill={0.05}
        lightAngle={200}
        breeze={0.35}
        speed={still ? 0 : 0.35}
      />
      <RadialGradient
        center={stacked ? { x: 0.5, y: 0.22 } : { x: 0.7, y: 0.5 }}
        aspect={stacked ? 1 : 1.3}
        radius={stacked ? 0.55 : 1}
        colorSpace="oklab"
        stops={[
          { color: "#09070f00", position: 0 },
          { color: "#09070f00", position: 0.25 },
          { color: "#09070fe6", position: 0.75 },
          { color: "#09070f", position: 1 },
        ]}
      />
    </Shader>
  );
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}
