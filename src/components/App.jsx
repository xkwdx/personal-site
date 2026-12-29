import React from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './Header';
import HeroGrid from './HeroGrid';
import ProjectsAndAbout from './ProjectsAndAbout';
import { useTheme } from '../utils/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <HeroGrid />
      <ProjectsAndAbout />
    </MotionConfig>
  );
}