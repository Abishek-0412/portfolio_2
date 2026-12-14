import type { ReactNode } from "react";

/** A terminal window: traffic-light title bar and a monospace body for real command output. */
export function TerminalFrame({ title, children, footer }: { title: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0705] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
      <div className="relative flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-cream/60">{title}</span>
      </div>
      {children}
      {footer}
    </div>
  );
}
