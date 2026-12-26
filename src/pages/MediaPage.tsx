import React, { useMemo, useState } from 'react';
import { Play, BookOpen, Headphones, Film } from 'lucide-react';
import mediaImg from '../assets/images/pillar-media.png';
import { MEDIA_ITEMS, MediaCategory, MediaItem } from '../data/media';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';

const MEDIA_FILTERS: ('All' | MediaCategory)[] = [
  'All',
  'Keynotes & Faith',
  'Podcasts',
  'Impact Films',
  'Articles',
];

function CategoryIcon({ category }: { category: MediaCategory }) {
  if (category === 'Podcasts') return <Headphones className="h-3.5 w-3.5" />;
  if (category === 'Impact Films') return <Film className="h-3.5 w-3.5" />;
  if (category === 'Articles') return <BookOpen className="h-3.5 w-3.5" />;
  return <Play className="h-3.5 w-3.5" />;
}

export const MediaPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | MediaCategory>('All');
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  const items = useMemo(() => {
    if (filter === 'All') return MEDIA_ITEMS;
    return MEDIA_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const featured = MEDIA_ITEMS[0];

  return (
    <>
      <PageHero
        eyebrow="Pillar 03 · The Media"
        title="Stories & Ideas Engineered to Reach Billions"
        description="Keynotes, faith broadcasts, original documentaries, podcast episodes, and editorial insights crafted to awaken purpose across every screen."
        image={mediaImg}
      />

      {/* Featured Highlight */}
      <section className="bg-ignite-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-[2rem] border border-black/10 bg-ignite-black text-white shadow-2xl lg:grid-cols-12">
            <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ignite-black/70" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-ignite-orange">
                Featured · {featured.series}
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ignite-muted">
                {featured.excerpt}
              </p>
              <div className="mt-7">
                <Button onClick={() => setActiveItem(featured)} variant="primary">
                  <Play className="h-4 w-4" />
                  Open Feature
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Gallery */}
      <section className="bg-ignite-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {MEDIA_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  filter === cat
                    ? 'bg-ignite-gradient text-white shadow-ignite-glow'
                    : 'border border-black/10 bg-white text-ignite-ink hover:border-ignite-red hover:text-ignite-red'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 60}>
                <article
                  onClick={() => setActiveItem(item)}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-black/8 bg-white shadow-card-soft transition-all duration-300 hover:-translate-y-1 hover:border-ignite-orange/45 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ignite-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ignite-black/75 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ignite-black/80 px-3 py-1 text-[11px] font-bold text-ignite-orange backdrop-blur">
                      <CategoryIcon category={item.category} />
                      {item.category}
                    </span>
                    <span className="absolute bottom-3 right-4 rounded-full bg-ignite-gradient px-3 py-1 text-[11px] font-bold text-white">
                      {item.durationOrReadTime}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-ignite-red">
                      {item.series} · {item.date}
                    </p>
                    <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-ignite-black transition group-hover:text-ignite-red">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ignite-ink">
                      {item.excerpt}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        eyebrow={activeItem ? `${activeItem.category} · ${activeItem.series}` : undefined}
        title={activeItem?.title ?? ''}
        maxWidthClass="max-w-2xl"
      >
        {activeItem && (
          <div>
            <div className="overflow-hidden rounded-2xl bg-ignite-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-ignite-orange">
              {activeItem.date} · {activeItem.durationOrReadTime}
            </p>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ignite-ink sm:text-base">
              {activeItem.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7 flex justify-end">
              <Button variant="secondary-light" onClick={() => setActiveItem(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
