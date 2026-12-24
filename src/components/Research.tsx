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

const Status: React.FC<{ date: string }> = ({ date }) => (
  <span className={`font-medium ${isUnderReview(date) ? 'text-warn' : 'text-ok'}`}>
    {isUnderReview(date) ? 'under review' : isAccepted(date) ? 'accepted' : date}
  </span>
);

const Venue: React.FC<{ paper: ResearchPaper }> = ({ paper }) => (
  <p className="mt-1 text-sm text-muted">
    <span className="italic">{paper.publisher}</span>, <Status date={paper.date} />
  </p>
);

// Hidden rather than left out, so the text is still in the page for search engines
// `full` adds the authors, venue and contribution that the small columns leave out
const Details: React.FC<{ paper: ResearchPaper; open: boolean; full?: boolean; className?: string }> = ({ paper, open, full, className = '' }) => (
  <div id={`paper-${paper.id}`} hidden={!open} className={`border-l-2 border-rule pl-4 ${className}`}>
    {full && (
      <div className="mb-4">
        <p className="font-serif text-lg leading-snug text-ink">{paper.title}</p>
        <Authors authors={paper.authors} />
        <Venue paper={paper} />
        <p className="mt-2 text-sm text-ink">{paper.contribution}</p>
      </div>
    )}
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

const FIGURE = 'w-full rounded-sm border border-rule bg-white object-cover';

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
    <Section id="research" title="Publications" action={COUNTS} wide>
      <article>
        <div className="grid gap-5 sm:grid-cols-[5fr_7fr] sm:gap-8">
          <img src={LEAD.image} alt="" loading="lazy" className={`aspect-[4/3] ${FIGURE}`} />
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

      <div className="mt-8 grid gap-x-7 gap-y-8 border-t border-rule pt-7 sm:grid-cols-3">
        {OTHERS.map((paper) => (
          <React.Fragment key={paper.id}>
            <article className="grid min-w-0 grid-cols-[7rem_1fr] content-start gap-4 sm:block">
              <img src={paper.image} alt="" loading="lazy" className={`aspect-[4/3] max-sm:object-contain sm:aspect-[5/2] ${FIGURE}`} />
              <div>
                <h3 className="font-serif text-[17px] leading-snug text-ink sm:mt-3"><Title paper={paper} /></h3>
                <p className="mt-1 text-sm text-muted">
                  {paper.contribution.split(':')[0]}, {paper.venue} <Status date={paper.date} />
                </p>
                <PaperLinks {...linksFor(paper)} />
              </div>
            </article>
            {/* On a phone it opens under its own paper; beside the columns it takes the full width below */}
            <Details paper={paper} open={openId === paper.id} full className="sm:order-last sm:col-span-3" />
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
};

export default Research;
