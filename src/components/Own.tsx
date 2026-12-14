import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { ownProjects, type OwnProject } from "../data";
import { ProjectLinks } from "./own/ProjectLinks";
import { ProjectVisual } from "./own/ProjectVisual";
import { useStacked } from "./own/useStacked";
import { container, SectionHeader } from "./ui";

/** One card in the sticky stack: it pins, then shrinks and dims as the next card slides over it. */
function ProjectCard({ project, i, progress }: { project: OwnProject; i: number; progress: MotionValue<number> }) {
  const n = ownProjects.length;
  const start = i / n;
  const scale = useTransform(progress, [start, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [start, start + 1 / n], [0, i === n - 1 ? 0 : 0.5]);
  const stacked = useStacked();

  return (
    <div className={stacked ? "sticky top-0 flex h-svh items-center" : "mb-6"}>
      <motion.article
        className="relative grid w-full origin-top overflow-hidden rounded-[2rem] border border-line bg-ink-2 md:grid-cols-12"
        style={stacked ? { scale, top: `calc(${i} * 1.5rem)` } : undefined}
      >
        <ProjectVisual visual={project.visual} accent={project.accent} />

        <div className="flex flex-col justify-center px-6 py-6 md:col-span-7 md:px-12 md:py-10">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span style={{ color: project.accent }}>{project.status}</span>
            <span className="text-muted">{project.platform}</span>
          </p>
          <h3 className="mt-3 text-4xl leading-[0.95] tracking-tight md:text-6xl">{project.name}</h3>
          <p className="mt-3 max-w-[32ch] text-lg leading-snug text-balance text-cream/90 md:text-xl">{project.tagline}</p>
          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-pretty text-muted md:text-base">{project.description}</p>

          <ul className="mt-5 max-w-xl space-y-1.5">
            {project.highlights.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-snug text-cream/80">
                <span className="mt-[0.45em] h-1 w-1 shrink-0 rounded-full" style={{ background: project.accent }} aria-hidden />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-cream/75">
                {tag}
              </span>
            ))}
          </div>

          <ProjectLinks links={project.links} />
        </div>
        {stacked && <motion.div className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />}
      </motion.article>
    </div>
  );
}

export function Own() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="own" className={`${container} scroll-mt-24 pt-24 md:pt-36`}>
      <SectionHeader
        title="Own Projects,"
        accent="Built by Me."
        aside="Built on my own time. Some are released and public; others are still in progress."
      />

      <div ref={ref} className="relative">
        {ownProjects.map((project, i) => (
          <ProjectCard key={project.name} project={project} i={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
