"use client";

import { useEffect, useState, type CSSProperties } from "react";

const ASSETS = "https://polo-pecan-73837341.figma.site/_assets/v11";

type Avatar = {
  src: string;
  orbit: 1 | 2 | 3 | 4;
  angle: number;
  radius: number;
  size: number;
  /** Border radius: "round" | pixel value for squircles. */
  shape: "round" | 20 | 24;
  glow: string;
  delay: number;
};

const AVATARS: Avatar[] = [
  { src: `${ASSETS}/aa51718fb3af3637e6d666b6543fc27a175fada6.png`, orbit: 1, angle: 270, radius: 177, size: 58, shape: 20, glow: "rgba(160, 104, 255, 0.55)", delay: 0.6 },
  { src: `${ASSETS}/ca755f7f93c1126fb8bdbf99ab364a33aa9ab272.png`, orbit: 2, angle: 60, radius: 251, size: 58, shape: "round", glow: "rgba(255, 210, 80, 0.55)", delay: 0.8 },
  { src: `${ASSETS}/dc01064c7093dcc32674876ee3cf5e41c4a485c6.png`, orbit: 2, angle: 180, radius: 251, size: 78, shape: "round", glow: "rgba(255, 120, 200, 0.55)", delay: 1.0 },
  { src: `${ASSETS}/d5470a58b02388336141575048720f19a50de832.png`, orbit: 2, angle: 300, radius: 251, size: 58, shape: 20, glow: "rgba(90, 150, 255, 0.55)", delay: 1.2 },
  { src: `${ASSETS}/018736aa5d0275c4ce56cfebaf2ae3007d81ca1e.png`, orbit: 3, angle: 130, radius: 325, size: 88, shape: "round", glow: "rgba(255, 120, 200, 0.55)", delay: 1.4 },
  { src: `${ASSETS}/c76d8a0b99676de31c014344bfaf75bad090758d.png`, orbit: 4, angle: 30, radius: 399, size: 58, shape: "round", glow: "rgba(160, 104, 255, 0.55)", delay: 1.6 },
  { src: `${ASSETS}/7b1b5f039de7b54cc9913e96c1923c3b15a157fa.png`, orbit: 4, angle: 95, radius: 399, size: 88, shape: 24, glow: "rgba(255, 160, 80, 0.55)", delay: 1.8 },
  { src: `${ASSETS}/9ae171d8895199349755c43fbff00e122221a027.png`, orbit: 4, angle: 220, radius: 399, size: 88, shape: 24, glow: "rgba(255, 120, 200, 0.55)", delay: 2.0 },
  { src: `${ASSETS}/926c9eb7b4bc1df846fa0e39f0b0dc3fefd80671.png`, orbit: 4, angle: 320, radius: 399, size: 58, shape: "round", glow: "rgba(160, 104, 255, 0.55)", delay: 2.3 },
];

/**
 * Animates 0 → target over `duration` ms with easeOutCubic,
 * starting after `delay` ms.
 */
function useCountUp(target: number, duration = 2000, delay = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now() + delay;

    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, delay]);

  return value;
}

function AvatarNode({ avatar }: { avatar: Avatar }) {
  const posStyle = {
    "--angle": `${avatar.angle}deg`,
    "--radius": `${avatar.radius}px`,
  } as CSSProperties;

  const imgStyle = {
    width: avatar.size,
    height: avatar.size,
    borderRadius: avatar.shape === "round" ? "50%" : `${avatar.shape}px`,
    "--glow": avatar.glow,
    "--delay": `${avatar.delay}s`,
  } as CSSProperties;

  return (
    <div className="avatar-pos" style={posStyle}>
      <div className={`counter-${avatar.orbit}`}>
        <img className="avatar-img" style={imgStyle} src={avatar.src} alt="" />
      </div>
    </div>
  );
}

/**
 * Four concentric rotating orbits with a live specialist counter in the
 * middle and avatars pinned along each ring. Counter-rotating wrappers
 * keep the center stat and avatars upright while the orbits spin.
 */
export default function Circles() {
  const count = useCountUp(20);

  return (
    <div className="circles">
      {([1, 2, 3, 4] as const).map((orbit) => (
        <div key={orbit} className={`orbit orbit-${orbit}`}>
          {orbit === 1 && (
            <div className="orbit-center counter-1">
              <div>
                <div className="orbit-count">{count}k+</div>
                <div className="orbit-count-label">Specialists</div>
              </div>
            </div>
          )}
          {AVATARS.filter((a) => a.orbit === orbit).map((a) => (
            <AvatarNode key={a.src + a.angle} avatar={a} />
          ))}
        </div>
      ))}
    </div>
  );
}
