import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Pillar } from '../../data/pillars';

interface PillarCardProps {
  pillar: Pillar;
}

export const PillarCard: React.FC<PillarCardProps> = ({ pillar }) => {
  return (
    <Link
      to={pillar.to}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/8 bg-white shadow-card-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-ignite-orange/45 hover:shadow-2xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ignite-black">
        <img
          src={pillar.image}
          alt={pillar.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ignite-black/70 via-ignite-black/15 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ignite-black/80 px-3 py-1 font-display text-xs font-bold tracking-wider text-ignite-orange backdrop-blur">
          {pillar.number}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-extrabold tracking-tight text-ignite-black transition group-hover:text-ignite-red">
            {pillar.title}
          </h3>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ignite-alabaster text-ignite-black transition group-hover:bg-ignite-gradient group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ignite-ink">
          {pillar.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-2 border-t border-black/5 pt-4">
          {pillar.highlights.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-ignite-alabaster px-3 py-1 text-[11px] font-semibold text-ignite-black"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};
