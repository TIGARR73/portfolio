import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ButtonHTMLAttributes } from 'react';
import { Calendar, Clock, User, Mail, FileText, CheckCircle2, X } from 'lucide-react';
import { Language, ConsultationBooking } from '../types';
import { translations } from '../data';

interface ConsultationSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  preselectedService?: string;
}

const DUMMY_TIME_SLOTS = [
  "09:00 AM - 10:00 AM",
  "11:30 AM - 12:30 PM",
  "02:00 PM - 03:00 PM",
  "04:30 PM - 05:30 PM"
];

const AR_DUMMY_TIME_SLOTS = [
  "09:00 صباحاً - 10:00 صباحاً",
  "11:30 صباحاً - 12:30 مساءً",
  "02:00 مساءً - 03:00 مساءً",
  "04:30 مساءً - 05:30 مساءً"
];

export default function ConsultationScheduler({
  isOpen,
  onClose,
  lang,
  preselectedService = ''
}: ConsultationSchedulerProps) {
  const t = translations[lang];

  const [form, setForm] = useState<ConsultationBooking>({
    name: '',
    email: '',
    serviceType: preselectedService || 'Freelance Component Engineering',
    date: new Date().toISOString().split('T')[0],
    timeSlot: lang === 'en' ? DUMMY_TIME_SLOTS[0] : AR_DUMMY_TIME_SLOTS[0],
    objectiveEn: 'Technical Audit & Front-end Optimization',
    notes: ''
  });

  const [isBooked, setIsBooked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsBooked(true);
    }, 1200);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      serviceType: 'Freelance Component Engineering',
      date: new Date().toISOString().split('T')[0],
      timeSlot: lang === 'en' ? DUMMY_TIME_SLOTS[0] : AR_DUMMY_TIME_SLOTS[0],
      objectiveEn: 'Technical Audit & Front-end Optimization',
      notes: ''
    });
    setIsBooked(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
            id="scheduler-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-surface-container p-6 shadow-2xl md:p-8"
            id="scheduler-modal"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1 rounded-full hover:bg-white/5 transition-colors"
              aria-label={t.close}
              id="close-scheduler-btn"
            >
              <X className="h-5 w-5" />
            </button>

            {!isBooked ? (
              <form onSubmit={handleSubmit} className="space-y-5" id="booking-form">
                <div>
                  <h3 className="text-xl font-bold font-headline-md text-on-surface">
                    {t.bookingFormTitle}
                  </h3>
                  <p className="mt-1 text-xs text-on-surface-variant">
                    {t.bookingFormSub}
                  </p>
                </div>

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                      <User className="h-3 w-3 text-tertiary" /> {t.formFullName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'en' ? "e.g., Sarah J." : "مثال: سارة الجاسم"}
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm text-on-surface border border-white/10 focus:border-tertiary focus:outline-none transition-colors"
                      id="input-name"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                      <Mail className="h-3 w-3 text-tertiary" /> {t.formEmail}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm text-on-surface border border-white/10 focus:border-tertiary focus:outline-none transition-colors"
                      id="input-email"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                    <FileText className="h-3 w-3 text-tertiary" /> {t.formSubject}
                  </label>
                  <select
                    value={form.serviceType}
                    onChange={e => setForm({ ...form, serviceType: e.target.value })}
                    className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm text-on-surface border border-white/10 focus:border-tertiary focus:outline-none transition-colors appearance-none"
                    id="input-service-type"
                  >
                    <option value="Freelance Component Engineering">{t.serviceOption1}</option>
                    <option value="Technical Consultation & Audit">{t.serviceOption2}</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                      <Calendar className="h-3 w-3 text-secondary" /> {t.formDate}
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={form.date}
                      onChange={e => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm text-on-surface border border-white/10 focus:border-secondary focus:outline-none transition-colors"
                      id="input-date"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                      <Clock className="h-3 w-3 text-secondary" /> {t.formTime}
                    </label>
                    <select
                      value={form.timeSlot}
                      onChange={e => setForm({ ...form, timeSlot: e.target.value })}
                      className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm text-on-surface border border-white/10 focus:border-secondary focus:outline-none transition-colors"
                      id="input-time"
                    >
                      {lang === 'en' 
                        ? DUMMY_TIME_SLOTS.map(st => <option key={st} value={st}>{st}</option>)
                        : AR_DUMMY_TIME_SLOTS.map(st => <option key={st} value={st}>{st}</option>)
                      }
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                    <FileText className="h-3 w-3 text-tertiary" /> {t.formNotes}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={lang === 'en' ? "Please outline your technical request here..." : "اكتب هنا نبذة سريعة عن متطلبات المشروع للاستعداد..."}
                    value={form.notes}
                    onChange={e => setForm({ ...form, notes: e.target.value })}
                    className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm text-on-surface border border-white/10 focus:border-tertiary focus:outline-none transition-colors resize-none"
                    id="input-notes"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-tertiary py-3 text-sm font-bold text-on-tertiary hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-50 inline-flex items-center justify-center gap-2"
                  id="submit-booking-btn"
                >
                  {isSubmitting ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-on-tertiary border-t-transparent" />
                  ) : null}
                  {t.formSubmit}
                </button>
              </form>
            ) : (
              /* Success / Ticket View */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center"
                id="booking-success-view"
              >
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle2 className="h-16 w-16 text-secondary animate-bounce" />
                  <h3 className="text-2xl font-bold font-headline-md text-on-surface">
                    {t.toastSuccessTitle}
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    {t.toastSuccessDesc}
                  </p>
                </div>

                {/* Confirmed Ticket Board */}
                <div className="rounded-xl border border-dashed border-white/15 bg-surface-container-lowest p-5 text-left space-y-3 relative">
                  {/* Pseudo Ticket Cutouts */}
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-surface-container border-r border-white/10" />
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-surface-container border-l border-white/10" />

                  <h4 className="border-b border-white/5 pb-2 text-xs font-bold text-secondary uppercase tracking-wider text-center">
                    {t.bookingSummary}
                  </h4>

                  <div className="grid grid-cols-2 gap-2 text-xs text-on-surface-variant">
                    <div>
                      <span className="block opacity-60">{t.formFullName}</span>
                      <strong className="text-on-surface">{form.name}</strong>
                    </div>
                    <div>
                      <span className="block opacity-60">{t.formEmail}</span>
                      <strong className="text-on-surface text-wrap truncate block">{form.email}</strong>
                    </div>
                    <div>
                      <span className="block opacity-60">{t.formDate}</span>
                      <strong className="text-on-surface">{form.date}</strong>
                    </div>
                    <div>
                      <span className="block opacity-60">{t.formTime}</span>
                      <strong className="text-on-surface">{form.timeSlot}</strong>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-2 text-[11px] text-center text-on-surface-variant">
                    <p className="text-tertiary font-semibold">{t.yourConsultant}</p>
                    <p className="mt-0.5 opacity-70">{t.locationDetail}</p>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="px-6 py-2 rounded-lg bg-surface-container-high border border-white/10 hover:bg-surface-container-highest transition-colors text-xs font-semibold text-on-surface"
                  id="reset-booking-btn"
                >
                  {t.close}
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
