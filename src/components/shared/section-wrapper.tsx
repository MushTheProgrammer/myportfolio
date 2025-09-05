import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends HTMLAttributes<HTMLElement> {}

export function Section({ id, className, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('w-full container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24', className)}
      {...props}
    >
      {children}
    </section>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl md:text-5xl mb-12">
      <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        {children}
      </span>
    </h2>
  );
}
