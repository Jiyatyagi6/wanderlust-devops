import { ReactNode } from 'react';

interface SectionHeadingProps {
  label: string;
  title: string;
  children?: ReactNode; // one short sentence
}

// Every section starts with the same three lines
export default function SectionHeading({ label, title, children }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl">
      <div className="text-sm font-semibold uppercase tracking-wider text-coral-700 dark:text-coral-400">
        {label}
      </div>
      <h2 className="mt-1 font-display text-3xl text-light-title dark:text-dark-title md:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-3 text-light-description dark:text-dark-description">{children}</p>
      )}
    </div>
  );
}
