import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';
import { submitRecord } from '../../services/submissions';

export const InquiryForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      showToast('Please complete your name, valid email, and a short message.', 'error');
      return;
    }
    setSubmitting(true);
    const { record } = await submitRecord('contact', {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    });
    setSubmitting(false);
    setSubmittedRef(record.id);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    showToast('Your message has been sent! We will respond shortly.', 'success');
  };

  if (submittedRef) {
    return (
      <div className="rounded-3xl border border-black/10 bg-white p-8 text-center shadow-card-soft sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-extrabold text-ignite-black">
          Message Received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ignite-ink">
          Thank you for reaching out to Ignite Impact Initiative. Reference{' '}
          <strong className="text-ignite-red">{submittedRef}</strong> has been logged, and our team
          will follow up within 24–48 business hours.
        </p>
        <div className="mt-7">
          <Button variant="secondary-light" onClick={() => setSubmittedRef(null)}>
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-black/10 bg-white p-6 shadow-card-soft sm:p-8 lg:p-10"
    >
      <h3 className="font-display text-2xl font-extrabold tracking-tight text-ignite-black">
        Send Us a Message
      </h3>
      <p className="mt-1.5 text-sm text-ignite-ink">
        Reach out for leadership cohorts, event invitations, media collaborations, or partnerships.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm text-ignite-black focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm text-ignite-black focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0813 000 0000"
            className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm text-ignite-black focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
          />
        </div>

        <div>
          <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
            Inquiry Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm text-ignite-black focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
          >
            <option>General Inquiry</option>
            <option>Leadership Programmes</option>
            <option>Faith Events &amp; Speaking</option>
            <option>Media &amp; Press</option>
            <option>Philanthropy &amp; Sponsorship</option>
            <option>Volunteer &amp; City Chapters</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can collaborate or support your journey..."
          className="w-full resize-y rounded-2xl border border-black/12 px-4 py-3 text-sm text-ignite-black focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
        />
      </div>

      <Button type="submit" disabled={submitting} variant="primary" size="lg" className="mt-6 w-full sm:w-auto">
        <Send className="h-4 w-4" />
        {submitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
};
