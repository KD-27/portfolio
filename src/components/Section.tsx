import React from 'react';
import { CONTAINER } from '../utils/layout';

interface SectionProps {
  id: string;
  title: string;
  /** Optional line, link or button beside or under the title */
  action?: React.ReactNode;
  /** Puts the heading on top and gives the content the full page width, for sections with pictures */
  wide?: boolean;
  children: React.ReactNode;
}

// Lists are laid out like an academic CV, with the heading in the margin and content on the right.
const Section: React.FC<SectionProps> = ({ id, title, action, wide, children }) => (
  <section id={id} className="border-t border-rule">
    <div className={`${CONTAINER} grid gap-6 py-10 ${wide ? 'md:py-12' : 'md:grid-cols-[180px_1fr] md:gap-12 md:py-14'}`}>
      <div className={wide ? 'flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1' : ''}>
        <h2 className="font-serif text-2xl leading-tight tracking-tight text-ink">{title}</h2>
        {action && <div className={`text-sm text-muted ${wide ? '' : 'mt-1.5'}`}>{action}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export default Section;
