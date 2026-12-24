import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_DATA, SOCIAL_LINKS } from '../constants';
import { CONTAINER, SECTION_TITLE } from '../utils/layout';
import CopyEmail from './CopyEmail';

const LINKS = [
  { label: 'GitHub', href: SOCIAL_LINKS.github },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
];

// `plain` drops the tint on the home page, where the section above already has it
const Contact: React.FC<{ plain?: boolean }> = ({ plain }) => (
  <footer id="contact" className={`border-t border-rule ${plain ? '' : 'bg-wash'}`}>
    <div className={`${CONTAINER} py-12 md:py-16`}>
      <div className="grid gap-6 md:grid-cols-[210px_1fr] md:gap-10">
        <p className={SECTION_TITLE}>Contact</p>
        <div>
          <h2 className="max-w-2xl font-serif text-2xl leading-tight tracking-tight text-ink md:text-3xl">
            {HERO_DATA.seeking}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {HERO_DATA.contactNote}
          </p>
          <CopyEmail className="mt-8 inline-block cursor-copy break-all font-serif text-xl text-accent underline decoration-accent/30 underline-offset-[6px] hover:decoration-accent md:text-2xl" />
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-0.5 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                {link.label} <ArrowUpRight size={14} />
              </a>
            ))}
            <a href={SOCIAL_LINKS.resume} download className="text-sm font-medium text-ink hover:text-accent transition-colors">
              CV (PDF)
            </a>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-xs text-faint sm:flex-row">
        <p>© {new Date().getFullYear()} {HERO_DATA.name}</p>
        <p>Built with React & Tailwind CSS</p>
      </div>
    </div>
  </footer>
);

export default Contact;
