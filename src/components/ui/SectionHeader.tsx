import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) => {
  const alignCls = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';
  const titleColor = theme === 'dark' ? 'text-white' : 'text-ignite-black';
  const descColor = theme === 'dark' ? 'text-ignite-muted' : 'text-ignite-ink';

  return (
    <div className={`flex max-w-3xl flex-col ${alignCls} ${className}`}>
      <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-ignite-orange">
        <span className="h-0.5 w-6 rounded-full bg-ignite-gradient" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
};
