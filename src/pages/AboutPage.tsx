import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import communityImg from '../assets/images/about-community.png';
import { SITE } from '../config/site';
import { CORE_VALUES, FAQS, LEADERSHIP_SLOTS, ROADMAP_PHASES } from '../data/organization';
import { PageHero } from '../components/layout/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';

export const AboutPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="About Ignite Impact Initiative"
        title="Built on Purpose. Driven by Faith. Engineered for Scale."
        description={SITE.vision}
        image={communityImg}
      >
        <Button to="/programs" variant="primary">
          Explore Programmes
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button to="/contact" variant="secondary-dark">
          Connect With Us
        </Button>
      </PageHero>

      {/* Story + Mandate */}
      <section className="bg-ignite-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Who We Are"
              title="A Global Initiative Awakening Human Potential"
              description="Ignite Impact Initiative exists to bridge the gap between potential and realization. Across leadership cohorts, faith gatherings, broadcast media, and strategic philanthropy, we build environments where individuals discover who they are called to be—and gain the practical tools to live it out."
            />
            <div className="mt-7 space-y-4 rounded-3xl border border-black/10 bg-ignite-alabaster p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ignite-orange">
                  Vision
                </p>
                <p className="mt-1 font-display text-lg font-bold text-ignite-black">
                  {SITE.vision}
                </p>
              </div>
              <div className="border-t border-black/8 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ignite-red">
                  Mission
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ignite-ink">
                  {SITE.mission}
                </p>
              </div>
            </div>
          </div>

          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-ignite-black shadow-2xl">
              <img
                src={communityImg}
                alt="Ignite Impact Initiative global community"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-ignite-alabaster py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Values"
            title="Principles That Anchor Everything We Build"
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delayMs={idx * 60}>
                <div className="h-full rounded-3xl border border-black/8 bg-white p-7 shadow-card-soft transition hover:border-ignite-orange/40">
                  <span className="font-display text-sm font-extrabold text-ignite-red">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-ignite-black">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ignite-ink">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap to 2 Billion */}
      <section className="bg-ignite-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Strategic Roadmap"
            title="The Pathway to 2 Billion Lives"
            description="A disciplined multi-phase blueprint moving from foundational hubs to sustained global impact."
            theme="dark"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_PHASES.map((phase, idx) => (
              <Reveal key={phase.phase} delayMs={idx * 70}>
                <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-ignite-obsidian p-7">
                  <span className="inline-flex w-fit rounded-full bg-ignite-gradient px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {phase.phase}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ignite-muted">
                    {phase.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-ignite-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Stewardship & Leadership"
            title="Committed to Accountable, Visionary Execution"
            description="Our leadership structure blends purpose-driven vision with operational excellence across all four pillars."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {LEADERSHIP_SLOTS.map((leader, idx) => (
              <Reveal key={leader.name} delayMs={idx * 70}>
                <div className="flex h-full flex-col rounded-3xl border border-black/10 bg-ignite-alabaster p-7">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ignite-gradient font-display text-xl font-extrabold text-white">
                    {leader.name
                      .split(' ')
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-ignite-black">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-ignite-red">
                    {leader.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ignite-ink">
                    {leader.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ignite-alabaster py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            align="center"
          />
          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-black/10 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold text-ignite-black transition hover:text-ignite-red"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ignite-orange transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-black/5 px-6 pb-5 pt-4 text-sm leading-relaxed text-ignite-ink">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
