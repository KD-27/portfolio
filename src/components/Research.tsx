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

// Papers with a headline result get a large figure and that number; the others stay small, so the
// eye has somewhere to land first. The summary and abstract open on request.
const PaperRow: React.FC<{ paper: ResearchPaper }> = ({ paper }) => {
  const [open, setOpen] = useState(false);
  const pending = isUnderReview(paper.date);
  const lead = paper.highlight;

  return (
    <li className="py-8 first:pt-0 last:pb-0">
      <div className={lead ? 'grid gap-5 sm:grid-cols-[minmax(0,17.5rem)_1fr] sm:gap-7' : 'flex items-start gap-4 sm:gap-7'}>
        <img
          src={paper.image}
          alt=""
          loading="lazy"
          className={`aspect-[4/3] rounded-sm border border-rule bg-white object-cover ${
            lead ? 'w-full' : 'mt-1 w-24 flex-shrink-0 sm:w-40'
          }`}
        />
        <div className="min-w-0">
          <h3 className={`font-serif leading-snug text-ink ${lead ? 'text-xl' : 'text-lg'}`}>
            {hasLink(paper) ? (
              <a href={paper.link} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                {paper.title}
              </a>
            ) : (
              paper.title
            )}
          </h3>
          <Authors authors={paper.authors} />
          <p className="mt-1 text-sm text-muted">
            <span className="italic">{paper.publisher}</span>,{' '}
            <span className={`font-medium ${pending ? 'text-warn' : 'text-ok'}`}>
              {pending ? 'under review' : isAccepted(paper.date) ? 'accepted' : paper.date}
            </span>
          </p>
          {lead && (
            <p className="mt-3 flex items-baseline gap-3 border-l-2 border-accent pl-3 text-sm leading-snug text-muted">
              <span className="flex-shrink-0 font-serif text-2xl leading-none text-accent">{lead.value}</span>
              {lead.label}
            </p>
          )}
          <p className={`text-sm text-ink ${lead ? 'mt-3' : 'mt-1.5'}`}>{paper.contribution}</p>
          <PaperLinks paper={paper} open={open} onToggle={() => setOpen(!open)} />
        </div>
      </div>

      {/* Hidden rather than left out, so the text is still in the page for search engines */}
      <div id={`paper-${paper.id}`} hidden={!open} className="mt-6 border-l-2 border-rule pl-4">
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
    </li>
  );
};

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

const Research: React.FC = () => (
  <Section id="research" title="Publications" action={COUNTS}>
    <ol className="divide-y divide-rule">
      {RESEARCH_PAPERS.map((paper) => (
        <PaperRow key={paper.id} paper={paper} />
      ))}
    </ol>
  </Section>
);

export default Research;
