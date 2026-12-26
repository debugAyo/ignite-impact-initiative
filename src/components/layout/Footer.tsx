import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowRight, MessageCircle } from 'lucide-react';
import { SITE } from '../../config/site';
import { BrandLogo } from '../ui/BrandLogo';
import { useToast } from '../ui/Toast';
import { submitRecord } from '../../services/submissions';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubmitting(true);
    await submitRecord('newsletter', { email: trimmed });
    setEmail('');
    setSubmitting(false);
    showToast('Welcome to the Ignite community! You are subscribed for updates.', 'success');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ignite-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-ignite-radial opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ignite-muted">
              {SITE.mission}
            </p>
            <form onSubmit={handleSubscribe} className="mt-7 max-w-md">
              <label htmlFor="footer-newsletter" className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-ignite-orange">
                Stay Ignited
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-ignite-muted focus:border-ignite-orange focus:outline-none focus:ring-2 focus:ring-ignite-orange/30"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ignite-gradient px-6 py-3 text-sm font-semibold text-white transition hover:bg-ignite-gradient-hover disabled:opacity-60"
                >
                  {submitting ? 'Joining...' : 'Subscribe'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                Explore
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ignite-muted">
                <li><Link to="/" className="transition hover:text-ignite-orange">Home</Link></li>
                <li><Link to="/about" className="transition hover:text-ignite-orange">About & Vision</Link></li>
                <li><Link to="/programs" className="transition hover:text-ignite-orange">Leadership</Link></li>
                <li><Link to="/events" className="transition hover:text-ignite-orange">Faith Events</Link></li>
                <li><Link to="/media" className="transition hover:text-ignite-orange">Media Center</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                Get Involved
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ignite-muted">
                <li><Link to="/philanthropy" className="transition hover:text-ignite-orange">Philanthropy</Link></li>
                <li><Link to="/philanthropy" className="transition hover:text-ignite-orange">Give Monthly</Link></li>
                <li><Link to="/programs" className="transition hover:text-ignite-orange">Apply for Fellowship</Link></li>
                <li><Link to="/events" className="transition hover:text-ignite-orange">Attend Summit</Link></li>
                <li><Link to="/contact" className="transition hover:text-ignite-orange">Partner With Us</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                Direct Contact
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-ignite-muted">
                <li>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="flex items-start gap-2.5 transition hover:text-white"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ignite-orange" />
                    <span className="break-all">{SITE.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.contact.phoneHref}
                    className="flex items-center gap-2.5 transition hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-ignite-red" />
                    <span>{SITE.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 transition hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-ignite-orange" />
                    <span>WhatsApp Chat</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ignite-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {SITE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="transition hover:text-ignite-orange"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
