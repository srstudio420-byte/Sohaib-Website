import { personal } from "@/data/personal";
import Reveal, { RevealLines } from "../ui/Reveal";
import ButtonLink from "../ui/Button";

export default function AboutIntro() {
  const { intro } = personal;
  return (
    <section id="about" className="scroll-mt-24 border-t border-graphite/60 py-28 md:py-40" aria-labelledby="intro-title">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow mb-8 flex items-center gap-4">
              <span className="text-white">01</span>
              <span className="h-px w-10 bg-graphite" aria-hidden />
              About Me
            </p>
          </Reveal>
          <h2 id="intro-title" className="display text-[clamp(2.8rem,6.5vw,6.25rem)]">
            <RevealLines lines={["More Than", "Just Creativity."]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-md text-lg leading-relaxed text-white/90 md:text-xl">{intro.lead}</p>
          </Reveal>
        </div>
        <div className="flex flex-col justify-end lg:col-span-5 lg:col-start-8">
          <div className="space-y-6 border-l border-graphite pl-6 md:pl-10">
            {intro.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className="text-[15px] leading-[1.85] text-mist md:text-base">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <ButtonLink href="/about" variant="text" className="mt-4">
                More about me
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
