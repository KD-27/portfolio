import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PROCESS_STEPS } from '../constants';
import Section from './Section';

// Journey entries are stored oldest-first; a CV reads newest-first.
const ENTRIES = [...PROCESS_STEPS].reverse();

// One line per role; the highlighted ones keep their description, the rest open together
const Experience: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id="experience" title="Experience & education">
      <ol className="space-y-4">
        {ENTRIES.map((step) => {
          const [role, org] = step.title.split('|').map((part) => part.trim());
          return (
            <li key={step.title} className="grid gap-x-6 sm:grid-cols-[10.5rem_1fr]">
              <p className="font-mono text-xs leading-6 text-faint">{step.year.replace(/–$/, '– now')}</p>
              <div>
                <h3 className="text-[15px] font-medium leading-6 text-ink">
                  {role}
                  {org && <span className="font-normal text-muted">, {org}</span>}
                </h3>
                <p hidden={!step.highlight && !expanded} className="mt-1 text-sm leading-relaxed text-muted">
                  {step.description.trim()}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <button
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        {expanded ? 'Hide details' : 'Show details of every role'}
        <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
    </Section>
  );
};

export default Experience;
