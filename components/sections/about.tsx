import Image from "next/image";
import { Caveat } from "next/font/google";
import { Check, Layers, Sparkles, ShieldCheck } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/brand-icons";
import { profile } from "@/data/profile";

const hand = Caveat({ subsets: ["latin"], weight: ["500", "600"] });

const building = [
  {
    title: "Full-stack products",
    text: "From the interface through the API, shipped as something people can use.",
    icon: Layers,
  },
  {
    title: "AI & intelligent systems",
    text: "Agentic workflows and applied AI, kept inside real product boundaries.",
    icon: Sparkles,
  },
  {
    title: "Reliability & automation",
    text: "Tests, pipelines, and checks that keep large systems honest.",
    icon: ShieldCheck,
  },
] as const;

export function About() {
  const { about, testimonial } = profile;
  const firstName = profile.name.split(" ")[0];

  return (
    <section id="about" className="scroll-mt-20 pb-24 pt-16">
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-mono text-xs uppercase tracking-[.22em] text-accent">
          01 <span className="mx-2 text-muted">✦</span> About
        </p>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <h2 className="display-type text-5xl leading-[.95] tracking-[-.04em] sm:text-7xl">
              Hey, I&apos;m <span className="italic text-accent-2">{firstName}.</span>
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>{about.intro}</p>
              <p>
                That work has run through WebPT, Walgreens, and Method — full-stack products,
                pharmacy-scale systems, and research on autonomous vehicles and deep learning.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[320px] lg:mx-0 lg:justify-self-end">
            <p
              className={`${hand.className} absolute -top-8 right-2 z-10 rotate-6 text-3xl text-accent sm:text-4xl`}
            >
              that&apos;s me!
            </p>
            <div className="rotate-2 border border-[#e7dcc4] bg-[#f6f1e4] p-3 pb-12 shadow-[10px_14px_0_rgba(0,0,0,.28)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#ddd4c2]">
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
              <p className={`${hand.className} absolute inset-x-0 bottom-2 text-center text-2xl text-[#3d3428]`}>
                San Mateo, CA
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div className="relative -rotate-1 border border-[#e4d3ae] bg-[#f4ead6] px-6 py-6 text-[#2c2820] shadow-[7px_9px_0_rgba(0,0,0,.2)]">
            <p className={`${hand.className} text-4xl text-accent-2`}>Currently</p>
            <ul className="mt-4 space-y-3">
              {[profile.currentRole, about.focus, `Based in ${profile.location}`].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <Check size={16} className="mt-0.5 shrink-0 text-[#386a5a]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[.22em] text-muted">
              A few things I enjoy building
            </h3>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {building.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <Icon size={18} className="text-accent" aria-hidden />
                    <p className="mt-3 text-sm font-medium text-foreground">{item.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <h3 className="font-mono text-xs uppercase tracking-[.22em] text-muted">A little journey</h3>
          <ol className="mt-6 max-w-2xl space-y-5">
            {about.timeline.map((item, index) => (
              <li key={`${item.year}-${item.event}`} className="grid grid-cols-[4.5rem_1fr] gap-4">
                <p className={`${hand.className} text-3xl leading-none text-accent`}>
                  {index === 0 ? "Now" : item.year}
                </p>
                <p className="pt-1 text-sm leading-relaxed text-muted">{item.event}</p>
              </li>
            ))}
          </ol>
        </div>

        <figure className="mt-16 grid items-center gap-6 border-t border-line pt-8 sm:grid-cols-[1fr_auto]">
          <blockquote className="display-type text-xl leading-snug tracking-[-.02em] text-foreground sm:text-2xl">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="flex items-center gap-3 sm:max-w-xs">
            <Image
              src={testimonial.image}
              alt=""
              width={44}
              height={44}
              className="rounded-full border border-line object-cover"
            />
            <div>
              <p className="text-sm font-medium">{testimonial.author}</p>
              <p className="text-xs text-muted">{testimonial.title}</p>
            </div>
            <a
              href={testimonial.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${testimonial.author} on LinkedIn`}
              className="text-muted transition-colors hover:text-accent"
            >
              <LinkedinIcon size={16} />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
