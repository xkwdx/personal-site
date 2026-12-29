import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#feedback', label: 'Feedback' },
];

const navLinkClasses =
  'text-portfolio-muted text-[0.75rem] sm:text-[0.85rem] tracking-tight transition-colors duration-150 ease-in-out hover:text-portfolio-card dark:hover:text-portfolio-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-muted focus-visible:ring-offset-4 focus-visible:ring-offset-portfolio-light-bg dark:focus-visible:ring-offset-portfolio-bg rounded-sm';

import faviconUrl from '../assets/favicon.svg';
export default function Header({ theme, toggleTheme }) {
  return (
    <header className="flex items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-portfolio-light-border dark:border-portfolio-border mb-[36px] sm:mb-[50px]">
      <a
        href="#main-content"
        aria-label="riff7.dev home"
        className="group inline-flex items-center gap-2 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-muted focus-visible:ring-offset-4 focus-visible:ring-offset-portfolio-light-bg dark:focus-visible:ring-offset-portfolio-bg"
      >
        <img
          src={faviconUrl}
          alt=""
          width="28"
          height="28"
          className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:rotate-6"
        />
        <span className="font-semibold text-[0.8rem] sm:text-[0.9rem] tracking-tight text-portfolio-card dark:text-portfolio-main">
          riff7.dev
        </span>
      </a>

      <nav aria-label="Primary navigation" className="flex items-center justify-end gap-2.5 sm:gap-5">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className={navLinkClasses}>
            {link.label}
          </a>
        ))}

        <button
          onClick={toggleTheme}
          className="text-portfolio-muted hover:text-portfolio-card dark:hover:text-portfolio-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-muted focus-visible:ring-offset-4 focus-visible:ring-offset-portfolio-light-bg dark:focus-visible:ring-offset-portfolio-bg ml-1 sm:ml-2 flex items-center justify-center p-1 rounded-md transition-colors w-6 h-6 overflow-hidden shrink-0"
          aria-label="Toggle Theme"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={theme}
              initial={{ y: -10, opacity: 0, rotate: -40 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 10, opacity: 0, rotate: 40 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              {theme === 'dark' ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15a5 5 0 110-10 5 5 0 010 10zm0-11.5a.75.75 0 01.75.75v1a.75.75 0 01-1.5 0v-1A.75.75 0 0110 3.5zm0 12a.75.75 0 01.75.75v1a.75.75 0 01-1.5 0v-1a.75.75 0 01.75-.75zm6.364-11.243a.75.75 0 010 1.06l-.707.708a.75.75 0 11-1.06-1.06l.707-.708a.75.75 0 011.06 0zm-11.314 11.314a.75.75 0 010 1.06l-.707.707a.75.75 0 11-1.061-1.06l.707-.707a.75.75 0 011.06 0zM16.5 10a.75.75 0 01.75-.75h1a.75.75 0 010 1.5h-1a.75.75 0 01-.75-.75zm-13 0a.75.75 0 01.75-.75h1a.75.75 0 010 1.5h-1a.75.75 0 01-.75-.75zm12.121 4.95a.75.75 0 011.06 0l.708.707a.75.75 0 01-1.06 1.061l-.708-.707a.75.75 0 010-1.06zM4.343 4.343a.75.75 0 011.06 0l.707.708a.75.75 0 11-1.06 1.06l-.707-.708a.75.75 0 010-1.06z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </motion.div>
          </AnimatePresence>
        </button>
      </nav>
    </header>
  );
}