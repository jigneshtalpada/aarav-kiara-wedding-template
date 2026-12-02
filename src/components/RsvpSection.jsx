'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Send } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { OrnamentalRule } from './OrnamentMotifs';
import MagneticButton from './MagneticButton';
import { WEDDING_CONFIG } from '@/data/weddingData';
import styles from './RsvpSection.module.css';

const INITIAL_FORM = {
  attending: 'yes',
  name: '',
  phone: '',
  guests: '2',
  meal: 'Royal Vegetarian',
  message: '',
};

const STEP_LABELS = ['Attendance', 'Guest Details', 'Confirmation'];

export default function RsvpSection() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [whatsappHref, setWhatsappHref] = useState('');

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStepTwo = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStepTwo();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const attendanceText =
      form.attending === 'yes'
        ? 'Joyfully Attending'
        : 'Sorry, Cannot Make It';

    const lines = [
      `Namaste! Wedding RSVP for ${WEDDING_CONFIG.couple.groomFirst} & ${WEDDING_CONFIG.couple.brideFirst} (${WEDDING_CONFIG.date.display})`,
      '',
      `Guest Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Attendance: ${attendanceText}`,
    ];

    if (form.attending === 'yes') {
      lines.push(`Number of Guests: ${form.guests}`);
      lines.push(`Meal Preference: ${form.meal}`);
    }
    if (form.message.trim()) {
      lines.push(`Special Requests / Message: ${form.message.trim()}`);
    }

    const encoded = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/${WEDDING_CONFIG.rsvp.whatsappNumber}?text=${encoded}`;

    setWhatsappHref(url);
    setStep(3);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className={`${styles.section} paperTexture`}>
      <div className="containerNarrow">
        <div className={styles.card}>
          <div className={styles.rsvpBanner} data-cursor="view">
            <EditorialImage
              src={WEDDING_CONFIG.rsvp.image}
              alt={WEDDING_CONFIG.rsvp.alt}
              sizes="(max-width: 768px) 92vw, 760px"
              objectPosition="center 26%"
            />
          </div>

          <header className={styles.header}>
            <span className="eyebrow">Kindly Respond</span>
            <h2 className="sectionHeading">We have saved a seat for you.</h2>
            <p className={styles.subtext}>
              Kindly confirm your presence by {WEDDING_CONFIG.rsvp.deadline}.
              Your response prepares a formatted WhatsApp message directly for
              our family hospitality desk.
            </p>
            <OrnamentalRule className={styles.rule} />

            {/* 3-Step Progress Indicator */}
            <div className={styles.stepper} aria-label="RSVP Steps">
              {STEP_LABELS.map((label, idx) => {
                const sNum = idx + 1;
                const isActive = step === sNum;
                const isDone = step > sNum;
                return (
                  <div
                    key={label}
                    className={`${styles.stepItem} ${
                      isActive ? styles.stepActive : ''
                    } ${isDone ? styles.stepDone : ''}`}
                  >
                    <span className={styles.stepCircle}>
                      {isDone ? <Check size={12} strokeWidth={2} /> : `0${sNum}`}
                    </span>
                    <span className={styles.stepLabel}>{label}</span>
                  </div>
                );
              })}
            </div>
          </header>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="rsvp-step-1"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className={styles.stepOne}
              >
                <h3 className={styles.stepQuestion}>
                  Will you join our celebration in Jaipur?
                </h3>

                <div
                  className={styles.attendanceCards}
                  role="radiogroup"
                  aria-label="Will you join our celebration"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.attending === 'yes'}
                    className={`${styles.attendCard} ${
                      form.attending === 'yes' ? styles.attendCardActive : ''
                    }`}
                    onClick={() => handleChange('attending', 'yes')}
                  >
                    <span className={styles.attendTitle}>Yes, with joy</span>
                    <span className={styles.attendDesc}>
                      We wouldn’t miss celebrating Aarav &amp; Kiara
                    </span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.attending === 'no'}
                    className={`${styles.attendCard} ${
                      form.attending === 'no' ? styles.attendCardActive : ''
                    }`}
                    onClick={() => handleChange('attending', 'no')}
                  >
                    <span className={styles.attendTitle}>
                      Sorry, can&apos;t make it
                    </span>
                    <span className={styles.attendDesc}>
                      Sending all our warmest wishes from afar
                    </span>
                  </button>
                </div>

                <div className={styles.navRow}>
                  <MagneticButton>
                    <button
                      type="button"
                      className={styles.submitBtn}
                      onClick={() => setStep(2)}
                    >
                      <span>Continue to Details</span>
                      <ArrowRight size={15} strokeWidth={1.6} />
                    </button>
                  </MagneticButton>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.form
                key="rsvp-step-2"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                className={styles.form}
                noValidate
              >
                <div className={styles.rowTwo}>
                  <div className={styles.field}>
                    <label htmlFor="rsvp-name" className={styles.label}>
                      Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g., Rohan & Ananya Kapoor"
                      className={`${styles.input} ${
                        errors.name ? styles.inputError : ''
                      }`}
                      aria-invalid={Boolean(errors.name)}
                      required
                    />
                    {errors.name && (
                      <span className={styles.errorText}>{errors.name}</span>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="rsvp-phone" className={styles.label}>
                      Phone Number *
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98200 00000"
                      className={`${styles.input} ${
                        errors.phone ? styles.inputError : ''
                      }`}
                      aria-invalid={Boolean(errors.phone)}
                      required
                    />
                    {errors.phone && (
                      <span className={styles.errorText}>{errors.phone}</span>
                    )}
                  </div>
                </div>

                {form.attending === 'yes' && (
                  <div className={styles.rowTwo}>
                    <div className={styles.field}>
                      <label htmlFor="rsvp-guests" className={styles.label}>
                        Number of Guests
                      </label>
                      <select
                        id="rsvp-guests"
                        value={form.guests}
                        onChange={(e) => handleChange('guests', e.target.value)}
                        className={styles.input}
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5 Guests</option>
                        <option value="6">6+ Guests</option>
                      </select>
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="rsvp-meal" className={styles.label}>
                        Meal Preference
                      </label>
                      <select
                        id="rsvp-meal"
                        value={form.meal}
                        onChange={(e) => handleChange('meal', e.target.value)}
                        className={styles.input}
                      >
                        <option value="Royal Vegetarian">Royal Vegetarian</option>
                        <option value="Jain">Jain Cuisine</option>
                        <option value="Non-Vegetarian">Non-Vegetarian</option>
                        <option value="Vegan / Gluten-Free">
                          Vegan / Gluten-Free
                        </option>
                      </select>
                    </div>
                  </div>
                )}

                <div className={styles.field}>
                  <label htmlFor="rsvp-message" className={styles.label}>
                    Special Requests &amp; Blessings
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share arrival timings, dietary notes, or a personal wish for the couple..."
                    className={styles.textarea}
                  />
                </div>

                <div className={styles.stepTwoActions}>
                  <button
                    type="button"
                    className={styles.backBtn}
                    onClick={() => setStep(1)}
                  >
                    <ArrowLeft size={14} strokeWidth={1.6} />
                    <span>Back</span>
                  </button>

                  <MagneticButton>
                    <button type="submit" className={styles.submitBtn}>
                      <Send size={15} strokeWidth={1.6} />
                      <span>Confirm via WhatsApp</span>
                    </button>
                  </MagneticButton>
                </div>
              </motion.form>
            )}

            {step === 3 && (
              <motion.div
                key="rsvp-step-3"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={styles.confirmation}
                role="status"
              >
                <div className={styles.confirmBadge}>
                  <Check size={22} strokeWidth={1.8} />
                </div>
                <h3 className={styles.confirmTitle}>
                  Thank You, {form.name.trim()}
                </h3>
                <p className={styles.confirmCopy}>
                  Your WhatsApp RSVP (
                  {form.attending === 'yes'
                    ? `Attending · ${form.guests} ${
                        Number(form.guests) === 1 ? 'Guest' : 'Guests'
                      } · ${form.meal}`
                    : 'Unable to Attend'}
                  ) has been formatted and opened in WhatsApp. Nothing is stored
                  on a server—sending the WhatsApp message delivers your
                  confirmation directly to the families.
                </p>

                <div className={styles.confirmActions}>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.submitBtn}
                  >
                    <MessageCircle size={16} strokeWidth={1.6} />
                    <span>Open WhatsApp Message</span>
                  </a>
                  <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={() => {
                      setStep(1);
                      setForm(INITIAL_FORM);
                    }}
                  >
                    Start New Response
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
