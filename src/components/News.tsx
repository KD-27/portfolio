import React from 'react';
import { NEWS } from '../constants';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';
import Section from './Section';

const LINK = 'text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent';

const News: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <Section id="news" title="News">
    <ul className="space-y-3">
      {NEWS.map((item) => (
        <li key={item.text} className="grid gap-x-6 text-[15px] leading-relaxed text-muted sm:grid-cols-[5rem_1fr]">
          <span className="font-mono text-xs leading-6 text-faint">{item.date}</span>
          {item.route ? (
            <span><PageLink route={item.route} onOpen={onOpen} className={LINK}>{item.text}</PageLink></span>
          ) : item.href ? (
            <span><a href={item.href} target="_blank" rel="noreferrer" className={LINK}>{item.text}</a></span>
          ) : (
            <span>{item.text}</span>
          )}
        </li>
      ))}
    </ul>
  </Section>
);

export default News;
