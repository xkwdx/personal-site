import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { openSecureEmail } from '../utils/helpers';


const PROJECTS = [ // Live - Emerald | Ongoing - Sky | In progress - Amber
  {
    id: '01',
    url: 'https://github.com/xkwdx/personal-site',
    title: 'Personal portfolio',
    desc: 'A restrained dark-mode layout study using five-column CSS grid logic, simple type hierarchy, and honest junior-level.',
    status: 'Live',
    stack: ['React', 'Tailwind', 'Motion']
  },
  {
    id: '02',
    title: 'Interface component notes',
    desc: 'Small UI exercises: buttons, cards, empty states, and navigation pieces rebuilt until spacing and contrast make sense.',
    status: 'Ongoing',
    stack: ['HTML', 'CSS', 'UI']
  },
  {
    id: '03',
    url: 'https://github.com/ra1ndropp/Relevantly',
    title: 'Relevantly',
    desc: "Ukrainian IT job aggregator with skill-based matching. Under development: prototype of website (front-end).",
    status: 'In progress',
    stack: ['React', 'CSS', 'UI']
  }
];

const STATUS_COLORS = {
  'Live': 'bg-emerald-500',
  'Ongoing': 'bg-sky-400',
  'In progress': 'bg-amber-400'
};

const ROLLING_SKILLS = [
  { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "React", url: "https://react.dev/learn" },
  { name: "Tailwind", url: "https://tailwindcss.com/docs" },
  { name: "Vite", url: "https://vite.dev/guide/" },
  { name: "Git", url: "https://git-scm.com/doc" },
  { name: "Claude Code", url: "https://code.claude.com/docs/en/overview" },
  { name: "UI Design", url: "https://web.dev/learn/design" }
];

const WORKING_PRINCIPLES = [
  {
    number: '01',
    title: 'Start with structure',
    detail: 'I build the semantic HTML and responsive layout before reaching for visual effects.'
  },
  {
    number: '02',
    title: 'Make it clear',
    detail: 'I care about readable type, comfortable spacing, useful states, and interfaces that do not fight the user.'
  },
  {
    number: '03',
    title: 'Improve in public',
    detail: 'I share work early, ask for feedback, and use each build to strengthen the fundamentals.'
  }
];

const fadeInUpRow = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }
  }
};

