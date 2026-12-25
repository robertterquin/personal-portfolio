import React from 'react';
import { Icon } from '@iconify/react';
import { motion, useReducedMotion } from 'motion/react';
import { personalData } from '../data/portfolioData';
import heroImg from '../assets/hero.webp';
import { TiltCard } from './ui/TiltCard';

const ease = [0.16, 1, 0.3, 1] as const;

export const Hero: React.FC = () => {
  const isReducedMotion = Boolean(useReducedMotion());

  return (
    <section id="top" className="architectural-hero">
      <div className="hero-grid">
        <div className="hero-content">
          <h1 className="hero-title" aria-label="Robert Terquin Laqui">
            <span className="hero-title-line-mask">
              <motion.span
                className="hero-title-line"
                initial={isReducedMotion ? false : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={isReducedMotion ? { duration: 0 } : { duration: 0.78, delay: 0.06, ease }}
              >
                ROBERT
              </motion.span>
            </span>

            <span className="hero-title-line-mask">
              <motion.span
                className="hero-title-line"
                initial={isReducedMotion ? false : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={isReducedMotion ? { duration: 0 } : { duration: 0.78, delay: 0.16, ease }}
              >
                TERQUIN
              </motion.span>
            </span>

            <span className="hero-title-line-mask">
              <motion.span
                className="hero-title-line"
                initial={isReducedMotion ? false : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={isReducedMotion ? { duration: 0 } : { duration: 0.78, delay: 0.26, ease }}
              >
                LAQUI<span className="hero-title-dot">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-role"
            initial={isReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={isReducedMotion ? { duration: 0 } : { duration: 0.65, delay: 0.32, ease }}
          >
            {personalData.role}
            <span className="hero-role-dash" aria-hidden="true"> — </span>
            <span className="hero-role-specialty">{personalData.specialty}</span>
          </motion.p>

          <motion.p
            className="hero-bio"
            initial={isReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={isReducedMotion ? { duration: 0 } : { duration: 0.65, delay: 0.38, ease }}
          >
            {personalData.shortBio}
          </motion.p>

          <motion.div
            className="hero-achievement-strip"
            initial={isReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={isReducedMotion ? { duration: 0 } : { duration: 0.65, delay: 0.48, ease }}
          >
            <a
              href="https://stdominiccollege.edu.ph/Campus_Life/Article/SDCA-Brute4z-Team-Places-2nd-Runner-Up-in-CALABARZON-HackForGov-2025"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-achievement-link"
              title="Read official HackForGov 2025 announcement article"
            >
              <Icon icon="lucide:trophy" className="hero-achievement-icon" width={18} height={18} />
              <span className="hero-achievement-text">HackForGov 2025 — 2nd Runner-Up</span>
              <Icon icon="lucide:arrow-up-right" className="hero-achievement-arrow" width={16} height={16} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-portrait-stage"
          initial={isReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={isReducedMotion ? { duration: 0 } : { duration: 0.85, delay: 0.2, ease }}
        >
          <TiltCard
            className="portrait-tilt-wrap"
            innerClassName="portrait-frame"
            maxTilt={7.5}
            glare
          >
            <span className="portrait-corner portrait-corner-tl" aria-hidden="true">+</span>
            <span className="portrait-corner portrait-corner-tr" aria-hidden="true">+</span>
            <span className="portrait-corner portrait-corner-bl" aria-hidden="true">+</span>
            <span className="portrait-corner portrait-corner-br" aria-hidden="true">+</span>

            <img
              src={heroImg}
              alt="Robert Terquin"
              className="portrait-img"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};
