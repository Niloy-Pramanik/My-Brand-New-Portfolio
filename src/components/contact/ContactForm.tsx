'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, LoaderCircle } from 'lucide-react';
import { FORMSPREE_ENDPOINT, PROFILE } from '@/lib/data';

const TOPICS = ['Job or internship', 'Project', 'Research', 'Just saying hi'];
const EMPTY = { name: '', email: '', topic: '', message: '' };

const swap = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
};

export function ContactForm() {
  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const { topic, ...fields } = formData;
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(topic ? { ...fields, topic } : fields),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div aria-live="polite" className="h-full">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div key="sent" {...swap} className="h-full min-h-80 flex flex-col justify-center items-start">
            <span className="w-16 h-16 rounded-full bg-[#d4ef6d] text-[#0f0f1c] flex items-center justify-center"><Check size={32} strokeWidth={2.5} aria-hidden="true" /></span>
            <p className="font-display font-extrabold text-3xl md:text-4xl leading-none tracking-tight mt-6">Message sent.</p>
            <p className="text-sawad-muted-strong leading-relaxed mt-3 max-w-sm">Thanks, {formData.name.trim().split(' ')[0]}. I will reply to {formData.email}.</p>
            <button
              type="button"
              onClick={() => { setFormData(EMPTY); setStatus('idle'); }}
              className="mt-8 px-6 py-3 rounded-full border border-white/20 font-medium hover:bg-white hover:text-[#1a1a2e] transition-colors cursor-pointer"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" {...swap} onSubmit={handleSubmit} aria-label="Send a message" className="flex flex-col gap-4 md:gap-5">
            <fieldset className="mb-2 md:mb-3">
              <legend className="font-display font-extrabold text-2xl md:text-3xl leading-tight tracking-tight mb-4">What is it about?</legend>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((topic) => (
                  <label key={topic} className="topic-chip">
                    <input type="radio" name="topic" value={topic} checked={formData.topic === topic} onChange={handleChange} className="sr-only" />
                    {topic}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              <div className="field">
                <input id="contact-name" type="text" name="name" autoComplete="name" placeholder=" " value={formData.name} onChange={handleChange} required className="field__input" />
                <label htmlFor="contact-name" className="field__label">Your name</label>
                <p className="field__error">Please add your name.</p>
              </div>
              <div className="field">
                <input id="contact-email" type="email" name="email" autoComplete="email" inputMode="email" placeholder=" " value={formData.email} onChange={handleChange} required className="field__input" />
                <label htmlFor="contact-email" className="field__label">Your email</label>
                <p className="field__error">Please enter a valid email, like name@example.com.</p>
              </div>
            </div>

            <div className="field">
              <textarea id="contact-message" name="message" placeholder=" " rows={5} value={formData.message} onChange={handleChange} required className="field__input field__input--area" />
              <label htmlFor="contact-message" className="field__label">Your message</label>
              <p className="field__error">Please write a short message.</p>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group mt-1 self-start max-sm:w-full inline-flex items-center justify-between gap-6 pl-7 pr-2 py-2 rounded-full bg-[#d4ef6d] text-[#0f0f1c] font-bold cursor-pointer hover:bg-white transition-colors duration-300 disabled:opacity-60 disabled:cursor-wait"
            >
              {status === 'sending' ? 'Sending' : 'Send message'}
              <span aria-hidden="true" className="w-12 h-12 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center">
                {status === 'sending' ? <LoaderCircle size={20} className="animate-spin" /> : <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />}
              </span>
            </button>

            {status === 'error' && (
              <p className="text-[#ffa59c]">
                The message did not go through. Please try again, or email me at <a href={`mailto:${PROFILE.email}`} className="underline underline-offset-4">{PROFILE.email}</a>.
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
