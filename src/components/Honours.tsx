import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';
import Section from './Section';

// The home page names the featured awards; photos and the full list have their own page
const FEATURED = ACHIEVEMENTS.filter((item) => item.featured);

const Honours: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <Section
    id="honours"
    title="Honours"
    action={
      <PageLink route={{ page: 'honours', id: null }} onOpen={onOpen} className="underline decoration-rule underline-offset-4 hover:text-accent">
        See all {ACHIEVEMENTS.length}, with photos
      </PageLink>
    }
  >
    {/* The first column fits its longest award, so no line wraps and leaves a hole beside it */}
    <ul className="grid gap-x-8 gap-y-2.5 text-[15px] leading-snug lg:grid-cols-[max-content_1fr]">
      {FEATURED.map((item) => {
        const [name, distinction] = item.title.split('|').map((part) => part.trim());
        return (
          <li key={item.id} className="text-ink">
            {name}
            {distinction && <span className="text-muted">, {distinction}</span>}
          </li>
        );
      })}
    </ul>
  </Section>
);

export default Honours;
