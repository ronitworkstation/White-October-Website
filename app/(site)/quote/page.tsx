import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react/ssr";
import { site, whatsappHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Send a Quote",
  description: "Tell White October what you need: corporate gifts, awards, print or event branding. We will get back to you.",
  alternates: { canonical: "/quote" },
};

// Layout after the Benzai10 contact page: label, big heading, a rule, then contact lines with icons on the left;
// the form sits in a soft bordered card on the right (stacked on phones and tablets).
export default function QuotePage() {
  const rows = [
    { icon: MapPin, label: "Experience centre", body: site.contact.addressLines.join(", "), href: site.contact.mapsUrl, external: true },
    { icon: Phone, label: "Call", body: site.contact.phoneDisplay, href: site.contact.phoneHref },
    { icon: WhatsappLogo, label: "WhatsApp", body: "Chat with us on WhatsApp", href: whatsappHref(), external: true },
  ];
  return (
    <section aria-labelledby="quote-title" className="container-site pb-24 pt-36 md:pb-32 md:pt-48">
      <Reveal stagger className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink">
            <span aria-hidden className="inline-block size-2.5 -rotate-8 bg-orange" />
            Contact us
          </p>
          <h1 id="quote-title" className="text-h1 mt-5 text-ink">
            <span className="font-bold">Send</span> <span className="font-light">a Quote</span>
          </h1>
          <p className="mt-6 max-w-[38ch] text-[20px] leading-snug text-grey-ink">
            Tell us what you need and we will come back to you.
          </p>

          <ul className="mt-10 space-y-6 border-t border-grey-soft pt-8">
            {rows.map(({ icon: Icon, label, body, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-start gap-4"
                >
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-panel text-ink transition-colors duration-300 group-hover:bg-orange">
                    <Icon size={20} weight="bold" />
                  </span>
                  <span className="pt-0.5">
                    <span className="block text-[14px] text-grey-ink">{label}</span>
                    <span className="block max-w-[34ch] text-[17px] leading-snug text-ink">{body}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-card border border-grey-soft bg-white p-6 md:p-10 lg:col-span-7">
          <h2 className="text-[28px] leading-tight text-ink md:text-[36px]">
            <span className="font-bold">Get in touch</span> <span className="font-light">with us</span>
          </h2>
          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
