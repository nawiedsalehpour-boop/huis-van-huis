/**
 * @file src/sections/ContactSection.tsx
 * @description Contact details panel (email with copy button, +31 phone, Tilburg location, LinkedIn)
 * paired with a validated inquiry form connected to POST /api/contact.
 */

import {useCallback, useEffect, useRef, useState, type FormEvent} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Globe,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {LinkedInIcon} from '../components/LinkedInIcon';
import {DraftedRule} from '../components/motion/DraftedRule';
import {MaskedText} from '../components/motion/MaskedText';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {SITE_CONFIG} from '../config/site';
import {
  fetchCaptchaChallenge,
  submitContactForm,
  type CaptchaChallengeData,
} from '../services/contactApi';
import type {ContactPayload, Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface ContactSectionProps {
  language: Language;
  copy: TranslationDictionary['contact'];
  mobileUi?: TranslationDictionary['mobileUi'];
  onOpenPrivacy: () => void;
  preselectedSubject?: {index: number; token: number} | null;
  focusFormToken?: number | null;
  hideHeader?: boolean;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'not_configured' | 'rate_limited' | 'error';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  preferredDate: string;
  message: string;
  website: string;
  captchaAnswer: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  preferredDate: '',
  message: '',
  website: '',
  captchaAnswer: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function createFallbackChallenge(): CaptchaChallengeData {
  const a = Math.floor(Math.random() * 12) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  return {a, b, token: ''};
}

export function ContactSection({
  language,
  copy,
  mobileUi,
  onOpenPrivacy,
  preselectedSubject = null,
  focusFormToken = null,
  hideHeader = false,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [focusedField, setFocusedField] = useState<keyof FormValues | null>(null);
  const [captcha, setCaptcha] = useState<CaptchaChallengeData>(() => createFallbackChallenge());
  const [captchaLoading, setCaptchaLoading] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);
  const phoneHref = SITE_CONFIG.contact.phoneHref;

  const loadNewChallenge = useCallback(async () => {
    setCaptchaLoading(true);
    const serverChallenge = await fetchCaptchaChallenge();
    setCaptcha(serverChallenge ?? createFallbackChallenge());
    setValues((prev) => ({...prev, captchaAnswer: ''}));
    setErrors((prev) => ({...prev, captchaAnswer: undefined}));
    setCaptchaLoading(false);
  }, []);

  useEffect(() => {
    void loadNewChallenge();
  }, [loadNewChallenge]);

  const trimmedCaptcha = values.captchaAnswer.trim();
  const isCaptchaCorrect =
    /^\d{1,3}$/.test(trimmedCaptcha) && Number(trimmedCaptcha) === captcha.a + captcha.b;

  useEffect(() => {
    if (
      preselectedSubject !== null &&
      preselectedSubject.index >= 0 &&
      preselectedSubject.index < copy.form.subjectOptions.length
    ) {
      const nextSubject = copy.form.subjectOptions[preselectedSubject.index];
      setValues((prev) => ({...prev, subject: nextSubject}));
      setErrors((prev) => ({...prev, subject: undefined}));
      setSubmitState('idle');
    }
  }, [preselectedSubject, copy.form.subjectOptions]);

  useEffect(() => {
    if (!focusFormToken) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById('contact-form');
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
      window.setTimeout(() => {
        document.getElementById('contact-fullName')?.focus({preventScroll: true});
      }, 460);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focusFormToken]);

  const validateSingleField = (field: keyof FormValues, rawValue: string): string | undefined => {
    const v = copy.form.validation;
    const value = rawValue.trim();

    switch (field) {
      case 'fullName':
        return value ? undefined : v.fullNameRequired;
      case 'email':
        if (!value) return v.emailRequired;
        return EMAIL_PATTERN.test(value) ? undefined : v.emailInvalid;
      case 'subject':
        return value ? undefined : v.subjectRequired;
      case 'message':
        if (!value) return v.messageRequired;
        return value.length < 10 ? v.messageTooShort : undefined;
      case 'captchaAnswer':
        if (!/^\d{1,3}$/.test(value)) return v.captchaInvalid;
        return Number(value) === captcha.a + captcha.b ? undefined : v.captchaInvalid;
      default:
        return undefined;
    }
  };

  const validate = (): Partial<Record<keyof FormValues, string>> => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    const fields: Array<keyof FormValues> = [
      'fullName',
      'email',
      'subject',
      'message',
      'captchaAnswer',
    ];
    for (const field of fields) {
      const message = validateSingleField(field, values[field]);
      if (message) next[field] = message;
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (touched[field] || errors[field]) {
      setErrors((prev) => ({...prev, [field]: validateSingleField(field, value)}));
    }
    if (submitState !== 'idle' && submitState !== 'submitting') {
      setSubmitState('idle');
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setFocusedField((prev) => (prev === field ? null : prev));
    setTouched((prev) => ({...prev, [field]: true}));
    setErrors((prev) => ({...prev, [field]: validateSingleField(field, values[field])}));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable — leave link clickable
    }
  };

  const focusFirstInvalid = (validationErrors: Partial<Record<keyof FormValues, string>>) => {
    const order: Array<keyof FormValues> = [
      'fullName',
      'email',
      'subject',
      'message',
      'captchaAnswer',
    ];
    const firstKey = order.find((key) => validationErrors[key]);
    if (!firstKey || !formRef.current) return;
    formRef.current.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setTouched({
        fullName: true,
        email: true,
        subject: true,
        message: true,
        captchaAnswer: true,
      });
      setErrors(validationErrors);
      focusFirstInvalid(validationErrors);
      return;
    }

    setErrors({});
    setSubmitState('submitting');

    const payload: ContactPayload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim() || undefined,
      subject: values.subject.trim(),
      preferredDate: values.preferredDate.trim() || undefined,
      message: values.message.trim(),
      language,
      website: values.website,
      captchaAnswer: values.captchaAnswer.trim(),
      captchaToken: captcha.token,
    };

    const result = await submitContactForm(payload);

    if (result.ok) {
      setSubmitState('sent');
      setValues(INITIAL_VALUES);
      setTouched({});
      void loadNewChallenge();
      return;
    }

    if (result.code === 'VALIDATION_ERROR' && result.fieldErrors) {
      const serverErrors = result.fieldErrors as Partial<Record<keyof FormValues, string>>;
      if (serverErrors.captchaAnswer) {
        void loadNewChallenge();
      }
      setErrors(serverErrors);
      focusFirstInvalid(serverErrors);
      setSubmitState('idle');
      return;
    }

    if (result.code === 'EMAIL_NOT_CONFIGURED') {
      setSubmitState('not_configured');
      return;
    }

    if (result.code === 'RATE_LIMITED') {
      setSubmitState('rate_limited');
      return;
    }

    setSubmitState('error');
  };

  const getInputClass = (field?: keyof FormValues) => {
    const hasError = field ? Boolean(errors[field]) : false;
    return `w-full min-h-[48px] rounded-sm bg-[#FFFFFF] border px-4 py-3 text-[16px] lg:text-[15px] text-[#1D2227] placeholder:text-[#91A58E] focus:outline-none transition-colors duration-250 ${
      hasError
        ? 'border-[#253B32]'
        : 'border-[#C5D0C0] focus:border-[#526B57]'
    }`;
  };

  const renderFocusLine = (field: keyof FormValues) => (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={{scaleX: focusedField === field ? 1 : 0, opacity: focusedField === field ? 1 : 0}}
      transition={{duration: 0.34, ease: ARCHITECTURAL_EASE}}
      className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] origin-center bg-[#526B57]"
    />
  );

  const labelClass = 'block text-[13px] font-medium text-[#253B32] mb-2';
  const messageLength = values.message.trim().length;

  return (
    <section
      id="contact"
      className={`bg-[#FFFFFF] scroll-mt-20 ${
        hideHeader ? 'py-14 sm:py-20 lg:py-24' : 'py-20 sm:py-26 lg:py-32'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Intro & verified direct contact details */}
          <div className="lg:col-span-5 space-y-8">
            {!hideHeader && (
              <div>
                <motion.p
                  initial={{opacity: 0, y: 8}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
                  className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3.5"
                >
                  {copy.eyebrow}
                </motion.p>
                <h2 className="font-editorial text-[clamp(2.15rem,4vw,3.25rem)] font-medium leading-[1.08] text-[#253B32]">
                  <MaskedText delay={0.05}>{copy.title}</MaskedText>
                </h2>
                <motion.p
                  initial={{opacity: 0, y: 10}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.5, delay: 0.14, ease: ARCHITECTURAL_EASE}}
                  className="mt-4 text-[15.5px] leading-[1.7] text-[#4F5954] max-w-[46ch]"
                >
                  {copy.description}
                </motion.p>
              </div>
            )}

            {mobileUi && (
              <div
                className={`lg:hidden grid gap-2.5 ${
                  SITE_CONFIG.contact.phone ? 'grid-cols-1 min-[360px]:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#253B32] px-4 py-3 text-[13.5px] font-medium text-[#FFFFFF] text-center active:bg-[#526B57] transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <span className="truncate">{mobileUi.emailDirect}</span>
                </a>
                {SITE_CONFIG.contact.phone && (
                  <a
                    href={phoneHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#EAEDE5] border border-[#91A58E]/60 px-4 py-3 text-[13.5px] font-medium text-[#253B32] text-center active:bg-[#C5D0C0]/60 transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <span className="truncate">{mobileUi.callNow}</span>
                  </a>
                )}
              </div>
            )}

            <div className="space-y-5">
              {!hideHeader && <DraftedRule delay={0.1} className="h-px w-full bg-[#C5D0C0]" />}
              <h3 className="pt-2 font-sans text-[12px] font-semibold tracking-[0.1em] uppercase text-[#526B57]">
                {copy.detailsTitle}
              </h3>

              <ul className="space-y-4 text-[15px]">
                <li className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-[#526B57] mt-1 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[12px] text-[#4F5954]">{copy.emailLabel}</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-[#253B32] font-medium hover:text-[#526B57] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={copiedEmail ? copy.emailCopied : copy.copyEmail}
                        title={copiedEmail ? copy.emailCopied : copy.copyEmail}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#526B57] hover:text-[#253B32] hover:bg-[#EAEDE5] transition-colors cursor-pointer shrink-0"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copiedEmail ? (
                            <motion.span
                              key="check"
                              initial={{opacity: 0, scale: 0.7}}
                              animate={{opacity: 1, scale: 1}}
                              exit={{opacity: 0, scale: 0.7}}
                              transition={{duration: 0.16, ease: ARCHITECTURAL_EASE}}
                            >
                              <Check className="h-3.5 w-3.5 text-[#253B32]" strokeWidth={1.9} />
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{opacity: 0, scale: 0.7}}
                              animate={{opacity: 1, scale: 1}}
                              exit={{opacity: 0, scale: 0.7}}
                              transition={{duration: 0.16, ease: ARCHITECTURAL_EASE}}
                            >
                              <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                      <span className="sr-only" role="status">
                        {copiedEmail ? copy.emailCopied : ''}
                      </span>
                    </div>
                  </div>
                </li>

                {SITE_CONFIG.contact.phone && (
                  <li className="flex items-start gap-3.5">
                    <Phone className="h-4 w-4 text-[#526B57] mt-1 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[12px] text-[#4F5954]">{copy.phoneLabel}</span>
                      <a
                        href={phoneHref}
                        className="text-[#253B32] font-medium hover:text-[#526B57] transition-colors tabular-nums break-words"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                    </div>
                  </li>
                )}

                <li className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#526B57] mt-1 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[12px] text-[#4F5954]">{copy.locationLabel}</span>
                    <span className="text-[#253B32] break-words">
                      {SITE_CONFIG.contact.streetAddress ? `${SITE_CONFIG.contact.streetAddress}, ` : ''}
                      {SITE_CONFIG.contact.city}, {SITE_CONFIG.contact.country[language]}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Globe className="h-4 w-4 text-[#526B57] mt-1 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[12px] text-[#4F5954]">{copy.websiteLabel}</span>
                    <a
                      href={SITE_CONFIG.domain}
                      className="text-[#253B32] font-medium hover:text-[#526B57] transition-colors break-all"
                    >
                      huisvancijfers.nl
                    </a>
                  </div>
                </li>

                {SITE_CONFIG.contact.linkedin && (
                  <li className="flex items-start gap-3.5">
                    <LinkedInIcon className="h-4 w-4 text-[#526B57] mt-1 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[12px] text-[#4F5954]">{copy.linkedinLabel}</span>
                      <a
                        href={SITE_CONFIG.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${copy.linkedinLabel} — Shaghayegh Safari`}
                        className="group inline-flex max-w-full items-center gap-1.5 text-[#253B32] font-medium hover:text-[#526B57] transition-colors"
                      >
                        <span className="break-all">linkedin.com/in/safariv2</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            <p className="text-[14px] leading-[1.68] text-[#4F5954] pt-1">
              {copy.responseNote}
            </p>
          </div>

          {/* Right column: Warm Cream form surface preserving real POST /api/contact */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.56, delay: 0.1, ease: ARCHITECTURAL_EASE}}
            className="lg:col-span-7"
          >
            <div
              id="contact-form"
              className="scroll-mt-24 rounded-sm bg-[#EAEDE5] border border-[#C5D0C0] p-5 sm:p-10"
            >
              <AnimatePresence mode="wait">
                {submitState === 'sent' ? (
                  <motion.div
                    key="contact-sent"
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.3, ease: ARCHITECTURAL_EASE}}
                    role="status"
                    className="py-10 text-center space-y-4"
                  >
                    <svg
                      viewBox="0 0 40 40"
                      className="h-12 w-12 mx-auto text-[#526B57]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <motion.circle
                        cx="20"
                        cy="20"
                        r="18"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        initial={{pathLength: 0, opacity: 0.4}}
                        animate={{pathLength: 1, opacity: 1}}
                        transition={{duration: 0.5, ease: ARCHITECTURAL_EASE}}
                      />
                      <motion.path
                        d="M12.5 20.5L17.5 25.5L28 15"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="square"
                        initial={{pathLength: 0}}
                        animate={{pathLength: 1}}
                        transition={{duration: 0.38, delay: 0.28, ease: ARCHITECTURAL_EASE}}
                      />
                    </svg>
                    <h3 className="font-editorial text-[30px] font-medium text-[#253B32]">
                      {copy.form.feedback.successTitle}
                    </h3>
                    <p className="text-[15px] text-[#4F5954] max-w-md mx-auto">
                      {copy.form.feedback.successBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitState('idle')}
                      className="mt-4 min-h-[44px] px-6 py-2.5 text-[14px] font-medium border border-[#253B32] text-[#253B32] rounded-sm hover:bg-[#253B32] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      {copy.form.feedback.sendAnother}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    ref={formRef}
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.2}}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={submitState === 'submitting'}
                    className="space-y-5 sm:space-y-6"
                  >
                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={(event) => handleFieldChange('website', event.target.value)}
                      />
                    </div>

                    {/* Honest server banners */}
                    <AnimatePresence>
                      {submitState === 'not_configured' && (
                        <motion.div
                          key="banner-not-configured"
                          initial={{opacity: 0, y: -6}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -6}}
                          transition={{duration: 0.22, ease: ARCHITECTURAL_EASE}}
                          role="alert"
                          className="flex items-start gap-3 rounded-sm bg-[#FFFFFF] border border-[#91A58E] p-4 text-[14px] text-[#253B32]"
                        >
                          <Info className="h-5 w-5 text-[#526B57] mt-0.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                          <div className="space-y-1 min-w-0">
                            <p className="font-medium">{copy.form.feedback.notConfiguredTitle}</p>
                            <p className="text-[#4F5954] leading-relaxed">
                              {copy.form.feedback.notConfiguredBody}{' '}
                              <a
                                href={`mailto:${SITE_CONFIG.contact.email}`}
                                className="text-[#253B32] font-medium underline underline-offset-4 break-all"
                              >
                                {SITE_CONFIG.contact.email}
                              </a>
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {(submitState === 'error' || submitState === 'rate_limited') && (
                        <motion.div
                          key="banner-error"
                          initial={{opacity: 0, y: -6}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -6}}
                          transition={{duration: 0.22, ease: ARCHITECTURAL_EASE}}
                          role="alert"
                          className="flex items-start gap-3 rounded-sm bg-[#FFFFFF] border border-[#253B32]/50 p-4 text-[14px] text-[#253B32]"
                        >
                          <AlertCircle className="h-5 w-5 text-[#253B32] mt-0.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                          <div className="space-y-1 min-w-0">
                            <p className="font-medium">{copy.form.feedback.errorTitle}</p>
                            <p className="text-[#4F5954] leading-relaxed">
                              {submitState === 'rate_limited' ? (
                                copy.form.feedback.rateLimitedBody
                              ) : (
                                <>
                                  {copy.form.feedback.errorBody}{' '}
                                  <a
                                    href={`mailto:${SITE_CONFIG.contact.email}`}
                                    className="text-[#253B32] font-medium underline underline-offset-4 break-all"
                                  >
                                    {SITE_CONFIG.contact.email}
                                  </a>
                                  .
                                </>
                              )}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label htmlFor="contact-fullName" className={labelClass}>
                          {copy.form.fullName} <span aria-hidden="true">*</span>
                        </label>
                        <div className="relative overflow-hidden rounded-sm">
                          <input
                            id="contact-fullName"
                            name="fullName"
                            type="text"
                            required
                            autoComplete="name"
                            value={values.fullName}
                            placeholder={copy.form.fullNamePlaceholder}
                            onChange={(event) => handleFieldChange('fullName', event.target.value)}
                            onFocus={() => setFocusedField('fullName')}
                            onBlur={() => handleBlur('fullName')}
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                            className={getInputClass('fullName')}
                          />
                          {renderFocusLine('fullName')}
                        </div>
                        {errors.fullName && (
                          <p id="error-fullName" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#253B32]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className={labelClass}>
                          {copy.form.email} <span aria-hidden="true">*</span>
                        </label>
                        <div className="relative overflow-hidden rounded-sm">
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            inputMode="email"
                            value={values.email}
                            placeholder={copy.form.emailPlaceholder}
                            onChange={(event) => handleFieldChange('email', event.target.value)}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => handleBlur('email')}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'error-email' : undefined}
                            className={getInputClass('email')}
                          />
                          {renderFocusLine('email')}
                        </div>
                        {errors.email && (
                          <p id="error-email" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#253B32]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label htmlFor="contact-phone" className={labelClass}>
                          {copy.form.phone}{' '}
                          <span className="font-normal text-[#4F5954]">({copy.form.phoneOptional})</span>
                        </label>
                        <div className="relative overflow-hidden rounded-sm">
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            value={values.phone}
                            placeholder={copy.form.phonePlaceholder}
                            onChange={(event) => handleFieldChange('phone', event.target.value)}
                            onFocus={() => setFocusedField('phone')}
                            onBlur={() => setFocusedField((prev) => (prev === 'phone' ? null : prev))}
                            className={`${getInputClass()} tabular-nums`}
                          />
                          {renderFocusLine('phone')}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-preferredDate" className={labelClass}>
                          {copy.form.preferredDate}{' '}
                          <span className="font-normal text-[#4F5954]">({copy.form.preferredDateOptional})</span>
                        </label>
                        <div className="relative overflow-hidden rounded-sm">
                          <input
                            id="contact-preferredDate"
                            name="preferredDate"
                            type="date"
                            value={values.preferredDate}
                            onChange={(event) => handleFieldChange('preferredDate', event.target.value)}
                            onFocus={() => setFocusedField('preferredDate')}
                            onBlur={() =>
                              setFocusedField((prev) => (prev === 'preferredDate' ? null : prev))
                            }
                            className={`${getInputClass()} tabular-nums`}
                          />
                          {renderFocusLine('preferredDate')}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className={labelClass}>
                        {copy.form.subject} <span aria-hidden="true">*</span>
                      </label>
                      <div className="relative overflow-hidden rounded-sm">
                        <select
                          id="contact-subject"
                          name="subject"
                          required
                          value={values.subject}
                          onChange={(event) => handleFieldChange('subject', event.target.value)}
                          onFocus={() => setFocusedField('subject')}
                          onBlur={() => handleBlur('subject')}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={errors.subject ? 'error-subject' : undefined}
                          className={`${getInputClass('subject')} appearance-none pr-11 cursor-pointer`}
                        >
                          <option value="">{copy.form.subjectPlaceholder}</option>
                          {copy.form.subjectOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-transform duration-200 ${
                            focusedField === 'subject' ? 'text-[#253B32] rotate-180' : 'text-[#526B57]'
                          }`}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                        {renderFocusLine('subject')}
                      </div>
                      {errors.subject && (
                        <p id="error-subject" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#253B32]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <label htmlFor="contact-message" className="text-[13px] font-medium text-[#253B32]">
                          {copy.form.message} <span aria-hidden="true">*</span>
                        </label>
                        {messageLength > 0 && messageLength < 10 && (
                          <span className="text-[12px] text-[#526B57] tabular-nums">
                            {messageLength}/10 · {copy.form.minCharsHint}
                          </span>
                        )}
                      </div>
                      <div className="relative overflow-hidden rounded-sm">
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          rows={5}
                          value={values.message}
                          placeholder={copy.form.messagePlaceholder}
                          onChange={(event) => handleFieldChange('message', event.target.value)}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => handleBlur('message')}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'error-message' : undefined}
                          className={`${getInputClass('message')} resize-y min-h-[132px] block`}
                        />
                        {renderFocusLine('message')}
                      </div>
                      {errors.message && (
                        <p id="error-message" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#253B32]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Anti-bot random math verification */}
                    <div className="rounded-sm bg-[#FFFFFF]/80 border border-[#C5D0C0] p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <label
                          htmlFor="contact-captchaAnswer"
                          className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#253B32]"
                        >
                          <ShieldCheck
                            className="h-4 w-4 text-[#526B57] shrink-0"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span>
                            {copy.form.captcha.label} <span aria-hidden="true">*</span>
                          </span>
                        </label>

                        {isCaptchaCorrect && (
                          <span className="inline-flex items-center gap-1 rounded-sm bg-[#C5D0C0]/55 px-2 py-0.5 text-[11.5px] font-semibold text-[#253B32]">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                            <span>{copy.form.captcha.verified}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div
                          aria-live="polite"
                          className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#EAEDE5] border border-[#91A58E]/50 px-4 text-[17px] font-semibold tracking-[0.06em] text-[#253B32] tabular-nums select-none"
                        >
                          {captcha.a} + {captcha.b} =
                        </div>

                        <div className="relative w-24 overflow-hidden rounded-sm">
                          <input
                            id="contact-captchaAnswer"
                            name="captchaAnswer"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={3}
                            required
                            autoComplete="off"
                            value={values.captchaAnswer}
                            placeholder={copy.form.captcha.placeholder}
                            onChange={(event) =>
                              handleFieldChange(
                                'captchaAnswer',
                                event.target.value.replace(/\D/g, '').slice(0, 3),
                              )
                            }
                            onFocus={() => setFocusedField('captchaAnswer')}
                            onBlur={() => handleBlur('captchaAnswer')}
                            aria-invalid={Boolean(errors.captchaAnswer)}
                            aria-describedby={
                              errors.captchaAnswer ? 'error-captchaAnswer' : 'hint-captchaAnswer'
                            }
                            className={`w-full min-h-[46px] rounded-sm bg-[#FFFFFF] border px-3 py-2 text-center text-[16px] font-semibold text-[#253B32] tabular-nums placeholder:text-[#91A58E] focus:outline-none transition-colors duration-200 ${
                              errors.captchaAnswer
                                ? 'border-[#253B32]'
                                : isCaptchaCorrect
                                  ? 'border-[#526B57]'
                                  : 'border-[#C5D0C0] focus:border-[#526B57]'
                            }`}
                          />
                          {renderFocusLine('captchaAnswer')}
                        </div>

                        <button
                          type="button"
                          onClick={() => void loadNewChallenge()}
                          disabled={captchaLoading}
                          aria-label={copy.form.captcha.refreshAria}
                          title={copy.form.captcha.refreshAria}
                          className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-sm border border-[#C5D0C0] bg-[#FFFFFF] text-[#526B57] hover:text-[#253B32] hover:bg-[#EAEDE5] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                        >
                          <RotateCcw
                            className={`h-4 w-4 ${captchaLoading ? 'animate-spin' : ''}`}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {errors.captchaAnswer ? (
                        <p
                          id="error-captchaAnswer"
                          role="alert"
                          className="flex items-center gap-1.5 text-[12.5px] text-[#253B32]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                          <span>{errors.captchaAnswer}</span>
                        </p>
                      ) : (
                        <p id="hint-captchaAnswer" className="text-[12.5px] text-[#4F5954]">
                          {copy.form.captcha.hint}
                        </p>
                      )}
                    </div>

                    <p className="text-[13px] leading-relaxed text-[#4F5954]">
                      {copy.form.privacyNotice}{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="text-[#253B32] font-medium underline underline-offset-4 hover:text-[#526B57] transition-colors cursor-pointer"
                      >
                        {language === 'nl' ? 'Privacyverklaring' : 'Privacy Notice'}
                      </button>
                    </p>

                    <div>
                      <motion.button
                        type="submit"
                        disabled={submitState === 'submitting' || !isCaptchaCorrect}
                        whileTap={
                          submitState === 'submitting' || !isCaptchaCorrect
                            ? undefined
                            : {scale: 0.985}
                        }
                        transition={{duration: 0.14, ease: ARCHITECTURAL_EASE}}
                        className="group btn-sheen inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center gap-2.5 px-8 py-3.5 text-[14px] font-medium bg-[#526B57] text-[#FFFFFF] rounded-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer sm:whitespace-nowrap text-center shrink-0 shadow-[0_10px_22px_-14px_rgba(37,59,50,0.45)]"
                      >
                        {submitState === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
                            <span>{copy.form.submitting}</span>
                          </>
                        ) : (
                          <>
                            <Send
                              className="relative z-10 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                            <span className="relative z-10">{copy.form.submit}</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
