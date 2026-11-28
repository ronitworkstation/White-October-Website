import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { SplitReveal } from "@/components/motion/SplitReveal";
import Image from "next/image";
import { solutions } from "@/content/solutions";
import { StackCards } from "./StackCards";

// Solutions: four stacking cards (md up: each pins, the next slides over). Each links to its solution page. Full-width white chamber with curved top over the grey statement panel.
// Each card is the family's wide main photo with the title bottom centre.
export function Solutions() {
  return (
    <section data-chamber-in id="solutions" aria-labelledby="solutions-title" className="chamber-top relative -mt-8 scroll-mt-24 bg-white px-4 pb-24 pt-20 md:-mt-16 md:px-8 md:pt-28 lg:px-[7.5vw] [--stack-step:0px] [--stack-top:0px] md:pb-36 md:[--stack-step:28px] md:[--stack-top:16svh]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        {/* Reason: marks the start of the pitch after the proof; words rise as the section arrives */}
        <SplitReveal as="h2" id="solutions-title" type="words" className="text-h1 font-bold text-ink">
          Our <span className="font-light">Solutions</span>
        </SplitReveal>
        <p className="max-w-[420px] text-[17px] leading-snug text-grey-ink md:pb-2 md:text-right">
          Four families of work, each customised in-house to carry your brand.
        </p>
      </div>

      {/* Stacking cards: each family pins and the next slides over it (md and up). Motion in StackCards. */}
      <StackCards className="mt-10 grid gap-4 md:mt-14 md:block">
        {solutions.map((s, i) => (
          <li
            key={s.slug}
            data-stack-item
            className="md:sticky md:top-0 md:flex md:h-[100svh] md:items-start"
            style={{ paddingTop: `calc(var(--stack-top) + var(--stack-step) * ${i})` }}
          >
            {/* Full-image card (reference: SOL Flooring project cards): the family's wide main photo fills the card,
                title and line sit bottom centre on a dark fade so white type always reads. */}
            <Link
              href={`/solutions/${s.slug}`}
              data-stack-card
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-card bg-black text-white sm:aspect-[16/10] md:aspect-auto md:h-[min(72svh,640px)]"
            >
              <span data-stack-img className="absolute inset-0 block">
                <Image
                  src={s.cover}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 85vw, 100vw"
                  priority={i === 0}
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] reduced:transform-none"
                />
              </span>
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/0" />
              <span aria-hidden className="absolute left-5 top-5 rounded-full border border-white/60 px-4 py-1.5 font-display text-[16px] font-bold leading-none md:left-8 md:top-8 md:text-[20px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-8 text-center md:pb-12">
                <span className="block text-[34px] leading-[1.02] md:text-[56px] lg:text-[72px]">
                  <span className="font-bold">{s.titleBold}</span> <span className="font-light">{s.titleRest}</span>
                </span>
                <span className="mt-3 block max-w-[44ch] text-[15px] leading-snug text-white/85 md:mt-4 md:text-[18px]">{s.short}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold md:mt-6 md:text-[16px]">
                  <span className="border-b-2 border-orange pb-0.5">Explore</span>
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 reduced:transform-none"
                  />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </StackCards>
    </section>
  );
}
