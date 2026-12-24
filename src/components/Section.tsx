import React from 'react';
import { CONTAINER, SECTION_TITLE } from '../utils/layout';

interface SectionProps {
  id: string;
  title: string;
  /** Optional line, link or button beside or under the title */
  action?: React.ReactNode;
  /** Puts the heading on top and gives the content the full page width, for sections with pictures */
  wide?: boolean;
  children: React.ReactNode;
}

// Every other section gets a soft tint, so it's clear where one ends and the next begins.
// Lists are laid out like an academic CV, with the heading in the margin and content on the right.
const Section: React.FC<SectionProps> = ({ id, title, action, wide, children }) => (
  <section id={id} className="border-t border-rule even:bg-wash">
    <div className={`${CONTAINER} grid gap-7 py-12 md:py-16 ${wide ? 'md:gap-9' : 'md:grid-cols-[210px_1fr] md:gap-10'}`}>
      <div className={wide ? 'flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1' : ''}>
        <h2 className={SECTION_TITLE}>{title}</h2>
        {action && <div className={`text-sm text-muted ${wide ? '' : 'mt-3'}`}>{action}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export default Section;
