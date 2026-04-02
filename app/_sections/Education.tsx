import { education, type Degree } from "@/app/_data/cv";
import { SectionLabel } from "./SectionLabel";

function DegreeEntry({ edu }: { edu: Degree }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
      <div>
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{edu.degree}</p>
        <p className="mt-0.5 text-xs text-zinc-400 dark:text-zinc-500">{edu.institution}</p>
      </div>
      <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">{edu.period}</span>
    </div>
  );
}

export function Education() {
  return (
    <section>
      <SectionLabel>Education</SectionLabel>
      <div className="mt-6 space-y-5">
        {education.map((edu) => (
          <DegreeEntry key={edu.institution} edu={edu} />
        ))}
      </div>
    </section>
  );
}
