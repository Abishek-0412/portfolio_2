import { motion, useReducedMotion } from "framer-motion";
import type { ProjectVisual as Visual } from "../../data";
import { CommitTerminal } from "./CommitTerminal";

type ImageVisual = Extract<Visual, { kind: "image" }>;

/** A phone or device render that floats gently, inside two rings for the phone. */
function DeviceImage({ v }: { v: ImageVisual }) {
  const reduce = useReducedMotion();
  const phone = v.frame === "phone";
  return (
    <>
      {phone && (
        <>
          <span className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 md:h-72 md:w-72" />
          <span className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] md:h-[22rem] md:w-[22rem]" />
        </>
      )}
      <motion.img
        src={v.src}
        alt={v.alt}
        loading="lazy"
        className={`relative h-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)] ${phone ? "w-[min(52%,200px)]" : "w-[min(88%,380px)]"}`}
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={reduce ? undefined : { duration: 6.5, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
      />
    </>
  );
}

/** An app screenshot set like a window that runs off the panel's edge, so it reads as the real product. */
function ScreenImage({ v }: { v: ImageVisual }) {
  return (
    <img
      src={v.src}
      alt={v.alt}
      loading="lazy"
      width={1600}
      height={1000}
      className="absolute top-[14%] left-[9%] w-[150%] max-w-none rounded-xl border border-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] md:top-[16%] md:left-[10%] md:w-[170%]"
    />
  );
}

/** Picks the renderer for a visual; TypeScript checks every kind is handled. */
function render(visual: Visual) {
  switch (visual.kind) {
    case "terminal":
      return <CommitTerminal title={visual.title} lines={visual.lines} />;
    case "image":
      return visual.frame === "screen" ? <ScreenImage v={visual} /> : <DeviceImage v={visual} />;
  }
}

/** Device renders keep the original soft light; screenshots and terminals sit on a flat tint of the project colour. */
const surface = (visual: Visual, accent: string) =>
  visual.kind === "image" && visual.frame !== "screen" ? `radial-gradient(circle at 50% 38%, ${accent}55, transparent 60%)` : `${accent}1a`;

export function ProjectVisual({ visual, accent }: { visual: Visual; accent: string }) {
  return (
    <div className="relative min-h-[240px] overflow-hidden md:col-span-5 md:min-h-[440px]">
      <div className="pointer-events-none absolute inset-0" style={{ background: surface(visual, accent) }} />
      <div className="relative z-10 flex h-full min-h-[240px] items-center justify-center md:min-h-[440px]">{render(visual)}</div>
    </div>
  );
}
