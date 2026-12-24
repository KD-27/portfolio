import React from 'react';
import { IS_INDUSTRY } from '../audience';
import { SKILLS } from '../constants';
import Section from './Section';

const Skills: React.FC = () => (
  <Section id="skills" title="Skills">
    <dl className="space-y-2.5 text-[15px] leading-relaxed">
      {SKILLS.map((category) => (
        <div key={category.title} className="grid gap-x-6 sm:grid-cols-[10.5rem_1fr]">
          <dt className="font-medium text-ink">{category.title}</dt>
          <dd className="text-muted">
            {category.skills.join(', ')}
            {/* Employers want to know where a skill was used; on the PhD site one line is enough */}
            {IS_INDUSTRY && (category.usedIn || category.context) && (
              <span className="block text-sm text-faint">
                {category.context ?? `Applied in ${category.usedIn?.join(', ')}`}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
