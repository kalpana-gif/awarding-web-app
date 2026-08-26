"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "./icons";
import { SendMessageButton } from "./send-message-button";

type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  consent: boolean;
};

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
  consent: false,
};

const topics = ["General enquiry", "Guest experience", "Partnerships or media", "Accessibility support", "Other"];

const controlClassName = "mt-2 w-full rounded-xl border border-[var(--team-card-border)] bg-[var(--contact-form-input-surface)] px-3.5 text-sm text-[var(--contact-form-input-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,.08)] outline-none transition placeholder:text-[var(--contact-form-placeholder)] focus:border-[#8a6bd1] focus:ring-4 focus:ring-[#8a6bd1]/15 focus-visible:outline-none";

export function ContactForm() {
  const shouldReduceMotion = useReducedMotion();
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionTimerRef = useRef<number | null>(null);
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const topicId = useId();
  const messageId = useId();
  const consentId = useId();

  const updateValue = <Key extends keyof ContactFormValues>(key: Key, value: ContactFormValues[Key]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  useEffect(() => () => {
    if (submissionTimerRef.current !== null) window.clearTimeout(submissionTimerRef.current);
  }, []);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    submissionTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      submissionTimerRef.current = null;
    }, 1150);
  };

  const startAnotherEnquiry = () => {
    if (submissionTimerRef.current !== null) window.clearTimeout(submissionTimerRef.current);
    submissionTimerRef.current = null;
    setValues(initialValues);
    setIsSubmitting(false);
    setIsSubmitted(false);
  };

  return (
    <motion.section
      aria-labelledby="contact-form-title"
      className="contact-form-shell team-directory-shell relative -mt-3 overflow-hidden p-2 sm:-mt-4 sm:p-3"
      initial={shouldReduceMotion ? false : { opacity: 0.86, y: 16, scale: 0.985 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 175, damping: 22, mass: 0.78 }}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[-18%] left-0 z-10 w-[30%] -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-md"
        initial={shouldReduceMotion ? false : { opacity: 0, x: "-180%" }}
        animate={shouldReduceMotion ? undefined : { opacity: [0, 0.58, 0], x: "430%" }}
        transition={{ duration: shouldReduceMotion ? 0 : 1.05, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="grid gap-2 sm:gap-3 lg:grid-cols-[minmax(18rem,.72fr)_minmax(0,1.28fr)]">
        <motion.aside
          className="contact-form-intro rounded-[1.35rem] p-7 text-white sm:p-10 lg:p-12"
          initial={shouldReduceMotion ? false : { opacity: 0.88 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-white/65">Send a message</p>
          <h2 id="contact-form-title" className="mt-4 max-w-md text-[clamp(2rem,3.4vw,3.45rem)] font-semibold leading-[.9] tracking-[-.055em]">Start the conversation.</h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/78">Share a little context and we will make sure your enquiry reaches the right part of the awards team.</p>
          <ul className="mt-10 grid gap-2.5 border-t border-white/20 pt-5 text-sm">
            <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[.045] px-3.5 py-3 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f3c623] text-[10px] font-bold text-[#310046]" aria-hidden="true">1</span>
              <span className="leading-5">Choose the topic that best matches your question.</span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[.045] px-3.5 py-3 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f3c623] text-[10px] font-bold text-[#310046]" aria-hidden="true">2</span>
              <span className="leading-5">Include any details that would help us understand what you need.</span>
            </li>
          </ul>
        </motion.aside>

        <motion.div
          className="contact-form-panel rounded-[1.35rem] p-5 sm:p-7 lg:p-8"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 56 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 105, damping: 22, mass: 0.86, delay: 0.12 }}
        >
          {isSubmitted ? (
            <div className="flex min-h-[28rem] max-w-xl flex-col justify-center" role="status" aria-live="polite">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e7ddfa] text-xl font-semibold text-[#5d48a7]">✓</span>
              <p className="mt-6 text-[10px] font-bold uppercase tracking-[.2em] text-[#765ab3]">Preview confirmation</p>
              <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.8rem)] font-semibold leading-[.92] tracking-[-.05em] text-[var(--team-card-ink)]">Thank you, {values.name.split(" ")[0] || "there"}.</h3>
              <p className="mt-4 max-w-lg text-sm leading-6 text-[var(--team-card-muted)]">Your message has been captured in this preview. The live contact service will send it to the relevant team when connected.</p>
              <button type="button" onClick={startAnotherEnquiry} className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--team-card-border)] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.13em] text-[var(--team-card-ink)] transition hover:border-[#8a6bd1] hover:text-[#6550b1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6550b1]">Send another enquiry <ArrowUpRight className="h-4 w-4" /></button>
            </div>
          ) : (
            <form onSubmit={submitForm} className="grid gap-5" noValidate={false}>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#765ab3]">Contact form</p>
                <p className="mt-2 text-sm leading-6 text-[var(--team-card-muted)]">Fields marked with an asterisk are required.</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label htmlFor={nameId} className="text-sm font-semibold text-[var(--team-card-ink)]">Full name <span className="text-[#8a6bd1]">*</span><input id={nameId} required autoComplete="name" value={values.name} onChange={(event) => updateValue("name", event.target.value)} className={`${controlClassName} h-11`} placeholder="Your full name" /></label>
                <label htmlFor={emailId} className="text-sm font-semibold text-[var(--team-card-ink)]">Email address <span className="text-[#8a6bd1]">*</span><input id={emailId} required type="email" autoComplete="email" value={values.email} onChange={(event) => updateValue("email", event.target.value)} className={`${controlClassName} h-11`} placeholder="you@example.com" /></label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label htmlFor={phoneId} className="text-sm font-semibold text-[var(--team-card-ink)]">Phone number <span className="text-xs font-normal text-[var(--team-card-muted)]">(optional)</span><input id={phoneId} type="tel" autoComplete="tel" value={values.phone} onChange={(event) => updateValue("phone", event.target.value)} className={`${controlClassName} h-11`} placeholder="Your preferred number" /></label>
                <label htmlFor={topicId} className="text-sm font-semibold text-[var(--team-card-ink)]">How can we help? <span className="text-[#8a6bd1]">*</span><select id={topicId} required value={values.topic} onChange={(event) => updateValue("topic", event.target.value)} className={`${controlClassName} h-11`}><option value="" disabled>Select a topic</option>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
              </div>

              <label htmlFor={messageId} className="text-sm font-semibold text-[var(--team-card-ink)]">Your message <span className="text-[#8a6bd1]">*</span><textarea id={messageId} required rows={5} value={values.message} onChange={(event) => updateValue("message", event.target.value)} className={`${controlClassName} min-h-32 resize-y py-3`} placeholder="Tell us how we can help." /></label>

              <label htmlFor={consentId} className="flex items-start gap-3 text-xs leading-5 text-[var(--team-card-muted)]"><input id={consentId} required type="checkbox" checked={values.consent} onChange={(event) => updateValue("consent", event.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#6852b6]" />I understand this is a design preview and this form does not send or store my information.</label>

              <div className="flex flex-col gap-4 border-t border-[var(--team-card-border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-xs leading-5 text-[var(--team-card-muted)]">A secure delivery service can be connected here when the programme is ready to accept enquiries.</p>
                <SendMessageButton type="submit" sent={isSubmitting} disabled={isSubmitting} />
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
