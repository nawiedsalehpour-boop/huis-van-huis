/**
 * @file src/components/PrivacyModal.tsx
 * @description Accessible dialog displaying Huis van Cijfers privacy policy notice in the active language.
 */

import {useEffect, useRef} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {X} from 'lucide-react';
import {SITE_CONFIG} from '../config/site';
import {ARCHITECTURAL_EASE} from './motion/tokens';
import type {TranslationDictionary} from '../translations';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
  copy: TranslationDictionary['privacyModal'];
}

export function PrivacyModal({open, onClose, copy}: PrivacyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="privacy-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2, ease: ARCHITECTURAL_EASE}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#253B32]/45 backdrop-blur-[2px] p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="privacy-panel"
            initial={{opacity: 0, y: 12, scale: 0.985}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 8, scale: 0.985}}
            transition={{duration: 0.24, ease: ARCHITECTURAL_EASE}}
            className="w-full max-w-xl max-h-[88svh] overflow-y-auto rounded-sm bg-[#FFFFFF] p-6 sm:p-10 text-[#1D2227] border border-[#91A58E]/40 shadow-[0_24px_64px_-24px_rgba(37,59,50,0.3)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#C5D0C0]">
              <h2
                id="privacy-modal-title"
                className="text-[28px] sm:text-3xl font-editorial font-medium text-[#253B32]"
              >
                {copy.title}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={copy.close}
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#253B32] hover:bg-[#EAEDE5] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#4F5954]">
              {copy.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                  {index === copy.paragraphs.length - 1 ? (
                    <>
                      {' '}
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-[#253B32] font-medium underline underline-offset-4 hover:text-[#526B57] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                      .
                    </>
                  ) : null}
                </p>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="btn-tonal min-h-[44px] px-6 py-2.5 text-sm font-medium bg-[#526B57] text-[#FFFFFF] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                {copy.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
