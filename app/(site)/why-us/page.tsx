import type { Metadata } from "next";
import {
  ArrowRight,
  GearSix,
  Gift,
  Handshake,
  Lightbulb,
  SealCheck,
  Truck,
} from "@phosphor-icons/react/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { SectionMotion } from "@/components/motion/SectionMotion";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "What Sets Us Apart",
  description: site.apart.intro,
  alternates: { canonical: "/why-us" },
  openGraph: { title: "What Sets Us Apart | White October", description: site.apart.intro, url: "/why-us" },
};

const icons: Record<string, typeof Gift> = {
  gift: Gift,
  gear: GearSix,
  seal: SealCheck,
  handshake: Handshake,
  bulb: Lightbulb,
  truck: Truck,
};

// "What Sets Us Apart" (company profile p3) as its own page, linked from the nav, not the home page.
// Layout follows the profile: heading and intro on the left, six outlined points in a 2x3 grid on the right,
// in the site's own theme (ink outlines, orange accents, label with the WO square).
export default function WhyUsPage() {
  const { label, title, intro, points } = site.apart;
  return (
    <div>
      <section aria-labelledby="apart-title" className="container-site pb-24 pt-36 md:pb-32 md:pt-48">
        <div className="grid gap-12 xl:grid-cols-12 xl:items-center xl:gap-16">
          <div className="xl:col-span-5">
            <p className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink">
              <span aria-hidden className="inline-block size-2.5 -rotate-8 bg-orange" />
              {label}
            </p>
            <SplitReveal as="h1" id="apart-title" trigger="load" className="text-display mt-6 text-ink">
              <span className="font-light">{title.light}</span> <span className="font-bold text-orange">{title.accent}</span>
            </SplitReveal>
            <p className="mt-8 max-w-[40ch] text-[20px] leading-snug text-grey-ink md:text-[22px]">{intro}</p>
          </div>

          <Reveal as="ul" stagger className="grid auto-rows-fr gap-4 sm:grid-cols-2 md:gap-5 xl:col-span-7">
            {points.map((p) => {
              const PointIcon = icons[p.icon];
              return (
                <li key={p.title} className="flex items-center gap-5 rounded-card border-2 border-ink bg-white p-6 md:p-8 xl:gap-4 xl:p-6 2xl:p-8">
                  <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-panel text-orange md:size-16">
                    <PointIcon size={30} weight="regular" />
                  </span>
                  <span>
                    <span className="block text-[22px] font-bold uppercase leading-none tracking-[0.01em] text-ink md:text-[28px] xl:text-[22px] 2xl:text-[26px]">{p.title}</span>
                    <span className="mt-2 block text-[16px] leading-snug text-grey-ink md:text-[18px]">{p.line}</span>
                  </span>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Same grey chamber as the solution pages: the footer curves straight over it, no gap. */}
      <section
        data-chamber-in
        aria-labelledby="apart-cta"
        className="chamber-top -mb-[calc(1.5rem+32px)] bg-panel pb-[calc(4rem+1.5rem+32px)] pt-16 text-ink md:-mb-[calc(2.5rem+48px)] md:pb-[calc(5rem+2.5rem+48px)] md:pt-24"
      >
        <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="apart-cta" className="text-h1 max-w-[18ch]">
              <span className="font-bold">Tell us</span> <span className="font-light">what you need.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-[18px] leading-snug text-grey-ink md:text-[20px]">
              We will take it from there. Prefer to talk? Call{" "}
              <a href={site.contact.phoneHref} className="whitespace-nowrap border-b-2 border-orange font-semibold text-ink">
                {site.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <ButtonLink href={site.cta.href} size="lg" className="self-start md:self-end">
            {site.cta.label}
            <ArrowRight size={18} weight="bold" />
          </ButtonLink>
        </div>
      </section>
      <SectionMotion />
    </div>
  );
}
