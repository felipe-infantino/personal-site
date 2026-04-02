import { profile } from "@/app/_data/cv";
import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section>
      <SectionLabel>About</SectionLabel>
      <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {profile.summary}
      </p>
    </section>
  );
}
