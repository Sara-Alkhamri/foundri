"use client";

import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import CaseCard, { type Case } from "@/components/CaseCard";
import { useLenis } from "@/lib/useLenis";

const CASES: Case[] = [
  { title: "Popi — DTC Launch", tag: "E-commerce", image: "/case-popi.jpg" },
  { title: "Tarro — Restaurant Tech", tag: "SaaS Website", image: "/case-tarro.jpg" },
  { title: "Imbruvica HCP", tag: "Enterprise CMS → React", image: "/case-imbruvica.jpg" },
];

export default function Home() {
  useLenis();

  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="min-h-screen grid place-items-center">
        <div className="container pt-24 md:pt-32">
          <Reveal>
            <h1 className="text-5xl md:text-7xl leading-[0.95] font-semibold">
              Design-driven websites<br />that ship fast and convert.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-neutral-300">
              Foundri is a women/queer-owned studio in Los Angeles crafting
              performant sites with React, motion, and a clean design system.
            </p>
          </Reveal>

          <div className="marquee mt-16 opacity-70">
            <span>React • Next.js • Brand Systems • Motion • SEO • Accessibility • </span>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="py-24 md:py-32">
        <div className="container">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-semibold">Selected Work</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {CASES.map((c, i) => (
              <CaseCard key={c.title} item={c} i={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
