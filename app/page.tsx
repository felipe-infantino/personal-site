import { Separator } from "@/components/ui/separator";
import { Hero } from "./_sections/Hero";
import { About } from "./_sections/About";
import { Experience } from "./_sections/Experience";
import { Skills } from "./_sections/Skills";
import { Education } from "./_sections/Education";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <Hero />
      <Separator className="my-10" />
      <About />
      <Separator className="my-10" />
      <Experience />
      <Separator className="my-10" />
      <Skills />
      <Separator className="my-10" />
      <Education />
      <Separator className="my-10" />
      <footer className="text-center text-xs text-zinc-300 dark:text-zinc-700">
        © {new Date().getFullYear()} Felipe Infantino
      </footer>
    </main>
  );
}
