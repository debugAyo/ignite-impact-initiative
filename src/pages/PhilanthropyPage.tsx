import React, { useState } from 'react';
import { HandHeart, Mail, CheckCircle2 } from 'lucide-react';
import philanthropyImg from '../assets/images/pillar-philanthropy.png';
import { SITE } from '../config/site';
import { PageHero } from '../components/layout/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GivingWidget } from '../components/sections/GivingWidget';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { submitRecord } from '../services/submissions';

const ALLOCATIONS = [
  { label: 'Leadership Scholarships & Cohorts', percent: 35, color: 'bg-ignite-red' },
  { label: 'Community Relief & Empowerment', percent: 30, color: 'bg-ignite-orange' },
  { label: 'Global Media & Digital Reach', percent: 20, color: 'bg-ignite-black' },
  { label: 'Faith Events & Operations', percent: 15, color: 'bg-neutral-500' },
];

export const PhilanthropyPage: React.FC = () => {
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volPillar, setVolPillar] = useState('Philanthropy & Outreach');
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();

  const handleVolunteer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(volEmail.trim())) {
      showToast('Please enter your name and a valid email address.', 'error');
      return;
    }
    setBusy(true);
    await submitRecord('volunteer', {
      name: volName.trim(),
      email: volEmail.trim(),
      pillar: volPillar,
    });
    setBusy(false);
    setVolName('');
    setVolEmail('');
    showToast('Welcome aboard! Our volunteer coordinator will reach out soon.', 'success');
  };

  return (
    <>
      <PageHero
        eyebrow="Pillar 04 · Philanthropy & Giving"
        title="Generosity That Turns Potential Into Opportunity"
        description="Your partnership sponsors leadership training, equips communities with educational tools, powers transformative faith gatherings, and multiplies our global media reach."
        image={philanthropyImg}
      />

      {/* Giving Section */}
      <section className="bg-ignite-alabaster py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Partner Through Giving"
              title="Transparent Stewardship. Measurable Impact."
              description="Every contribution directly fuels our mission to help 2 billion people discover and maximize their potential."
            />

            <div className="mt-8 space-y-5 rounded-3xl border border-black/8 bg-white p-7 shadow-card-soft">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ignite-red">
                Strategic Impact Allocation
              </p>
              {ALLOCATIONS.map((item) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-ignite-black">
                    <span>{item.label}</span>
                    <span>{item.percent}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-ignite-alabaster">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl bg-ignite-black p-7 text-white">
              <div className="flex items-center gap-3 text-ignite-orange">
                <Mail className="h-5 w-5" />
                <p className="text-xs font-bold uppercase tracking-[0.2em]">
                  Institutional Sponsorships
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ignite-muted">
                For corporate giving, foundation grants, or event sponsorship decks, write directly to:
              </p>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="mt-2 inline-block break-all font-display text-sm font-bold text-white underline decoration-ignite-orange underline-offset-4 hover:text-ignite-orange"
              >
                {SITE.contact.email}
              </a>
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <GivingWidget />
          </Reveal>
        </div>
      </section>

      {/* Volunteer Section */}
      <section className="bg-ignite-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Serve With Us"
              title="Join Our Global Volunteer Force"
              description="Bring your skills, time, and passion to serve communities across leadership, faith events, media production, and outreach."
            />
            <ul className="mt-6 space-y-3 text-sm font-medium text-ignite-black">
              {[
                'Hands-on community empowerment & relief teams',
                'Media production, photography, editing & digital outreach',
                'Summit hospitality, logistics & prayer support',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-ignite-orange" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleVolunteer}
              className="rounded-3xl border border-black/10 bg-ignite-alabaster p-7 sm:p-9"
            >
              <h3 className="flex items-center gap-2.5 font-display text-2xl font-extrabold text-ignite-black">
                <HandHeart className="h-6 w-6 text-ignite-red" />
                Volunteer Registration
              </h3>
              <div className="mt-6 space-y-4">
                <input
                  type="text"
                  required
                  value={volName}
                  onChange={(e) => setVolName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
                />
                <input
                  type="email"
                  required
                  value={volEmail}
                  onChange={(e) => setVolEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
                />
                <select
                  value={volPillar}
                  onChange={(e) => setVolPillar(e.target.value)}
                  className="w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
                >
                  <option>Philanthropy &amp; Outreach</option>
                  <option>Leadership Programmes</option>
                  <option>Faith Events &amp; Hospitality</option>
                  <option>The Media &amp; Digital Team</option>
                </select>
                <Button type="submit" disabled={busy} variant="primary" className="w-full">
                  {busy ? 'Registering...' : 'Join as a Volunteer'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
