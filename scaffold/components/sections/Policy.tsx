"use client";

import { motion } from "framer-motion";
import { Fingerprint, Hourglass, KeyRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const bullets = [
  {
    icon: <Fingerprint className="h-4 w-4 text-brand-blue" />,
    title: "Identity",
    body:
      "Every agent and sub-agent issues a cryptographic identity bound to its parent — never a shared key.",
  },
  {
    icon: <KeyRound className="h-4 w-4 text-brand-purple" />,
    title: "Scoping",
    body:
      "Permissions inherit from team and role, with per-tool scopes and approval tiers enforced at the action layer.",
  },
  {
    icon: <Hourglass className="h-4 w-4 text-brand-cyan" />,
    title: "Revocation",
    body:
      "Time-bound TTLs, hard budget caps, and one-click revocation propagate across the graph in under a second.",
  },
];

export function Policy() {
  return (
    <section className="relative py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow="Deep dive"
          title={
            <>
              Every agent gets an identity.
              <br className="hidden md:block" /> Every action gets a policy.
            </>
          }
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2 md:gap-12 lg:gap-16"
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            {bullets.map((b) => (
              <div key={b.title} className="flex gap-4">
                <div className="mt-0.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-md border border-line bg-white/[0.03]">
                  {b.icon}
                </div>
                <div>
                  <h3 className="text-[16px] font-medium tracking-[-0.01em] text-ink-primary">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 max-w-[420px] text-[14px] leading-[1.6] text-ink-secondary">
                    {b.body}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <PolicyTerminal />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

function PolicyTerminal() {
  return (
    <div
      className="relative overflow-hidden rounded-card border border-line"
      style={{
        background:
          "radial-gradient(ellipse 80% 80% at 30% 0%, rgba(139,92,246,0.12), transparent 60%), rgba(11,15,26,0.85)",
      }}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <div className="text-[11px] text-ink-tertiary">
          policies/invoice-agent.yaml
        </div>
        <div className="text-[11px] text-brand-green">signed · v4</div>
      </div>
      <pre className="overflow-x-auto px-5 py-5 text-[13px] leading-[1.65]">
        <code className="font-mono">
          <Line>
            <Key>agent</Key>
            <Op>: </Op>
            <Str>invoice-agent</Str>
          </Line>
          <Line>
            <Key>parent</Key>
            <Op>: </Op>
            <Str>finance</Str>
          </Line>
          <Line>
            <Key>scopes</Key>
            <Op>:</Op>
          </Line>
          <Line indent={1}>
            <Op>- </Op>
            <Val>netsuite:read</Val>
          </Line>
          <Line indent={1}>
            <Op>- </Op>
            <Val>email:send</Val>
            <Comment> # requires tier-2 approval</Comment>
          </Line>
          <Line indent={1}>
            <Op>- </Op>
            <Val>stripe:read</Val>
          </Line>
          <Line>
            <Key>budget</Key>
            <Op>:</Op>
          </Line>
          <Line indent={1}>
            <Key>daily_cap_usd</Key>
            <Op>: </Op>
            <Num>50</Num>
          </Line>
          <Line indent={1}>
            <Key>hard_stop</Key>
            <Op>: </Op>
            <Bool>true</Bool>
          </Line>
          <Line indent={1}>
            <Key>model_routing</Key>
            <Op>: </Op>
            <Str>cost-aware</Str>
          </Line>
          <Line>
            <Key>approvals</Key>
            <Op>:</Op>
          </Line>
          <Line indent={1}>
            <Key>tier_2</Key>
            <Op>: </Op>
            <Str>finance-leads@acme.co</Str>
          </Line>
          <Line>
            <Key>ttl</Key>
            <Op>: </Op>
            <Str>30d</Str>
          </Line>
          <Line>
            <Key>audit</Key>
            <Op>: </Op>
            <Str>immutable-log://acme/finance/invoice</Str>
          </Line>
        </code>
      </pre>
    </div>
  );
}

// Manual syntax highlighting primitives — keeps bundle lean
function Line({
  children,
  indent = 0,
}: {
  children: React.ReactNode;
  indent?: number;
}) {
  return (
    <div className="whitespace-pre">
      {"  ".repeat(indent)}
      {children}
    </div>
  );
}
const Key = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#9DBEFE" }}>{children}</span>
);
const Str = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#8EE9FA" }}>{children}</span>
);
const Val = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#F5F7FB" }}>{children}</span>
);
const Op = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#7C8AA8" }}>{children}</span>
);
const Num = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#FBC97A" }}>{children}</span>
);
const Bool = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#C2ADFC" }}>{children}</span>
);
const Comment = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#5A6680" }}>{children}</span>
);
