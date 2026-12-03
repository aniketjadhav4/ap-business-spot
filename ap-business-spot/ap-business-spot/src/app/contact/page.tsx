import type { Metadata } from "next";
import { CalendarCheck, Check, Mail, MessageCircle } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryButtons } from "@/components/contact/InquiryButtons";
import { services } from "@/content/services";
import { siteConfig } from "@/config/site";
import { emailInquiryHref, whatsappInquiryHref } from "@/lib/inquiry";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact: Inquire About a Service",
  description: `Choose the service you need and message ${siteConfig.name} on WhatsApp or email: digital marketing, website development, SEO, automation and analytics.`,
  path: "/contact",
});

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message us directly",
    href: whatsappInquiryHref(),
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: emailInquiryHref(),
    external: false,
  },
  ...(siteConfig.bookingUrl
    ? [
        {
          icon: CalendarCheck,
          label: "Inquire",
          value: "Pick a time that suits you",
          href: siteConfig.bookingUrl,
          external: true,
        },
      ]
    : []),
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-x-clip pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
        <Container>
          <div className="rise">
            <Eyebrow>Contact</Eyebrow>
          </div>
          <h1
            className="rise mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            Which service do you <span className="accent-serif text-accent">need?</span>
          </h1>
          <p
            className="rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted"
            style={{ "--delay": "160ms" } as React.CSSProperties}
          >
            Pick a service below and message us on WhatsApp or email. We reply with honest advice and a clear quote, with
            no pressure.
          </p>

          <ul className="rise mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-3xl" style={{ "--delay": "240ms" } as React.CSSProperties}>
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-ink/30"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-accent-bright">
                    <channel.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{channel.label}</span>
                    <span className="block truncate text-sm text-muted">{channel.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28" aria-labelledby="inquire-title">
        <Container>
          <h2 id="inquire-title" className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Inquire about a service
          </h2>
          <ul className="mt-5 grid gap-5 lg:grid-cols-2">
            {services.map((service) => (
              <Reveal as="li" key={service.id} className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-accent-bright">
                    <service.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{service.title}</h3>
                    <p className="mt-1 text-muted">{service.summary}</p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.offerings.map((offering) => (
                    <li
                      key={offering}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm"
                    >
                      <Check className="size-3.5 text-accent" aria-hidden="true" />
                      {offering}
                    </li>
                  ))}
                </ul>
                <InquiryButtons service={service.title} className="mt-6 border-t border-line pt-6" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
