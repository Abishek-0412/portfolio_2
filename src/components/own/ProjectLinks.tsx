import type { OwnProject } from "../../data";
import { ArrowUpRight } from "../icons";

const motion = "transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

/** The first link is the primary pill; the rest are quieter text links. */
export function ProjectLinks({ links }: { links: OwnProject["links"] }) {
  const [primary, ...rest] = links;
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        href={primary.href}
        target="_blank"
        rel="noreferrer"
        data-cursor="hover"
        className={`group inline-flex w-fit items-center gap-3 rounded-full border border-cream/25 py-1.5 pr-1.5 pl-5 text-sm whitespace-nowrap text-cream hover:border-ember active:scale-[0.98] ${motion}`}
      >
        {primary.label}
        <span className={`grid h-9 w-9 place-items-center rounded-full bg-cream text-ink group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:bg-ember ${motion}`}>
          <ArrowUpRight />
        </span>
      </a>
      {rest.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          data-cursor="hover"
          className="group inline-flex items-center gap-1.5 text-sm text-cream/80 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-cream hover:decoration-ember"
        >
          {l.label}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      ))}
    </div>
  );
}
