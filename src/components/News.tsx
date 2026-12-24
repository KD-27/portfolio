import React from 'react';
import { NEWS } from '../constants';
import type { NewsItem } from '../types';
import { CONTAINER } from '../utils/layout';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';

const LINK = 'transition-colors hover:text-accent';

const NewsText: React.FC<{ item: NewsItem; onOpen: (route: Route) => void }> = ({ item, onOpen }) => {
  if (item.route) return <PageLink route={item.route} onOpen={onOpen} className={LINK}>{item.text}</PageLink>;
  if (item.href) return <a href={item.href} target="_blank" rel="noreferrer" className={LINK}>{item.text}</a>;
  return item.text;
};

// A tinted strip rather than a section: read across in one glance, and a break between the
// clips above and the publications below
const News: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <section id="news" aria-label="News" className="border-t border-rule bg-bar">
    <div className={`${CONTAINER} py-7`}>
      <h2 className="font-serif text-xl leading-tight tracking-tight text-ink">News</h2>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4 md:gap-x-8">
        {NEWS.map((item) => (
          <li key={item.text} className="text-[15px] leading-snug text-ink">
            <span className="mb-1 block font-mono text-xs text-faint">{item.date}</span>
            <NewsText item={item} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default News;
