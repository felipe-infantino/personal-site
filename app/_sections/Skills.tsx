import { Badge } from "@/components/ui/badge";
import { skills } from "@/app/_data/cv";
import { SectionLabel } from "./SectionLabel";

export function Skills() {
  return (
    <section>
      <SectionLabel>Skills</SectionLabel>
      <div className="mt-6 space-y-3">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="flex items-start gap-4">
            <span className="w-28 shrink-0 pt-0.5 text-xs font-medium text-zinc-400 dark:text-zinc-500">
              {category}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {items.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
