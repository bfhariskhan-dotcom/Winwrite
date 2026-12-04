import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SERVICES, WINWRITE_BRAND } from '../data/winwriteData';
import { trackSeoEvent } from '../utils/analytics';

interface ProjectBriefSectionProps {
  preselectedService: string;
}

const INQUIRY_TOPICS = [
  'Copywriting Services',
  'Ad Creation & Scripts',
  'Business Plan Development',
  'Business Proposals',
  'Book Purchase (PKR 300 – PKR 1,500)',
];

export function ProjectBriefSection({ preselectedService }: ProjectBriefSectionProps) {
  const [mode, setMode] = useState<'booking' | 'inquiry'>('booking');
  const [service, setService] = useState(preselectedService || INQUIRY_TOPICS[0]);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingSlot, setBookingSlot] = useState('11:00 AM');
  const [paymentMethod, setPaymentMethod] = useState<'WhatsApp Confirmation' | 'JazzCash / EasyPaisa'>(
    'WhatsApp Confirmation'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setMode('booking');
    }
  }, [preselectedService]);

  const matchedService = SERVICES.find((s) => s.title === service);

  const copyToClipboard = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const buildWhatsAppLink = () => {
    const header = mode === 'booking' ? 'Service Booking' : 'General Inquiry';
    const bookingDetails =
      mode === 'booking'
        ? `\nPreferred Date: ${bookingDate || 'Earliest available'} (${bookingSlot})\nPayment: ${paymentMethod}`
        : '';
    const text = `Hello Winwrite (${header}):\nName: ${name || 'Prospective Client'}\nTopic/Service: ${service}${matchedService ? ` (${matchedService.priceLabel})` : ''}${bookingDetails}\n${notes ? `Details: ${notes}` : ''}`;
    return `${WINWRITE_BRAND.whatsappHref}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoLink = () => {
    const subject = `${mode === 'booking' ? 'Booking' : 'Inquiry'}: ${service} – ${name || 'Winwrite Client'}`;
    const body = `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nType: ${mode}\nService/Topic: ${service}${
      mode === 'booking'
        ? `\nDate: ${bookingDate || 'Flexible'} at ${bookingSlot}\nPayment: ${paymentMethod}`
        : ''
    }\n\nNotes:\n${notes}`;
    return `${WINWRITE_BRAND.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }
    setSubmitted(true);
    trackSeoEvent('inquiry_submitted', {
      mode,
      service,
    });
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 bg-soft-warm border-t border-orange-100/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          {/* Left Column: Direct Contact Hub */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-5"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1.5">
                Booking &amp; Inquiry Desk
              </p>
              <h2
                className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                Book or Inquire Now.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Tell us your business scale and goals via WhatsApp ({WINWRITE_BRAND.phoneDisplay})
                or email ({WINWRITE_BRAND.email})—we keep rates micro-business friendly.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">Phone &amp; WhatsApp</div>
                    <a
                      href={WINWRITE_BRAND.phoneHref}
                      className="font-display font-bold text-base text-slate-950 font-mono-tabular hover:text-orange-600 transition-colors"
                    >
                      {WINWRITE_BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(WINWRITE_BRAND.phoneDisplay, 'phone')}
                  aria-label="Copy mobile number"
                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-colors shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">Email</div>
                    <a
                      href={WINWRITE_BRAND.emailHref}
                      className="font-display font-bold text-sm sm:text-base text-slate-950 hover:text-orange-600 transition-colors truncate block"
                    >
                      {WINWRITE_BRAND.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(WINWRITE_BRAND.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-colors shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Address</div>
                  <div className="font-display font-bold text-sm sm:text-base text-slate-950">
                    {WINWRITE_BRAND.address}
                  </div>
                </div>
              </div>
            </div>

            {/* Colorful Brand Social Media Icons ONLY */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={WINWRITE_BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Winwrite on Facebook"
                className="w-11 h-11 rounded-xl bg-[#1877F2] hover:bg-[#1465d1] text-white flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-sm shadow-blue-500/25"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32z" />
                </svg>
              </a>

              <a
                href={WINWRITE_BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Winwrite on LinkedIn"
                className="w-11 h-11 rounded-xl bg-[#0A66C2] hover:bg-[#0854a0] text-white flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-sm shadow-sky-600/25"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              <a
                href={WINWRITE_BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Winwrite on WhatsApp"
                className="w-11 h-11 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-sm shadow-emerald-500/25"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5l-1.391 5.063 5.188-1.359a9.93 9.93 0 0 0 4.844 1.266c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.313-4.984-4.359-5.141-4.563-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.422-.469.563-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.25.219-.313.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Dual-Mode Booking System & Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden h-full">
              <div className="h-1.5 w-full bg-orange-500" />

              {!submitted ? (
                <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-4" noValidate>
                  {/* Mode Switcher: Book Paid Service vs Send Inquiry */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950">
                      {mode === 'booking' ? 'Service Booking System' : 'Quick Inquiry Form'}
                    </h3>

                    <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
                      <button
                        type="button"
                        onClick={() => setMode('booking')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          mode === 'booking'
                            ? 'bg-orange-600 text-white'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        Book Service
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode('inquiry')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          mode === 'inquiry'
                            ? 'bg-slate-950 text-white'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        Send Inquiry
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Select Service or Topic
                    </label>
                    <select
                      id="service-select"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      {INQUIRY_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    {matchedService && (
                      <div className="mt-1.5 text-xs text-orange-700 font-semibold font-mono-tabular">
                        Package Rate: {matchedService.priceLabel} · {matchedService.turnaround}
                      </div>
                    )}
                  </div>

                  {mode === 'booking' && (
                    <div className="p-4 rounded-xl bg-orange-50/40 border border-orange-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Preferred Date
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-slot"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Time Slot
                        </label>
                        <select
                          id="booking-slot"
                          value={bookingSlot}
                          onChange={(e) => setBookingSlot(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="02:00 PM">02:00 PM</option>
                          <option value="05:00 PM">05:00 PM</option>
                          <option value="08:00 PM">08:00 PM</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="payment-method"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Payment Method
                        </label>
                        <select
                          id="payment-method"
                          value={paymentMethod}
                          onChange={(e) =>
                            setPaymentMethod(
                              e.target.value as 'WhatsApp Confirmation' | 'JazzCash / EasyPaisa'
                            )
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          <option value="WhatsApp Confirmation">WhatsApp Confirmation</option>
                          <option value="JazzCash / EasyPaisa">JazzCash / EasyPaisa</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="client-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Bilal Ahmad"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="client-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0370 0800052"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="client-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="client-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {mode === 'booking'
                        ? 'Business Scale & Project Requirements'
                        : 'Your Business Scale or Inquiry'}
                    </label>
                    <textarea
                      id="client-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your business scale, copywriting/ad goals, or book purchase inquiry..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-lg bg-orange-600 hover:bg-orange-500 transition-colors"
                    >
                      {mode === 'booking' ? (
                        <Calendar className="w-3.5 h-3.5" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                      <span>{mode === 'booking' ? 'Confirm Booking' : 'Submit Inquiry'}</span>
                    </button>

                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="p-6 sm:p-8 flex flex-col justify-center h-full space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-950 mb-1.5">
                      {mode === 'booking' ? 'Booking Ready' : 'Inquiry Ready'} for {name}
                    </h3>
                    <p className="text-sm text-slate-600">
                      Your <span className="font-semibold text-slate-900">{service}</span> request
                      is formatted. Confirm directly via WhatsApp ({WINWRITE_BRAND.phoneDisplay})
                      or Email:
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoLink()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
