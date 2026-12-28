import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { APP_CONFIG } from '../lib/config';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
  company_website: string; // honeypot
}

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>;

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    message: '',
    company_website: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get('topic');
    if (topic) {
      setValues((prev) =>
        prev.message
          ? prev
          : {
              ...prev,
              message: `Hi FasstPay team, I would like to learn more about ${topic}.`,
            }
      );
    }
  }, []);

  const validate = (data: FormValues): Errors => {
    const next: Errors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const cleanPhone = data.phone.replace(/[\s\-+()]/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    // Silent honeypot protection for bots
    if (values.company_website.trim() !== '') {
      setStatus('success');
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const normalizedPhone = values.phone
      .replace(/[\s\-+()]/g, '')
      .replace(/^91(?=\d{10}$)/, '');

    const payload = {
      name: values.name.trim(),
      email: values.email.trim() || 'Not provided',
      phone: normalizedPhone,
      message: values.message.trim(),
    };

    setStatus('loading');
    try {
      await fetch(APP_CONFIG.GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      setStatus('success');
      setValues({
        name: '',
        email: '',
        phone: '',
        message: '',
        company_website: '',
      });
      setErrors({});
    } catch {
      setStatus('error');
      setErrorMessage(
        'We could not submit your message right now. Please try again or reach us directly by phone or email.'
      );
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-[#172B4D] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2';

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-soft sm:p-8 space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#172B4D]">Send us a message</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Share your question about EMI Locker, product categories, or support. We will respond using your contact details.
        </p>
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#CCFBF1] bg-[#F0FDFA] p-4 text-sm text-[#115E59]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
          <div>
            <p className="font-semibold">Message submitted successfully.</p>
            <p className="mt-0.5 text-[#0F766E]">
              Thank you for contacting FasstPay. Our team will get back to you soon.
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{errorMessage}</p>
        </div>
      )}

      {/* Honeypot field — visually hidden from real users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company_website}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#172B4D]">
          Full Name <span className="text-red-600">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Your full name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'error-name' : undefined}
          className={`${inputBase} ${
            errors.name
              ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
              : 'border-[#E2E8F0] focus:border-[#2563EB] focus:ring-[#2563EB]/15'
          }`}
        />
        {errors.name && (
          <p id="error-name" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#172B4D]">
            Email Address <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${inputBase} ${
              errors.email
                ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                : 'border-[#E2E8F0] focus:border-[#2563EB] focus:ring-[#2563EB]/15'
            }`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-[#172B4D]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="10-digit mobile number"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className={`${inputBase} ${
              errors.phone
                ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                : 'border-[#E2E8F0] focus:border-[#2563EB] focus:ring-[#2563EB]/15'
            }`}
          />
          {errors.phone && (
            <p id="error-phone" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-[#172B4D]">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell us how we can help you..."
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`${inputBase} resize-y ${
            errors.message
              ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
              : 'border-[#E2E8F0] focus:border-[#2563EB] focus:ring-[#2563EB]/15'
          }`}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#64748B]">
          Submitting this form sends an inquiry — it is not a financing application or approval.
        </p>
        <button
          id="contact-submit-btn"
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.55)] transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
