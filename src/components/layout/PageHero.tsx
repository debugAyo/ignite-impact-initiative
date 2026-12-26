import React from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  image,
  children,
}) => {
  return (
    <section className="relative overflow-hidden bg-ignite-black pb-16 pt-32 text-white sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-28"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ignite-black via-ignite-black/82 to-ignite-black/72"
            aria-hidden="true"
          />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 bg-ignite-radial" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-ignite-orange/35 bg-ignite-orange/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-ignite-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-ignite-red" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ignite-muted sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>}
        </div>
      </div>
    </section>
  );
};
