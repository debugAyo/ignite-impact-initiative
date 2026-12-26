import React from 'react';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { IgniteEvent } from '../../data/events';
import { Button } from '../ui/Button';

interface EventCardProps {
  event: IgniteEvent;
  registered?: boolean;
  onRsvp: (event: IgniteEvent) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, registered, onRsvp }) => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-black/8 bg-white shadow-card-soft transition-all duration-300 hover:-translate-y-1 hover:border-ignite-orange/40 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-ignite-black">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ignite-black/75 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ignite-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          {event.category}
        </span>
        <span className="absolute bottom-3 left-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {event.format}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="space-y-1.5 text-xs font-medium text-ignite-ink">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-ignite-red" />
            <span>
              {event.dateLabel} · {event.timeLabel}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-ignite-orange" />
            <span>{event.location}</span>
          </div>
        </div>

        <h3 className="mt-4 font-display text-xl font-extrabold leading-snug tracking-tight text-ignite-black">
          {event.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ignite-ink">
          {event.summary}
        </p>

        <div className="mt-6 pt-2">
          {registered ? (
            <span className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Seat Reserved
            </span>
          ) : (
            <Button onClick={() => onRsvp(event)} variant="primary" size="sm" className="w-full py-2.5">
              Reserve Free Seat
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};
