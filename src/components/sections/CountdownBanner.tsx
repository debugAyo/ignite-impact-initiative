import React, { useEffect, useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { SITE } from '../../config/site';
import { Button } from '../ui/Button';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

interface CountdownBannerProps {
  onRegister?: () => void;
  actionTo?: string;
}

export const CountdownBanner: React.FC<CountdownBannerProps> = ({
  onRegister,
  actionTo = '/events',
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(SITE.featuredSummitDate)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(SITE.featuredSummitDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ignite-black p-8 text-white shadow-2xl sm:p-10 lg:p-12">
      <div className="pointer-events-none absolute inset-0 bg-ignite-radial opacity-90" aria-hidden="true" />
      <div className="relative grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-ignite-red/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-ignite-orange">
            <Calendar className="h-3.5 w-3.5" />
            Flagship Gathering · March 20, 2027
          </span>
          <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ignite Global Faith &amp; Impact Summit 2027
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ignite-muted sm:text-base">
            Join thousands in person and online worldwide for worship, catalytic leadership
            sessions, and purpose activation.
          </p>
          <div className="mt-6">
            {onRegister ? (
              <Button onClick={onRegister} variant="primary">
                Register for Summit
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button to={actionTo} variant="primary">
                View Summit Details
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 sm:gap-4 lg:col-span-6">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-white/5 px-2 py-5 text-center backdrop-blur"
            >
              <span className="font-display text-2xl font-extrabold tabular-nums text-white sm:text-4xl">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ignite-orange sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
