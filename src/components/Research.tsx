import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { OWN_NAME, RESEARCH_PAPERS } from '../constants';
import type { ResearchPaper } from '../types';
import Section from './Section';

const isUnderReview = (date: string) => date.toLowerCase() === 'under review';
const isAccepted = (date: string) => date.toLowerCase() === 'accepted';
const hasLink = (paper: ResearchPaper) => Boolean(paper.link) && paper.link !== '#';

const SUMMARY_ROWS = [
  ['problem', 'Problem'],
  ['built', 'Built'],
  ['result', 'Result'],
  ['limitation', 'Limitation'],
] as const;

const Authors: React.FC<{ authors: string[] }> = ({ authors }) => (
  <p className="mt-1.5 text-sm text-muted">
    {authors.map((name, i) => (
      <React.Fragment key={name}>
        {i > 0 && (name === 'et al.' ? ' ' : ', ')}
        {name === OWN_NAME ? <strong className="font-semibold text-ink">{name}</strong> : name}
      </React.Fragment>
    ))}
  </p>
);

const PaperLinks: React.FC<{ paper: ResearchPaper; open: boolean; onToggle: () => void }> = ({ paper, open, onToggle }) => (
  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
    {hasLink(paper) && (
      <a
        href={paper.link}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-0.5 text-accent underline-offset-4 hover:underline"
      >
        Paper <ArrowUpRight size={14} />
      </a>
    )}
    <button
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`paper-${paper.id}`}
      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
    >
      Summary and abstract
      <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
  </div>
);

const Title: React.FC<{ paper: ResearchPaper }> = ({ paper }) =>
  hasLink(paper) ? (
    <a href={paper.link} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
      {paper.title}
    </a>
  ) : (
    paper.title
  );

const Venue: React.FC<{ paper: ResearchPaper }> = ({ paper }) => {
  const pending = isUnderReview(paper.date);
  return (
    <p className="mt-1 text-sm text-muted">
      <span className="italic">{paper.publisher}</span>,{' '}
      <span className={`font-medium ${pending ? 'text-warn' : 'text-ok'}`}>
        {pending ? 'under review' : isAccepted(paper.date) ? 'accepted' : paper.date}
      </span>
    </p>
  );
};

// Hidden rather than left out, so the text is still in the page for search engines
const Details: React.FC<{ paper: ResearchPaper; open: boolean; className?: string }> = ({ paper, open, className = '' }) => (
  <div id={`paper-${paper.id}`} hidden={!open} className={`border-l-2 border-rule pl-4 ${className}`}>
    <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 text-sm">
      {SUMMARY_ROWS.map(([key, label]) =>
        paper.summary[key] ? (
          <React.Fragment key={key}>
            <dt className="font-mono text-[11px] uppercase leading-5 tracking-wider text-faint">{label}</dt>
            <dd className="leading-5 text-ink">{paper.summary[key]}</dd>
          </React.Fragment>
        ) : null
      )}
    </dl>
    <p className="mt-4 text-[15px] leading-relaxed text-muted">{paper.abstract}</p>
  </div>
);

const FIGURE = 'aspect-[4/3] w-full rounded-sm border border-rule bg-white object-cover';

const underReview = RESEARCH_PAPERS.filter((p) => isUnderReview(p.date)).length;
const accepted = RESEARCH_PAPERS.filter((p) => isAccepted(p.date)).length;
const COUNTS = ([
  [RESEARCH_PAPERS.length - underReview - accepted, 'published'],
  [accepted, 'accepted'],
  [underReview, 'under review'],
] as const)
  .filter(([n]) => n > 0)
  .map(([n, label]) => `${n} ${label}`)
  .join(', ');

const [LEAD, ...OTHERS] = RESEARCH_PAPERS;

// The latest paper leads, with a large figure and its headline result. The others share a row of
// columns below it. One summary is open at a time.
const Research: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const linksFor = (paper: ResearchPaper) => ({
    paper,
    open: openId === paper.id,
    onToggle: () => setOpenId(openId === paper.id ? null : paper.id),
  });

  return (
    <Section id="research" title="Publications" action={COUNTS}>
      <article>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
          <img src={LEAD.image} alt="" loading="lazy" className={FIGURE} />
          <div className="min-w-0">
            <h3 className="font-serif text-2xl leading-snug text-ink"><Title paper={LEAD} /></h3>
            <Authors authors={LEAD.authors} />
            <Venue paper={LEAD} />
            {LEAD.highlight && (
              <p className="mt-4 flex items-center gap-3 border-l-2 border-accent pl-3 text-sm leading-snug text-muted">
                <span className="flex-shrink-0 font-serif text-3xl leading-none text-accent">{LEAD.highlight.value}</span>
                {LEAD.highlight.label}
              </p>
            )}
            <p className="mt-4 text-sm text-ink">{LEAD.contribution}</p>
            <PaperLinks {...linksFor(LEAD)} />
          </div>
        </div>
        <Details paper={LEAD} open={openId === LEAD.id} className="mt-6" />
      </article>

      <div className="mt-10 grid gap-x-7 gap-y-10 border-t border-rule pt-8 sm:grid-cols-3">
        {OTHERS.map((paper) => (
          <React.Fragment key={paper.id}>
            <article className="flex min-w-0 flex-col">
              <img src={paper.image} alt="" loading="lazy" className={FIGURE} />
              <h3 className="mt-3 font-serif text-lg leading-snug text-ink"><Title paper={paper} /></h3>
              <Authors authors={paper.authors} />
              <Venue paper={paper} />
              <p className="mt-2 text-sm text-ink">{paper.contribution}</p>
              <div className="mt-auto"><PaperLinks {...linksFor(paper)} /></div>
            </article>
            {/* On a phone it opens under its own paper; beside the columns it takes the full width below */}
            <Details paper={paper} open={openId === paper.id} className="sm:order-last sm:col-span-3" />
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
};

export default Research;