export default function ProjectsAndAbout() {

  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    fetch('https://api.github.com/repos/xkwdx/feedback/issues?labels=approved&state=all&per_page=1')
      .then((res) => (res.ok ? res.json() : []))
      .then((issues) => setFeedback(issues[0] ?? null))
      .catch(() => { });
  }, []);

  const feedbackText = feedback?.body
    ?.split('\n')
    .map((line) =>
      line
        .trim()
        .replace(/^\*\*[^*]+\*\*\s*(\(e\.g\.[^)]*\))?/, '')
        .replace(/^(Project|What worked well|What could be improved \/ Bug found|Screenshot or link \(optional\)):\s*/i, '')
        .replace(/^[-*]\s*/, '')
        .trim()
    )
    .filter((line) => line && !/^(none|n\/a)$/i.test(line))
    .join('\n');

  return (
    <>
      {/* About Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUpRow}
        className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-10 md:gap-[80px] pt-5 border-t border-portfolio-light-border dark:border-portfolio-border mb-20"
        id="about"
      >
        <div>
          <span className="text-[0.7rem] font-mono text-portfolio-muted dark:text-portfolio-darker tracking-wider block mb-6">
            04 / ABOUT
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-portfolio-card dark:text-portfolio-main mb-5">
            Early in the path. Serious about the craft.
          </h3>
          <p className="text-[1.05rem] leading-relaxed font-normal tracking-tight text-portfolio-muted dark:text-portfolio-light-border">
            I'm Nazar Skryminskyi / @riff7, a junior front-end developer building a solid foundation in HTML, CSS, JavaScript, and React. I care about clean structure, useful interfaces, and the small details that make a site feel calm and intentional.
          </p>
          <p className="mt-5 text-[0.9rem] leading-relaxed tracking-tight text-portfolio-muted">
            This portfolio is a record of learning in public—one careful build at a time.
          </p>
        </div>

        <ol className="border-t border-portfolio-light-border dark:border-portfolio-border">
          {WORKING_PRINCIPLES.map((principle) => (
            <li key={principle.number} className="grid grid-cols-[42px_1fr] gap-4 sm:gap-6 py-5 border-b border-portfolio-light-border dark:border-portfolio-border">
              <span className="font-mono text-[0.7rem] text-portfolio-muted dark:text-portfolio-darker pt-0.5">
                {principle.number}
              </span>
              <div>
                <h4 className="font-medium tracking-tight text-portfolio-card dark:text-portfolio-main">
                  {principle.title}
                </h4>
                <p className="mt-2 text-[0.85rem] leading-relaxed tracking-tight text-portfolio-muted">
                  {principle.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        className="mb-20"
        id="projects"
      >
        <header className="flex justify-between items-baseline mb-8">
          <h3 className="text-2xl font-semibold tracking-tight text-portfolio-card dark:text-portfolio-main">
            Selected projects
          </h3>
          <a
            href="https://github.com/xkwdx"
            target="_blank"
            rel="noreferrer"
            className="text-[0.7rem] font-mono text-portfolio-muted dark:text-portfolio-darker tracking-wider hover:text-portfolio-card dark:hover:text-portfolio-main transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-muted rounded-sm"
          >
            GITHUB ↗
          </a>
        </header>

        <div className="flex flex-col">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeInUpRow}
              whileHover={{ x: 6, transition: { duration: 0.2, ease: "easeOut" } }}
              className="relative grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_3fr] gap-2 sm:gap-0 p-[24px_0] border-t border-portfolio-light-border dark:border-portfolio-border last:border-b text-[0.9rem]"
            >
              <div className="font-mono text-portfolio-muted dark:text-portfolio-darker text-[0.75rem] pt-0.5">
                {project.id}
              </div>
              <div>
                <h4 className="font-medium tracking-tight text-portfolio-card dark:text-portfolio-main">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="after:absolute after:inset-0 hover:underline underline-offset-4"
                    >
                      {project.title} ↗
                    </a>
                  ) : (
                    project.title
                  )}
                </h4>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-3 font-mono text-[0.65rem] uppercase tracking-wider text-portfolio-muted dark:text-portfolio-darker">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${STATUS_COLORS[project.status] ?? 'bg-portfolio-muted'}`}
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{project.stack.join(' · ')}</span>
                </div>
              </div>
              <p className="text-portfolio-muted font-normal tracking-tight leading-normal">
                {project.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Ticker / Skills Banner */}
      <div
        className="w-full overflow-hidden whitespace-nowrap border-t border-b border-portfolio-light-border dark:border-portfolio-border py-4 mb-20 relative"
        aria-label="Tools and skills"
      >
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-portfolio-light-bg dark:from-portfolio-bg to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-portfolio-light-bg dark:from-portfolio-bg to-transparent z-10" />
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 24, repeat: Infinity }}
          className="inline-flex font-mono text-[0.75rem] uppercase tracking-widest text-portfolio-muted dark:text-portfolio-darker"
        >
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 gap-12 pr-12">
              {ROLLING_SKILLS.map((skill) => (
                <span key={`${group}-${skill.name}`} className="flex items-center gap-4">
                  <a
                    href={skill.url}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={group === 1 ? -1 : 0}
                    className="hover:text-portfolio-card dark:hover:text-portfolio-main hover:underline underline-offset-4 transition-colors"
                  >
                    {skill.name}
                  </a>
                  <span className="opacity-30">•</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Feedback Section */}
      <section
        id="feedback"
        className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-8 md:gap-[60px] mb-20 pt-5 border-t border-portfolio-light-border dark:border-portfolio-border scroll-mt-8"
      >
        <div>
          <span className="text-[0.7rem] font-mono text-portfolio-muted dark:text-portfolio-darker tracking-wider block mb-6">
            05 / FEEDBACK
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-portfolio-card dark:text-portfolio-main mb-4">
            Good feedback makes the next build better.
          </h3>
          <p className="max-w-[540px] text-portfolio-muted dark:text-portfolio-light-border text-[0.95rem] leading-relaxed tracking-tight">
            If you’ve reviewed my work, collaborated with me, or have a useful thought about this site, I’d genuinely like to hear it.
          </p>
        </div>

        <div className="bg-portfolio-light-inner dark:bg-portfolio-inner border border-portfolio-light-border dark:border-portfolio-subtle rounded-xl p-6 sm:p-7 flex flex-col justify-between min-h-[190px]">
          <span className="font-mono text-3xl leading-none text-portfolio-muted dark:text-portfolio-darker" aria-hidden="true">
            “
          </span>
          <div>
            <p className="text-[0.9rem] leading-relaxed whitespace-pre-line text-portfolio-card dark:text-portfolio-main line-clamp-5 break-words">
              {feedbackText || 'This space is reserved for real feedback—not placeholder praise.'}
            </p>
            {feedbackText && (
              <a href={feedback.html_url} target="_blank" rel="noreferrer" className="block mt-2 text-[0.75rem] text-portfolio-muted">
                — @{feedback.user.login}
              </a>
            )}
            <a
              href="https://github.com/xkwdx/feedback/issues/new?template=feedback.md"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 mt-5 text-[0.85rem] font-medium text-portfolio-muted hover:text-portfolio-card dark:hover:text-portfolio-main transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-muted rounded-sm"
            >
              Leave feedback <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="mb-[100px]" id="footer">
        <h2 className="text-3xl sm:text-4xl font-medium leading-snug tracking-tighter max-w-[600px] mb-[40px] sm:mb-[60px] text-portfolio-card dark:text-portfolio-main">
          If you're okay with beginner energy and serious taste, say hello.
        </h2>

        <div className="flex flex-wrap gap-4 justify-between items-center pt-5 border-t border-portfolio-light-border dark:border-portfolio-border text-[0.85rem] text-portfolio-muted">
          <a
            href="#"
            onClick={openSecureEmail}
            className="tracking-tight hover:text-portfolio-card dark:hover:text-portfolio-main transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-muted rounded-sm"
          >
            hello [at] riff7.dev
          </a>

          <div className="flex gap-4">
            <a
              target="_blank"
              rel="noreferrer"
              aria-label="Visit @riff7 on GitHub"
              href="https://github.com/xkwdx"
              className="group rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-muted"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                className="fill-portfolio-muted transition-colors duration-150 group-hover:fill-portfolio-card dark:group-hover:fill-portfolio-main"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}