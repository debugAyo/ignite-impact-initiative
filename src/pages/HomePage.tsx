import React, { useState } from 'react';
import { ArrowRight, Sparkles, Quote, CheckCircle2 } from 'lucide-react';
import heroImg from '../assets/images/hero-ignite.png';
import { SITE } from '../config/site';
import { PILLARS } from '../data/pillars';
import { EVENTS, IgniteEvent } from '../data/events';
import { TESTIMONIALS } from '../data/organization';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/Reveal';
import { Counter } from '../components/ui/Counter';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { PillarCard } from '../components/sections/PillarCard';
import { EventCard } from '../components/sections/EventCard';
import { CountdownBanner } from '../components/sections/CountdownBanner';
import { hasRsvpForEvent, submitRecord } from '../services/submissions';

export const HomePage: React.FC = () => {
  const [rsvpEvent, setRsvpEvent] = useState<IgniteEvent | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [registeredIds, setRegisteredIds] = useState<string[]>(() =>
    EVENTS.filter((e) => hasRsvpForEvent(e.id)).map((e) => e.id)
  );
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();

  const submitRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpEvent) return;
    if (!rsvpName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rsvpEmail.trim())) {
      showToast('Please enter your name and a valid email address.', 'error');
      return;
    }
    setBusy(true);
    await submitRecord('rsvp', {
      eventId: rsvpEvent.id,
      eventTitle: rsvpEvent.title,
      name: rsvpName.trim(),
      email: rsvpEmail.trim(),
    });
    setRegisteredIds((prev) => (prev.includes(rsvpEvent.id) ? prev : [...prev, rsvpEvent.id]));
    setBusy(false);
    setRsvpEvent(null);
    setRsvpName('');
    setRsvpEmail('');
    showToast('Your seat is reserved! Confirmation details are ready.', 'success');
  };

  return (
    <>
      {/* ─── CINEMATIC HERO ─── */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ignite-black pb-20 pt-32 text-white sm:pt-36">
        <img
          src={heroImg}
          alt="Ignite Impact Initiative global stage"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-48"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ignite-black via-ignite-black/82 to-ignite-black/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ignite-black via-transparent to-ignite-black/50"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-ignite-radial opacity-70" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-ignite-orange/40 bg-ignite-black/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-ignite-orange backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Global Mandate · 2 Billion Lives
            </span>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.35rem] lg:leading-[1.04]">
              Helping <span className="text-gradient-ignite">2 Billion People</span> Discover &amp; Maximize Their Potential
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg lg:text-xl">
              {SITE.mission}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button to="/about" variant="primary" size="lg">
                Explore Our Mandate
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/philanthropy" variant="secondary-dark" size="lg">
                Partner With Us
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-7 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              <span>Leadership Programmes</span>
              <span className="text-ignite-orange">•</span>
              <span>Faith Events</span>
              <span className="text-ignite-orange">•</span>
              <span>The Media</span>
              <span className="text-ignite-orange">•</span>
              <span>Philanthropy</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MANDATE METRICS BAR ─── */}
      <section className="border-b border-white/10 bg-ignite-obsidian text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          <div className="px-4 py-9 text-center lg:py-11">
            <p className="font-display text-3xl font-extrabold tracking-tight text-gradient-ignite sm:text-4xl">
              <Counter end={2} suffix=" Billion" />
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ignite-muted">
              Global Potential Target
            </p>
          </div>
          <div className="px-4 py-9 text-center lg:py-11">
            <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <Counter end={4} />
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ignite-muted">
              Integrated Impact Pillars
            </p>
          </div>
          <div className="px-4 py-9 text-center lg:py-11">
            <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <Counter end={100} suffix="%" />
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ignite-muted">
              Purpose-Driven Mandate
            </p>
          </div>
          <div className="px-4 py-9 text-center lg:py-11">
            <p className="font-display text-3xl font-extrabold tracking-tight text-ignite-orange sm:text-4xl">
              Global
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ignite-muted">
              Media &amp; Outreach Reach
            </p>
          </div>
        </div>
      </section>

      {/* ─── VISION & MISSION SPREAD ─── */}
      <section className="bg-ignite-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-[2rem] bg-ignite-black p-8 text-white shadow-2xl sm:p-11">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-ignite-orange">
                    <span className="h-1.5 w-6 rounded-full bg-ignite-gradient" />
                    Our Vision
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug tracking-tight sm:text-4xl">
                    “{SITE.vision}”
                  </h2>
                </div>
                <p className="mt-8 text-sm text-ignite-muted">
                  A generational call to awaken dormant greatness across every continent, culture, and community.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="flex h-full flex-col justify-between rounded-[2rem] border border-black/10 bg-ignite-alabaster p-8 text-ignite-black sm:p-11">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-ignite-red">
                    <span className="h-1.5 w-6 rounded-full bg-ignite-red" />
                    Our Mission
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl lg:text-[2.15rem]">
                    {SITE.mission}
                  </h2>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {PILLARS.map((pillar) => (
                    <span
                      key={pillar.id}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-ignite-black shadow-sm"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-ignite-orange" />
                      {pillar.shortTitle}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── FOUR CORE PILLARS ─── */}
      <section className="bg-ignite-alabaster bg-grid-light py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Four Pillars"
            title="One Integrated Engine for Lasting Global Transformation"
            description="Every programme, gathering, broadcast, and philanthropic drive reinforces one mission: unlocking human potential at extraordinary scale."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.id} delayMs={idx * 70}>
                <PillarCard pillar={pillar} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED SUMMIT COUNTDOWN ─── */}
      <section className="bg-ignite-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <CountdownBanner actionTo="/events" />
          </Reveal>
        </div>
      </section>

      {/* ─── UPCOMING EVENTS PREVIEW ─── */}
      <section className="bg-ignite-alabaster py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Calendar"
              title="Upcoming Gatherings & Summits"
              description="Connect with us in person or join live from anywhere in the world."
            />
            <Button to="/events" variant="secondary-light">
              View All Events
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS.slice(0, 3).map((event, idx) => (
              <Reveal key={event.id} delayMs={idx * 75}>
                <EventCard
                  event={event}
                  registered={registeredIds.includes(event.id)}
                  onRsvp={(selected) => setRsvpEvent(selected)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VOICES OF IMPACT ─── */}
      <section className="bg-ignite-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Voices of Impact"
            title="Stories of Clarity, Growth & Renewal"
            theme="dark"
            align="center"
          />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.name} delayMs={idx * 80}>
                <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-ignite-obsidian p-8">
                  <div>
                    <Quote className="h-8 w-8 text-ignite-orange" aria-hidden="true" />
                    <p className="mt-5 text-base leading-relaxed text-white/90">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="mt-7 border-t border-white/10 pt-5">
                    <p className="font-display text-sm font-bold text-white">{item.name}</p>
                    <p className="mt-0.5 text-xs text-ignite-orange">{item.role}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL GRADIENT CTA ─── */}
      <section className="bg-ignite-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-ignite-gradient px-6 py-14 text-center text-white shadow-ignite-glow sm:px-12 lg:py-20">
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Be Part of Igniting 2 Billion Lives
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 sm:text-lg">
              Whether you join a leadership cohort, attend a faith gathering, share our broadcasts,
              or partner through philanthropy — your spark multiplies impact.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button to="/philanthropy" variant="white" size="lg">
                Support the Mission
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="secondary-dark" size="lg" className="border-white/50 bg-black/15">
                Contact Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP MODAL */}
      <Modal
        open={Boolean(rsvpEvent)}
        onClose={() => setRsvpEvent(null)}
        eyebrow="Free Event Registration"
        title={rsvpEvent?.title ?? 'Reserve Seat'}
      >
        <form onSubmit={submitRsvp} className="space-y-4">
          <p className="text-sm text-ignite-ink">
            {rsvpEvent?.dateLabel} · {rsvpEvent?.timeLabel} — {rsvpEvent?.location}
          </p>
          <div>
            <label htmlFor="home-rsvp-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
              Full Name *
            </label>
            <input
              id="home-rsvp-name"
              type="text"
              required
              value={rsvpName}
              onChange={(e) => setRsvpName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
            />
          </div>
          <div>
            <label htmlFor="home-rsvp-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
              Email Address *
            </label>
            <input
              id="home-rsvp-email"
              type="email"
              required
              value={rsvpEmail}
              onChange={(e) => setRsvpEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
            />
          </div>
          <Button type="submit" disabled={busy} variant="primary" className="w-full">
            {busy ? 'Reserving...' : 'Confirm Free Registration'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
