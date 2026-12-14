import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { TerminalLine } from "../../data";
import { TerminalFrame } from "../Terminal";
import { ease } from "../ui";

const LINE: Record<TerminalLine["t"], string> = {
  cmd: "text-cream",
  err: "text-[#ff8a7a]",
  note: "pl-4 text-cream/65",
  sum: "mt-3 border-t border-white/10 pt-3 text-cream",
};

/** Real command output, printed line by line the first time it scrolls into view. */
export function CommitTerminal({ title, lines }: { title: string; lines: TerminalLine[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const show = reduce || inView;

  return (
    <div ref={ref} className="w-[min(92%,440px)]">
      <TerminalFrame title={title}>
        <div className="space-y-1.5 p-5 font-mono text-[13px] leading-relaxed md:text-sm">
          {lines.map((line, i) => (
            <motion.p
              key={line.text}
              className={LINE[line.t]}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={show ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.25 + i * 0.22, duration: 0.45, ease }}
            >
              {line.t === "cmd" && <span className="text-ember">➜ </span>}
              {line.text}
            </motion.p>
          ))}
        </div>
      </TerminalFrame>
    </div>
  );
}
