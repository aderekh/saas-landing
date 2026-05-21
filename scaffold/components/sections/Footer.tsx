import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HexLogo } from "@/components/ui/HexLogo";

const columns = [
  {
    title: "Product",
    links: [
      { l: "Platform", h: "#platform" },
      { l: "Agent graph", h: "#" },
      { l: "Permissions", h: "#" },
      { l: "Spend control", h: "#" },
      { l: "Changelog", h: "#" },
    ],
  },
  {
    title: "Security",
    links: [
      { l: "Trust center", h: "#" },
      { l: "SOC 2 / ISO 27001", h: "#" },
      { l: "EU AI Act mapping", h: "#" },
      { l: "Responsible disclosure", h: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { l: "Customers", h: "#customers" },
      { l: "Careers", h: "#" },
      { l: "Press", h: "#" },
      { l: "Contact", h: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { l: "Terms", h: "#" },
      { l: "Privacy", h: "#" },
      { l: "DPA", h: "#" },
      { l: "Subprocessors", h: "#" },
    ],
  },
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M18.244 2H21.5l-7.5 8.572L23 22h-6.953l-5.452-7.117L4.36 22H1.1l8.05-9.2L1 2h7.117l4.93 6.518L18.244 2Zm-1.21 18h1.926L7.045 4H4.985l12.05 16Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <Container>
        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-6 md:gap-8">
          <div className="col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <HexLogo size={24} />
              <span className="text-[16px] font-medium tracking-[-0.01em] text-ink-primary">
                Meridian
              </span>
            </Link>
            <p className="max-w-[260px] text-[13px] leading-[1.55] text-ink-tertiary">
              The control plane for enterprise AI workforce.
            </p>
            <div className="mt-3 flex items-center gap-2">
              {[
                { Icon: XIcon, label: "X", href: "#" },
                { Icon: Linkedin, label: "LinkedIn", href: "#" },
                { Icon: Github, label: "GitHub", href: "#" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-8 w-8 place-items-center rounded-md border border-line text-ink-tertiary transition-colors hover:text-ink-primary"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title} className="flex flex-col gap-3">
              <div className="text-eyebrow uppercase text-ink-tertiary">{c.title}</div>
              <ul className="flex flex-col gap-2">
                {c.links.map((l) => (
                  <li key={l.l}>
                    <Link
                      href={l.h}
                      className="text-[13px] text-ink-secondary transition-colors hover:text-ink-primary"
                    >
                      {l.l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-[12px] text-ink-tertiary md:flex-row md:items-center md:justify-between">
          <div>© Meridian 2026 · Control plane for AI workforce</div>
          <div className="max-w-[640px] md:text-right">
            Meridian provides predictive intelligence to support — not replace —
            human decision-making for high-impact agent operations.
          </div>
        </div>
      </Container>
    </footer>
  );
}
