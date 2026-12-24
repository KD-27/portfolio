import React from 'react';
import { CONTAINER } from '../utils/layout';

interface SectionProps {
  id: string;
  title: string;
  /** Optional line, link or button under the title */
  action?: React.ReactNode;
  children: React.ReactNode;
}

// Laid out like an academic CV: the heading in the margin, content on the right.
const Section: React.FC<SectionProps> = ({ id, title, action, children }) => (
  <section id={id} className="border-t border-rule">
    <div className={`${CONTAINER} grid gap-6 py-10 md:grid-cols-[180px_1fr] md:gap-12 md:py-14`}>
      <div>
        <h2 className="font-serif text-2xl leading-tight tracking-tight text-ink">{title}</h2>
        {action && <div className="mt-1.5 text-sm text-muted">{action}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export default Section;
