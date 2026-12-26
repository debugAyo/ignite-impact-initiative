import React from 'react';
import { Mail, Phone, MessageCircle, Copy, Clock, MapPin } from 'lucide-react';
import { SITE } from '../config/site';
import { PageHero } from '../components/layout/PageHero';
import { InquiryForm } from '../components/sections/InquiryForm';
import { useToast } from '../components/ui/Toast';

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.contact.email);
      showToast('Email address copied to clipboard!', 'success');
    } catch {
      showToast(SITE.contact.email, 'info');
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact & Partnerships"
        title="Let’s Ignite Impact Together"
        description="Connect directly with the Ignite Impact Initiative team for speaking invitations, leadership cohorts, media collaborations, volunteering, or philanthropic partnerships."
      />

      <section className="bg-ignite-alabaster py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            {/* Email Card */}
            <div className="rounded-3xl border border-black/10 bg-white p-7 shadow-card-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ignite-red/10 text-ignite-red">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-extrabold text-ignite-black">
                Email Us
              </h2>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="mt-1.5 block break-all text-sm font-semibold text-ignite-red hover:underline"
              >
                {SITE.contact.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-1.5 text-xs font-bold text-ignite-black transition hover:border-ignite-orange hover:text-ignite-orange"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Email Address
              </button>
            </div>

            {/* Phone Card */}
            <div className="rounded-3xl border border-black/10 bg-white p-7 shadow-card-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ignite-orange/15 text-ignite-orange">
                <Phone className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-extrabold text-ignite-black">
                Phone &amp; WhatsApp
              </h2>
              <a
                href={SITE.contact.phoneHref}
                className="mt-1.5 block text-lg font-extrabold tracking-tight text-ignite-black hover:text-ignite-red"
              >
                {SITE.contact.phoneDisplay}
              </a>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={SITE.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-ignite-black px-4 py-2 text-xs font-bold text-white transition hover:bg-ignite-red"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Now
                </a>
                <a
                  href={SITE.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ignite-gradient px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="rounded-3xl bg-ignite-black p-7 text-white">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ignite-orange" />
                  <div>
                    <p className="font-bold text-white">Presence</p>
                    <p className="text-ignite-muted">{SITE.contact.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ignite-red" />
                  <div>
                    <p className="font-bold text-white">Office Hours</p>
                    <p className="text-ignite-muted">{SITE.contact.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
};
