import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { openSecureEmail } from '../utils/helpers';

const TERMINAL_LINES = [
  "name: Nazar Skryminskyi",
  "based: Gdynia, PL",
  "stage: After high school",
  "tools: HTML / React / Claude / Git"
];

const ORIG_CURRENTLY_TAGS = "HTML / CSS / JS / React";

function SequentialTypewriter({ isCardInView }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  useEffect(() => {
    if (!isCardInView) {
      setCurrentLineIndex(0);
    }
  }, [isCardInView]);

  return (
    <div className="text-portfolio-card dark:text-portfolio-main space-y-1.5 font-mono min-h-[84px]">
      {TERMINAL_LINES.map((lineText, index) => {
        const isPastLine = index < currentLineIndex;
        const isCurrentLine = index === currentLineIndex;
        const isHiddenLine = index > currentLineIndex;

        if (isHiddenLine || !isCardInView) return null;

        return (
          <div key={index} className="flex items-start">
            <span className="text-portfolio-muted dark:text-portfolio-darker mr-2 select-none">
              0{index + 1}
            </span>
            <div>
              {isPastLine ? (
                <span>{lineText}</span>
              ) : (
                <motion.span
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.03 } }
                  }}
                  onAnimationComplete={() => {
                    if (currentLineIndex < TERMINAL_LINES.length - 1) {
                      setCurrentLineIndex((prev) => prev + 1);
                    }
                  }}
                >
                  {Array.from(lineText).map((char, charIdx) => (
                    <motion.span
                      key={charIdx}
                      variants={{
                        hidden: { opacity: 0, display: "none" },
                        visible: { opacity: 1, display: "inline" }
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.span>
              )}

              {isCurrentLine && (
                <span className="inline-block w-[2px] h-[14px] bg-portfolio-card dark:bg-portfolio-main ml-1 animate-pulse-cursor select-none align-middle" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MiniTypewriter({ text, delay = 0 }) {
  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.04, delayChildren: delay } }
      }}
    >
      {Array.from(text).map((char, idx) => (
        <motion.span
          key={idx}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 }
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

import portraitDark from '../assets/portrait.jpg';
import portraitLight from '../assets/portrait-light.jpg';
export default function HeroGrid() {
  const [time, setTime] = useState('');
  const [isCardTwoInView, setIsCardTwoInView] = useState(false);
  const [isCalibrated, setIsCalibrated] = useState(false);
  const [isTagsCalibrated, setIsTagsCalibrated] = useState(true);

  const scrambleCount = useMotionValue(0);
  const tagsScrambleCount = useMotionValue(0);

  const scrambledStr = useTransform(scrambleCount, () => {
    if (isCalibrated && time) return time;
    const digits = "0123456789:";
    let res = "";
    for (let i = 0; i < 8; i++) {
      res += i === 2 || i === 5 ? ":" : digits[Math.floor(Math.random() * 10)];
    }
    return res;
  });

  const scrambledTagsStr = useTransform(tagsScrambleCount, () => {
    if (isTagsCalibrated) return ORIG_CURRENTLY_TAGS;
    const glyphs = "X_$%_01/&!?#[]";
    let res = "";
    for (let i = 0; i < ORIG_CURRENTLY_TAGS.length; i++) {
      if (ORIG_CURRENTLY_TAGS[i] === " " || ORIG_CURRENTLY_TAGS[i] === "/") {
        res += ORIG_CURRENTLY_TAGS[i];
      } else {
        res += glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    }
    return res;
  });

  const triggerSync = () => {
    setIsCalibrated(false);
    animate(scrambleCount, [0, 10], {
      duration: 0.4,
      onComplete: () => setIsCalibrated(true)
    });
  };

  const triggerTagsSync = () => {
    setIsTagsCalibrated(false);
    animate(tagsScrambleCount, [0, 10], {
      duration: 0.5,
      onComplete: () => setIsTagsCalibrated(true)
    });
  };

  useEffect(() => {
    const updateClock = () => {
      const options = {
        timeZone: 'Europe/Warsaw',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    triggerSync();

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }
    }
  };

  const metricBoxHover = {
    y: -4,
    transition: { duration: 0.2, ease: "easeOut" }
  };

  const metricBoxHoverClasses =
    "hover:border-portfolio-muted/40 hover:bg-black/[0.04] dark:hover:bg-white/[0.04] transition-colors duration-200";

  return (
    <motion.main
      id="main-content"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-5 mb-20 text-portfolio-card dark:text-portfolio-main"
    >
      {/* Card 01 */}
      <motion.article
        variants={cardVariants}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
        className="bg-portfolio-light-card dark:bg-portfolio-card border border-portfolio-light-border dark:border-portfolio-border rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
      >
        <div className="w-full flex-1 flex flex-col">
          <span className="text-[0.7rem] uppercase tracking-wider font-medium text-portfolio-muted dark:text-portfolio-darker block mb-6">01 / Personal Index</span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tighter mb-4">They call me, @riff7</h1>
          <p className="text-portfolio-muted dark:text-portfolio-light-border text-[0.95rem] font-normal tracking-tight leading-relaxed">Junior front-end learner after high school. Serious about fundamentals, quiet interfaces, and getting better in public.</p>

          <div className="bg-portfolio-light-inner dark:bg-[#161616] border border-portfolio-light-border dark:border-portfolio-border rounded-lg max-w-[380px] w-full aspect-square md:aspect-auto md:flex-1 md:min-h-[380px] relative overflow-hidden my-8 mx-auto">
            <img
              src={portraitDark}
              alt="Profile picture"
              className="hidden dark:block absolute inset-0 w-full h-full object-cover grayscale contrast-125"
            />
            <img
              src={portraitLight}
              alt="Profile picture"
              className="block dark:hidden absolute inset-0 w-full h-full object-cover grayscale contrast-125"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          <motion.div
            whileHover={metricBoxHover}
            onHoverStart={triggerSync}
            className={`bg-portfolio-light-inner dark:bg-portfolio-inner border border-portfolio-light-border dark:border-transparent rounded-lg p-[12px_16px] cursor-default ${metricBoxHoverClasses}`}
          >
            <span className="text-[0.65rem] text-portfolio-muted dark:text-portfolio-darker block mb-1">Local Time</span>
            <span className="text-[0.8rem] font-mono tracking-tight text-portfolio-card dark:text-portfolio-main block">
              {isCalibrated ? time : <motion.span>{scrambledStr}</motion.span>}
            </span>
          </motion.div>

          <motion.div
            whileHover={metricBoxHover}
            className={`bg-portfolio-light-inner dark:bg-portfolio-inner border border-portfolio-light-border dark:border-transparent rounded-lg p-[12px_16px] cursor-default ${metricBoxHoverClasses}`}
          >
            <span className="text-[0.65rem] text-portfolio-muted dark:text-portfolio-darker block mb-1">Status</span>
            <span className="text-[0.8rem] font-normal tracking-tight text-portfolio-card dark:text-portfolio-main block truncate">
              <MiniTypewriter text="Learning Basics" delay={0.3} />
            </span>
          </motion.div>

          <motion.div
            whileHover={metricBoxHover}
            className={`bg-portfolio-light-inner dark:bg-portfolio-inner border border-portfolio-light-border dark:border-transparent rounded-lg p-[12px_16px] cursor-default ${metricBoxHoverClasses}`}
          >
            <span className="text-[0.65rem] text-portfolio-muted dark:text-portfolio-darker block mb-1">Focus</span>
            <span className="text-[0.8rem] font-normal tracking-tight text-portfolio-card dark:text-portfolio-main block truncate">
              <MiniTypewriter text="Front-End Dev" delay={0.6} />
            </span>
          </motion.div>
        </div>
      </motion.article>

      {/* Card 02 */}
      <motion.article
        variants={cardVariants}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
        onViewportEnter={() => setIsCardTwoInView(true)}
        onViewportLeave={() => setIsCardTwoInView(false)}
        viewport={{ amount: 0.3 }}
        className="bg-portfolio-light-card dark:bg-portfolio-card border border-portfolio-light-border dark:border-portfolio-border rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
      >
        <div className="w-full">
          <span className="text-[0.7rem] uppercase tracking-wider font-medium text-portfolio-muted dark:text-portfolio-darker block mb-6">02 / Personal Info</span>
          <h2 className="text-2xl font-medium tracking-tight mb-4"> A small readme for @riff7.</h2>

          <div className="bg-portfolio-light-inner dark:bg-portfolio-terminal border border-portfolio-light-border dark:border-portfolio-border rounded-lg p-4 font-mono text-[0.8rem] mb-6">
            <div className="flex justify-between items-center mb-4 text-portfolio-muted dark:text-portfolio-darker">
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-portfolio-muted dark:bg-portfolio-darker rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-portfolio-muted dark:bg-portfolio-darker rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-portfolio-muted dark:bg-portfolio-darker rounded-full"></span>
              </div>
              <span className="text-[0.75rem]">riff7.profile.txt</span>
            </div>

            <SequentialTypewriter isCardInView={isCardTwoInView} />
          </div>

          <motion.div
            whileHover={metricBoxHover}
            onHoverStart={triggerTagsSync}
            className={`bg-portfolio-light-inner dark:bg-portfolio-inner border border-portfolio-light-border dark:border-portfolio-subtle rounded-lg p-6 flex flex-col cursor-default ${metricBoxHoverClasses}`}
          >
            <span className="text-[0.65rem] uppercase tracking-wider text-portfolio-muted dark:text-portfolio-darker text-left">Currently</span>
            <p className="text-[0.88rem] text-portfolio-muted dark:text-portfolio-light-border tracking-tight leading-relaxed mt-3 mb-5">Building small things until the basics feel natural: structure, spacing, responsiveness, and readable front-end code.</p>
            <div className="text-[0.75rem] font-mono text-portfolio-muted dark:text-portfolio-darker">
              {isTagsCalibrated ? ORIG_CURRENTLY_TAGS : <motion.span>{scrambledTagsStr}</motion.span>}
            </div>
          </motion.div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { label: 'GitHub ↗', href: 'https://github.com/xkwdx' },
              { label: 'Projects ↓', href: '#projects' },
              { label: 'Feedback ↓', href: '#feedback' }
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className={`text-center text-[0.75rem] font-mono py-3 rounded-lg bg-portfolio-light-inner dark:bg-portfolio-inner border border-portfolio-light-border dark:border-transparent ${metricBoxHoverClasses}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-portfolio-light-border dark:border-portfolio-border" id="contact">
          <span className="text-[0.7rem] uppercase tracking-wider font-medium text-portfolio-muted dark:text-portfolio-darker block mb-2">03 / Contact</span>
          <p className="text-[0.85rem] tracking-tight mb-2 text-portfolio-muted dark:text-portfolio-light-border">Open for feedback, small collaborations, and learning opportunities.</p>
          <a
            href="#"
            onClick={openSecureEmail}
            className="flex justify-between items-center text-[1.1rem] font-medium tracking-tight mt-2 text-portfolio-card dark:text-portfolio-main group"
          >
            <span>hello [at] riff7.dev</span>
            <span className="transform group-hover:translate-x-1 transition-transform">➔</span>
          </a>
        </div>
      </motion.article>
    </motion.main>
  );
}