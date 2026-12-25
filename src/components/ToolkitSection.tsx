import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@iconify/react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'motion/react';
import type { CredentialItem } from '../types';
import { capabilityGroups, credentialsData } from '../data/portfolioData';

const toolkitListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
};

const toolkitItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 6,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

export const ToolkitSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const isReducedMotion = Boolean(shouldReduceMotion);

  const [selectedCert, setSelectedCert] = useState<CredentialItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isModalOpen = selectedCert !== null;

  const selectedIndex = selectedCert
    ? credentialsData.findIndex((c) => c.index === selectedCert.index)
    : -1;

  const handlePrevCert = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex === -1) return;
    const prevIndex = selectedIndex === 0 ? credentialsData.length - 1 : selectedIndex - 1;
    setSelectedCert(credentialsData[prevIndex]);
  }, [selectedIndex]);

  const handleNextCert = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex === -1) return;
    const nextIndex = selectedIndex === credentialsData.length - 1 ? 0 : selectedIndex + 1;
    setSelectedCert(credentialsData[nextIndex]);
  }, [selectedIndex]);

  // Lock background scroll (both native and GSAP ScrollSmoother) and manage focus on open/close.
  useEffect(() => {
    if (!isModalOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const smoother = ScrollSmoother.get();
    smoother?.paused(true);

    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = originalOverflow;
      smoother?.paused(false);
      triggerRef.current?.focus();
    };
  }, [isModalOpen]);

  // Keyboard navigation and focus trap inside the open dialog.
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrevCert();
      } else if (e.key === 'ArrowRight') {
        handleNextCert();
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, handlePrevCert, handleNextCert]);

  return (
    <section id="toolkit" className="minimal-toolkit-section">
      <div className="toolkit-two-col">
        <div className="toolkit-col toolkit-tools-col">
          <motion.div
            className="section-title-wrap"
            initial={isReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <h2 className="section-title">Technical Stack</h2>
          </motion.div>

          <motion.div
            className="spec-ledger"
            initial={isReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={isReducedMotion ? undefined : toolkitListVariants}
          >
            {capabilityGroups.map((group) => (
              <motion.div
                key={group.code}
                className="spec-group-row"
                variants={isReducedMotion ? undefined : toolkitItemVariants}
              >
                <h3 className="spec-cat-title">{group.category}</h3>
                <ul className="spec-chips" aria-label={`${group.category} tools`}>
                  {group.tools.map((tool) => (
                    <li key={tool.name}>{tool.name}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="toolkit-col toolkit-cred-col">
          <motion.div
            className="section-title-wrap"
            initial={isReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <h2 className="section-title">Certifications &amp; Honors</h2>
          </motion.div>

          <motion.div
            className="chronological-ledger"
            initial={isReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={isReducedMotion ? undefined : toolkitListVariants}
          >
            {Array.from(new Set(credentialsData.map((c) => c.year)))
              .sort((a, b) => Number(b) - Number(a))
              .map((year) => {
                const items = credentialsData.filter((c) => c.year === year);
                return (
                  <motion.div
                    key={year}
                    className="ledger-year-section"
                    variants={isReducedMotion ? undefined : toolkitItemVariants}
                  >
                    <div className="ledger-year-header">
                      <span className="ledger-year-tag">{year}</span>
                      <span className="ledger-year-rule" aria-hidden="true"></span>
                    </div>

                    <div className="ledger-year-list">
                      {items.map((item) => (
                        <button
                          key={item.title + item.year}
                          type="button"
                          onClick={(e) => {
                            triggerRef.current = e.currentTarget;
                            setSelectedCert(item);
                          }}
                          className="ledger-row"
                          aria-label={`View ${item.title} certificate`}
                        >
                          <span className={`ledger-type-tag ${item.type === 'Award' ? 'type-award' : 'type-cert'}`}>
                            {item.type === 'Award' ? 'HONOR' : 'CERT'}
                          </span>

                          <div className="ledger-text-col">
                            <strong className="ledger-title">{item.title}</strong>
                            <span className="ledger-sub-dash">—</span>
                            <span className="ledger-issuer">{item.institution}</span>
                          </div>

                          <Icon icon="lucide:arrow-up-right" width={12} height={12} className="ledger-arrow" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
          </motion.div>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="cert-modal-overlay"
              onClick={() => setSelectedCert(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={isReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={isReducedMotion ? undefined : { opacity: 0 }}
              transition={isReducedMotion ? { duration: 0 } : { duration: 0.2 }}
            >
              <motion.div
                ref={modalRef}
                className="cert-modal-container"
                onClick={(e) => e.stopPropagation()}
                initial={isReducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={isReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
                transition={
                  isReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                }
              >
                <div className="cert-modal-header">
                  <div className="cert-modal-header-left">
                    <span className="cert-modal-status-dot" aria-hidden="true" />
                    <span className="cert-modal-bar-index">
                      {selectedCert.index} / {String(credentialsData.length).padStart(2, '0')}
                    </span>
                    <span className="cert-modal-bar-separator" aria-hidden="true">·</span>
                    <h3 id="cert-modal-title" className="cert-modal-title">
                      {selectedCert.title}
                    </h3>
                  </div>

                  <div className="cert-modal-header-right">
                    <button
                      ref={closeBtnRef}
                      type="button"
                      className="cert-modal-close-btn"
                      onClick={() => setSelectedCert(null)}
                      aria-label="Close modal (ESC)"
                      title="Close (Esc)"
                    >
                      <span>Close</span>
                      <Icon icon="lucide:x" width={14} height={14} />
                    </button>
                  </div>
                </div>

                <div className="cert-modal-stage">
                  <button
                    type="button"
                    className="cert-nav-arrow cert-nav-prev"
                    onClick={handlePrevCert}
                    aria-label="Previous certificate"
                    title="Previous certificate (←)"
                  >
                    <Icon icon="lucide:chevron-left" width={18} height={18} />
                  </button>

                  <div className="cert-modal-image-wrapper">
                    <img
                      src={selectedCert.image}
                      alt={`${selectedCert.title} - ${selectedCert.institution}`}
                      className="cert-modal-image"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <button
                    type="button"
                    className="cert-nav-arrow cert-nav-next"
                    onClick={handleNextCert}
                    aria-label="Next certificate"
                    title="Next certificate (→)"
                  >
                    <Icon icon="lucide:chevron-right" width={18} height={18} />
                  </button>
                </div>

                <div className="cert-modal-footer">
                  <span className="cert-modal-institution">
                    {selectedCert.institution}
                  </span>

                  <div className="cert-modal-nav-dots" aria-label="Certificate navigation">
                    {credentialsData.map((c) => (
                      <button
                        key={c.index}
                        type="button"
                        className={`cert-dot-btn ${c.index === selectedCert.index ? 'active' : ''}`}
                        onClick={() => setSelectedCert(c)}
                        aria-label={`Switch to ${c.title}`}
                        title={`${c.title} (${c.year})`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};
