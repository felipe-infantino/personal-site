import { experience, type Job } from "@/app/_data/cv";
import { SectionLabel } from "./SectionLabel";

function JobEntry({ job }: { job: Job }) {
  return (
    <div className="border-l border-zinc-200 pl-5 dark:border-zinc-800">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{job.role}</h3>
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">{job.period}</span>
      </div>

      <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">
        {job.company}&nbsp;&middot;&nbsp;{job.location}
      </p>

      <ul className="mt-3 space-y-1.5">
        {job.highlights.map((highlight, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <span className="mt-px select-none text-zinc-300 dark:text-zinc-600">—</span>
            {highlight}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <section>
      <SectionLabel>Experience</SectionLabel>
      <div className="mt-6 space-y-8">
        {experience.map((job) => (
          <JobEntry key={`${job.company}-${job.period}`} job={job} />
        ))}
      </div>
    </section>
  );
}
