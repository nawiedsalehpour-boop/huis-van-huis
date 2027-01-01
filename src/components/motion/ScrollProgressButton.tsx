/**
 * @file src/components/motion/ScrollProgressButton.tsx
 * @description Floating right-edge contact button with scroll visibility that routes directly to the Contact form.
 */

import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useScroll, useSpring} from 'motion/react';
import {Mail} from 'lucide-react';
import {useRouter} from '../../lib/router';
import {ARCHITECTURAL_EASE} from './tokens';

interface ScrollProgressButtonProps {
  label: string;
}

/**
 * Floating right-edge Email & Inquiry action button (replacing the old scroll-to-top button).
 * - Slides smoothly in from the right edge once the visitor scrolls past the hero.
 * - Automatically hides when back at the top or while the #contact-form is already in view.
 * - Clicking routes directly to /contact and scrolls smoothly into the email/inquiry form.
 */
export function ScrollProgressButton({label}: ScrollProgressButtonProps) {
  const {route, navigate} = useRouter();
  const [visible, setVisible] = useState(false);
  const {scrollYProgress} = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let formInView = false;
    let observer: IntersectionObserver | null = null;

    const computeVisibility = () => {
      const scrolledEnough = window.scrollY > 320;
      setVisible(scrolledEnough && !formInView);
    };

    const formEl = document.getElementById('contact-form');
    if (route === '/contact' && formEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          formInView = entries.some((entry) => entry.isIntersecting);
          computeVisibility();
        },
        {threshold: 0.12},
      );
      observer.observe(formEl);
    }

    computeVisibility();
    window.addEventListener('scroll', computeVisibility, {passive: true});
    return () => {
      window.removeEventListener('scroll', computeVisibility);
      observer?.disconnect();
    };
  }, [route]);

  const handleClick = () => {
    if (route === '/contact') {
      const el = document.getElementById('contact-form');
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
        window.setTimeout(() => {
          document.getElementById('contact-full-name')?.focus({preventScroll: true});
        }, 480);
        return;
      }
    }
    navigate('/contact', {state: {focusForm: true, token: Date.now()}});
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="floating-contact-btn"
          type="button"
          onClick={handleClick}
          aria-label={label}
          title={label}
          initial={{opacity: 0, y: 18, scale: 0.92}}
          animate={{opacity: 1, y: 0, scale: 1}}
          exit={{opacity: 0, y: 18, scale: 0.92}}
          whileHover={{scale: 1.03}}
          whileTap={{scale: 0.95}}
          transition={{duration: 0.3, ease: ARCHITECTURAL_EASE}}
          className="group fixed right-4 bottom-5 sm:right-6 sm:bottom-7 z-30 flex items-center gap-0 rounded-full bg-[#253B32] text-[#FFFFFF] border border-[#91A58E]/45 shadow-[0_14px_34px_-10px_rgba(37,59,50,0.52)] backdrop-blur-md cursor-pointer transition-colors duration-250 hover:bg-[#526B57] hover:border-[#C5D0C0]/70 overflow-hidden h-12 sm:h-13 pl-0 pr-0"
        >
          {/* Expandable label shown smoothly on desktop hover */}
          <span className="hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-medium tracking-[0.015em] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-w-[180px] group-hover:pl-4 group-hover:pr-1 group-hover:opacity-100">
            {label}
          </span>

          {/* Fixed circular icon dock with live scroll-progress hairline ring */}
          <span className="relative flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 48 48"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="opacity-20"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="#C5D0C0"
                strokeWidth="1.5"
                strokeLinecap="round"
                style={{pathLength: smoothProgress}}
              />
            </svg>
            <Mail
              className="h-4.5 w-4.5 transition-transform duration-250 group-hover:scale-105"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
