import React from 'react';
import { motion } from 'framer-motion';

// --- SECURITY: ANTI-SPAM EMAIL OBFUSCATION ---
const openSecureEmail = (e) => {
  e.preventDefault();
  const user = "hello";         // Your prefix
  const domain = "riff7.dev";     // Your custom portfolio domain
  window.location.href = `mailto:${user}@${domain}`;
};

export default function ProjectsAndAbout() {
  const projects = [
    { id: '01', title: 'Personal portfolio', desc: 'A restrained dark-mode layout study using five-column CSS grid logic, simple type hierarchy, and honest junior-level.' },
    { id: '02', title: 'Interface component notes', desc: 'Small UI exercises: buttons, cards, empty states, and navigation pieces rebuilt until spacing and contrast make sense.' },
    { id: '03', title: 'React interaction sketches', desc: 'Under development: exploring React\'s component model and state management.' }
  ];

  const coreTech = [
    { name: 'HTML5', detail: 'Semantic Structure' },
    { name: 'CSS3 / SCSS', detail: 'Flexbox & Grid Logic' },
    { name: 'JavaScript (ES6+)', detail: 'DOM / Logic / State' }
  ];

  const frameworks = [
    { name: 'React.js', detail: 'Component Lifecycle' },
    { name: 'Tailwind CSS', detail: 'Utility-First Design' }
  ];

  const tools = [
    { name: 'Git & GitHub', detail: 'Version Control' },
    { name: 'Cursor / VS Code', detail: 'Development Environment' }
  ];

  const rollingSkills = ["HTML5", "CSS3", "JavaScript", "React", "Tailwind", "Vite", "Git", "UI Design"];

  const fadeInUpRow = {
    hidden: { opacity: 0, y: 12 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }
    }
  };

  return (
    <>
      {/* Projects */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        className="mb-20" 
        id="projects"
      >
        <header className="flex justify-between items-baseline mb-8">
          <h3 className="text-2xl font-semibold tracking-tight text-portfolio-card dark:text-portfolio-main">Selected projects</h3>
          <span className="text-[0.7rem] font-mono text-portfolio-muted dark:text-portfolio-darker tracking-wider">04 / WORK</span>
        </header>

        <div className="flex flex-col">
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              variants={fadeInUpRow} 
              whileHover={{ x: 6, transition: { duration: 0.2, ease: "easeOut" } }}
              className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_3fr] gap-2 sm:gap-0 p-[24px_0] border-t border-portfolio-light-border dark:border-portfolio-border last:border-b text-[0.9rem] cursor-pointer"
            >
              <div className="font-mono text-portfolio-muted dark:text-portfolio-darker text-[0.75rem] pt-0.5">{project.id}</div>
              <h4 className="font-medium tracking-tight text-portfolio-card dark:text-portfolio-main">{project.title}</h4>
              <p className="text-portfolio-muted font-normal tracking-tight leading-normal">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Infinite Rolling Marquee */}
      <div className="w-full overflow-hidden whitespace-nowrap border-t border-b border-portfolio-light-border dark:border-portfolio-border py-4 mb-20 relative">
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-portfolio-light-bg dark:from-portfolio-bg to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-portfolio-light-bg dark:from-portfolio-bg to-transparent z-10" />
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 20, repeat: Infinity }}
          className="inline-flex gap-12 font-mono text-[0.75rem] uppercase tracking-widest text-portfolio-muted dark:text-portfolio-darker"
        >
          {[...rollingSkills, ...rollingSkills].map((skill, i) => (
            <span key={i} className="flex items-center gap-4">
              {skill} <span className="opacity-30">•</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* About Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUpRow}
        className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-[60px] pt-5 border-t border-portfolio-light-border dark:border-portfolio-border mb-20" 
        id="about"
      >
        <div>
          <span className="text-[0.7rem] font-mono text-portfolio-muted dark:text-portfolio-darker tracking-wider block mb-6">05 / BIO & STACK</span>
          <p className="text-[1.1rem] leading-relaxed font-normal tracking-tight text-portfolio-card dark:text-[#e0e0e0]">I'm @riff7, a junior front-end developer at the beginning of the path. I make websites with HTML, CSS, JavaScript, Cursor and React while focusing on clean structure, useful interfaces, and steady progress. This site is a clean record of learning, taste, and consistency after high school.</p>
        </div>
        
        <div className="flex flex-col">
          <div className="text-[0.7rem] uppercase tracking-wider text-portfolio-card dark:text-portfolio-main opacity-40 mb-2 font-semibold">Core Development</div>
          {coreTech.map(t => (
            <div key={t.name} className="grid grid-cols-2 py-2.5 border-b border-portfolio-light-border dark:border-portfolio-subtle text-[0.85rem]">
              <span className="font-medium tracking-tight text-portfolio-card dark:text-portfolio-main">{t.name}</span>
              <span className="text-right font-mono text-portfolio-muted dark:text-portfolio-darker">{t.detail}</span>
            </div>
          ))}

          <div className="text-[0.7rem] uppercase tracking-wider text-portfolio-card dark:text-portfolio-main opacity-40 mb-2 mt-6 font-semibold">Frameworks & Libraries</div>
          {frameworks.map(t => (
            <div key={t.name} className="grid grid-cols-2 py-2.5 border-b border-portfolio-light-border dark:border-portfolio-subtle text-[0.85rem]">
              <span className="font-medium tracking-tight text-portfolio-card dark:text-portfolio-main">{t.name}</span>
              <span className="text-right font-mono text-portfolio-muted dark:text-portfolio-darker">{t.detail}</span>
            </div>
          ))}

          <div className="text-[0.7rem] uppercase tracking-wider text-portfolio-card dark:text-portfolio-main opacity-40 mb-2 mt-6 font-semibold">Environment & Tools</div>
          {tools.map(t => (
            <div key={t.name} className="grid grid-cols-2 py-2.5 border-b border-portfolio-light-border dark:border-portfolio-subtle text-[0.85rem]">
              <span className="font-medium tracking-tight text-portfolio-card dark:text-portfolio-main">{t.name}</span>
              <span className="text-right font-mono text-portfolio-muted dark:text-portfolio-darker">{t.detail}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="mb-[100px]" id="footer">
        <h2 className="text-3xl sm:text-4xl font-medium leading-snug tracking-tighter max-w-[600px] mb-[40px] sm:mb-[60px] text-portfolio-card dark:text-portfolio-main">If you're okay with beginner energy and serious taste, say hello.</h2>
        <div className="flex flex-wrap gap-4 justify-between items-center pt-5 border-t border-portfolio-light-border dark:border-portfolio-border text-[0.85rem] text-portfolio-muted">
          {/* Restored and secured custom domain text/node */}
          <a 
            href="#" 
            onClick={openSecureEmail} 
            className="tracking-tight hover:text-portfolio-card dark:hover:text-portfolio-main transition-colors duration-150"
          >
            hello [at] riff7.dev
          </a>
          <div className="flex gap-4">
            <a target="_blank" rel="noreferrer" href="https://github.com/xkwdx" className="group">
              <svg width="18" height="18" viewBox="0 0 24 24" className="fill-portfolio-muted transition-colors duration-150 group-hover:fill-portfolio-card dark:group-hover:fill-portfolio-main"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}