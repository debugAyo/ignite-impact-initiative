import React, { useMemo, useState } from 'react';
import faithImg from '../assets/images/pillar-faith.png';
import { EventCategory, EVENTS, IgniteEvent } from '../data/events';
import { PageHero } from '../components/layout/PageHero';
import { CountdownBanner } from '../components/sections/CountdownBanner';
import { EventCard } from '../components/sections/EventCard';
import { Reveal } from '../components/ui/Reveal';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { hasRsvpForEvent, submitRecord } from '../services/submissions';

const CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Faith Events',
  'Leadership',
  'Media',
  'Philanthropy',
];

export const EventsPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | EventCategory>('All');
  const [rsvpEvent, setRsvpEvent] = useState<IgniteEvent | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [attendance, setAttendance] = useState('In-Person');
  const [busy, setBusy] = useState(false);
  const [registeredIds, setRegisteredIds] = useState<string[]>(() =>
    EVENTS.filter((e) => hasRsvpForEvent(e.id)).map((e) => e.id)
  );
  const { showToast } = useToast();

  const filteredEvents = useMemo(() => {
    if (filter === 'All') return EVENTS;
    return EVENTS.filter((event) => event.category === filter);
  }, [filter]);

  const handleRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpEvent) return;
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast('Please enter your name and a valid email address.', 'error');
      return;
    }
    setBusy(true);
    await submitRecord('rsvp', {
      eventId: rsvpEvent.id,
      eventTitle: rsvpEvent.title,
      name: name.trim(),
      email: email.trim(),
      attendance,
    });
    setRegisteredIds((prev) => (prev.includes(rsvpEvent.id) ? prev : [...prev, rsvpEvent.id]));
    setBusy(false);
    setRsvpEvent(null);
    setName('');
    setEmail('');
    showToast(`Seat reserved for ${rsvpEvent.title}!`, 'success');
  };

  return (
    <>
      <PageHero
        eyebrow="Pillar 02 · Faith Events & Gatherings"
        title="Moments of Worship, Conviction & Purpose"
        description="Experience catalytic summits, revival evenings, leadership roundtables, and community empowerment drives—in person and broadcast globally."
        image={faithImg}
      />

      <section className="bg-ignite-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CountdownBanner onRegister={() => setRsvpEvent(EVENTS[0])} />
        </div>
      </section>

      <section className="bg-ignite-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  filter === category
                    ? 'bg-ignite-gradient text-white shadow-ignite-glow'
                    : 'border border-black/10 bg-white text-ignite-ink hover:border-ignite-red hover:text-ignite-red'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event, idx) => (
              <Reveal key={event.id} delayMs={idx * 60}>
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

      <Modal
        open={Boolean(rsvpEvent)}
        onClose={() => setRsvpEvent(null)}
        eyebrow="Event Registration"
        title={rsvpEvent?.title ?? 'Register'}
      >
        <form onSubmit={handleRsvp} className="space-y-4">
          <p className="text-sm text-ignite-ink">
            {rsvpEvent?.dateLabel} · {rsvpEvent?.timeLabel} — {rsvpEvent?.location}
          </p>
          <div>
            <label htmlFor="ev-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
              Full Name *
            </label>
            <input
              id="ev-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
            />
          </div>
          <div>
            <label htmlFor="ev-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
              Email Address *
            </label>
            <input
              id="ev-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
            />
          </div>
          <div>
            <label htmlFor="ev-mode" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
              Attendance Preference
            </label>
            <select
              id="ev-mode"
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
              className="w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
            >
              <option>In-Person</option>
              <option>Global Livestream</option>
            </select>
          </div>
          <Button type="submit" disabled={busy} variant="primary" className="w-full">
            {busy ? 'Registering...' : 'Confirm Registration'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
