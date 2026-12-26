import React, { useState } from 'react';
import { Clock, Users, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import leadershipImg from '../assets/images/pillar-leadership.png';
import { LEADERSHIP_PILLARS_STATS, PROGRAMS, ProgramTrack } from '../data/programs';
import { PageHero } from '../components/layout/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { submitRecord } from '../services/submissions';

export const ProgramsPage: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<ProgramTrack | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantGoal, setApplicantGoal] = useState('');
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProgram) return;
    if (!applicantName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      showToast('Please provide your full name and a valid email address.', 'error');
      return;
    }
    setBusy(true);
    await submitRecord('application', {
      programId: selectedProgram.id,
      programTitle: selectedProgram.title,
      name: applicantName.trim(),
      email: applicantEmail.trim(),
      phone: applicantPhone.trim(),
      goal: applicantGoal.trim(),
    });
    setBusy(false);
    setSelectedProgram(null);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantGoal('');
    showToast('Application submitted! Our leadership team will contact you with next steps.', 'success');
  };

  return (
    <>
      <PageHero
        eyebrow="Pillar 01 · Leadership Programmes"
        title="Raising Leaders Who Multiply Potential"
        description="Structured fellowships, executive labs, mentorship circles, and next-generation accelerators equipping principled leaders to transform organizations and nations."
        image={leadershipImg}
      >
        <Button onClick={() => setSelectedProgram(PROGRAMS[0])} variant="primary">
          Apply for Next Cohort
          <ArrowRight className="h-4 w-4" />
        </Button>
      </PageHero>

      {/* Metrics Strip */}
      <section className="border-b border-black/8 bg-ignite-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-black/8 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {LEADERSHIP_PILLARS_STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-8 text-center">
              <p className="font-display text-3xl font-extrabold text-ignite-red">{stat.value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-ignite-ink">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tracks */}
      <section className="bg-ignite-alabaster py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Active Tracks"
            title="Choose the Leadership Pathway Built for Your Season"
            description="Every track combines practical strategy, character formation, peer community, and measurable execution."
          />

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {PROGRAMS.map((program, idx) => (
              <Reveal key={program.id} delayMs={idx * 70}>
                <article className="flex h-full flex-col rounded-3xl border border-black/8 bg-white p-7 shadow-card-soft transition hover:border-ignite-orange/45 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-ignite-gradient px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {program.tag}
                    </span>
                    <span className="text-xs font-bold text-ignite-ink">{program.audience}</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ignite-black">
                    {program.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-ignite-ink">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-ignite-red" />
                      {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5 text-ignite-orange" />
                      {program.format}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-ignite-red" />
                      Guided Cohort
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ignite-ink">
                    {program.description}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-black/6 pt-5">
                    {program.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ignite-black">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ignite-orange" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Button
                      onClick={() => setSelectedProgram(program)}
                      variant="primary"
                      className="w-full sm:w-auto"
                    >
                      Apply for This Track
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      <Modal
        open={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        eyebrow="Cohort Application"
        title={selectedProgram?.title ?? 'Apply'}
      >
        <form onSubmit={handleApply} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="app-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
                Full Name *
              </label>
              <input
                id="app-name"
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
              />
            </div>
            <div>
              <label htmlFor="app-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
                Phone Number
              </label>
              <input
                id="app-phone"
                type="tel"
                value={applicantPhone}
                onChange={(e) => setApplicantPhone(e.target.value)}
                placeholder="0813 000 0000"
                className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="app-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
              Email Address *
            </label>
            <input
              id="app-email"
              type="email"
              required
              value={applicantEmail}
              onChange={(e) => setApplicantEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
            />
          </div>

          <div>
            <label htmlFor="app-goal" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
              What potential or impact do you want to unlock?
            </label>
            <textarea
              id="app-goal"
              rows={4}
              value={applicantGoal}
              onChange={(e) => setApplicantGoal(e.target.value)}
              placeholder="Share a brief note about your leadership goals..."
              className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
            />
          </div>

          <Button type="submit" disabled={busy} variant="primary" className="w-full">
            {busy ? 'Submitting Application...' : 'Submit Application'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
