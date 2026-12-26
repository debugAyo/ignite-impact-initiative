import React, { useState } from 'react';
import { Heart, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';
import { submitRecord } from '../../services/submissions';

type Currency = 'NGN' | 'USD';
type Frequency = 'once' | 'monthly';

const TIERS: Record<Currency, { amount: number; impact: string }[]> = {
  NGN: [
    { amount: 10000, impact: 'Provides educational kits and learning resources for 2 youth.' },
    { amount: 25000, impact: 'Sponsors a full leadership bootcamp seat for an emerging leader.' },
    { amount: 75000, impact: 'Fuels community outreach supplies for 5 local families.' },
    { amount: 250000, impact: 'Co-sponsors a digital media broadcast reaching thousands globally.' },
  ],
  USD: [
    { amount: 25, impact: 'Equips emerging leaders with curriculum and mentorship tools.' },
    { amount: 75, impact: 'Sponsors leadership cohort tuition for a young changemaker.' },
    { amount: 200, impact: 'Provides family relief and educational packs during outreach drives.' },
    { amount: 500, impact: 'Amplifies faith & leadership broadcasts to reach thousands worldwide.' },
  ],
};

export const GivingWidget: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>('NGN');
  const [frequency, setFrequency] = useState<Frequency>('monthly');
  const [selectedAmount, setSelectedAmount] = useState<number>(25000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);
  const { showToast } = useToast();

  const symbol = currency === 'NGN' ? '₦' : '$';
  const activeAmount = customAmount ? Number(customAmount) : selectedAmount;
  const matchedTier =
    TIERS[currency].find((tier) => tier.amount === activeAmount) ||
    TIERS[currency].slice().reverse().find((tier) => activeAmount >= tier.amount) ||
    TIERS[currency][0];

  const switchCurrency = (next: Currency) => {
    setCurrency(next);
    setCustomAmount('');
    setSelectedAmount(TIERS[next][1].amount);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAmount || activeAmount <= 0) {
      showToast('Please select or enter a valid giving amount.', 'error');
      return;
    }
    if (!donorName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) {
      showToast('Please provide your name and a valid email address.', 'error');
      return;
    }
    setBusy(true);
    const { record } = await submitRecord('donation', {
      name: donorName.trim(),
      email: donorEmail.trim(),
      amount: activeAmount,
      currency,
      frequency,
      gateway: 'paystack-ready',
    });
    setBusy(false);
    setConfirmationId(record.id);
    showToast('Thank you! Your pledge has been recorded for payment follow-up.', 'success');
  };

  if (confirmationId) {
    return (
      <div className="rounded-3xl border border-black/10 bg-white p-8 text-center shadow-card-soft sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-extrabold text-ignite-black">
          Thank You for Fueling Impact
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ignite-ink">
          Your {frequency === 'monthly' ? 'monthly' : 'one-time'} pledge of{' '}
          <strong className="text-ignite-black">
            {symbol}
            {activeAmount.toLocaleString()} {currency}
          </strong>{' '}
          has been registered under reference <strong className="text-ignite-red">{confirmationId}</strong>.
          Our philanthropy desk will send secure Paystack/card payment instructions to{' '}
          <strong>{donorEmail}</strong>.
        </p>
        <div className="mt-7">
          <Button
            variant="secondary-light"
            onClick={() => {
              setConfirmationId(null);
              setCustomAmount('');
            }}
          >
            Make Another Pledge
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-black/10 bg-white p-6 shadow-card-soft sm:p-8 lg:p-9"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-5">
        <div className="inline-flex rounded-full bg-ignite-alabaster p-1">
          {(['once', 'monthly'] as Frequency[]).map((freq) => (
            <button
              key={freq}
              type="button"
              onClick={() => setFrequency(freq)}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                frequency === freq
                  ? 'bg-ignite-gradient text-white shadow'
                  : 'text-ignite-ink hover:text-ignite-black'
              }`}
            >
              {freq === 'once' ? 'One-Time' : 'Monthly'}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-full border border-black/10 bg-white p-1">
          {(['NGN', 'USD'] as Currency[]).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => switchCurrency(cur)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                currency === cur
                  ? 'bg-ignite-black text-white'
                  : 'text-ignite-ink hover:text-ignite-black'
              }`}
            >
              {cur}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {TIERS[currency].map((tier) => {
          const isSelected = !customAmount && selectedAmount === tier.amount;
          return (
            <button
              key={tier.amount}
              type="button"
              onClick={() => {
                setCustomAmount('');
                setSelectedAmount(tier.amount);
              }}
              className={`rounded-2xl border px-3 py-3.5 font-display text-base font-extrabold transition ${
                isSelected
                  ? 'border-ignite-red bg-ignite-red/5 text-ignite-red ring-2 ring-ignite-red/20'
                  : 'border-black/10 bg-white text-ignite-black hover:border-ignite-orange'
              }`}
            >
              {symbol}
              {tier.amount.toLocaleString()}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <label htmlFor="custom-amount" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
          Or Enter Custom Amount ({currency})
        </label>
        <input
          id="custom-amount"
          type="number"
          min="1"
          placeholder={`e.g. ${currency === 'NGN' ? '50000' : '150'}`}
          value={customAmount}
          onChange={(e) => setCustomAmount(e.target.value)}
          className="w-full rounded-2xl border border-black/12 bg-ignite-alabaster/60 px-4 py-3 text-sm font-semibold text-ignite-black placeholder:text-ignite-ink/50 focus:border-ignite-red focus:bg-white focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
        />
      </div>

      <div className="mt-4 rounded-2xl border border-ignite-orange/25 bg-ignite-orange/5 p-4 text-sm text-ignite-black">
        <span className="font-bold text-ignite-red">Estimated Impact: </span>
        {matchedTier.impact}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="donor-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
            Full Name
          </label>
          <input
            id="donor-name"
            type="text"
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm text-ignite-black focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
          />
        </div>
        <div>
          <label htmlFor="donor-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ignite-ink">
            Email Address
          </label>
          <input
            id="donor-email"
            type="email"
            required
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-black/12 px-4 py-3 text-sm text-ignite-black focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/20"
          />
        </div>
      </div>

      <Button type="submit" disabled={busy} variant="primary" size="lg" className="mt-6 w-full">
        <Heart className="h-4 w-4" />
        {busy
          ? 'Processing Pledge...'
          : `Pledge ${symbol}${(activeAmount || 0).toLocaleString()} ${frequency === 'monthly' ? '/ Month' : ''}`}
      </Button>

      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-ignite-ink">
        <ShieldCheck className="h-4 w-4 text-ignite-orange" />
        Paystack &amp; card gateway ready · Secure receipt delivered via email
      </p>
    </form>
  );
};
