import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { createWhatsAppOrderUrl } from '../lib/whatsapp';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    contactNumber: '',
    address: '',
    occasion: '',
    details: '',
  });
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      "Hi Salma's Bake House! I'd love to ask about a custom cake.",
      '',
      `Name: ${form.name.trim()}`,
      `Contact number: ${form.contactNumber.trim()}`,
      `Delivery address: ${form.address.trim()}`,
      form.occasion.trim() ? `Occasion/date: ${form.occasion.trim()}` : '',
      `Cake idea: ${form.details.trim()}`,
    ].filter(Boolean).join('\n');
    const url = createWhatsAppOrderUrl(message);
    setWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Navbar />
      <main className="section min-h-[60vh]">
        <h1 className="section-title">Let&apos;s make something sweet</h1>
        <p className="section-subtitle">Share your celebration, favourite flavours, or custom cake idea with us.</p>
        <div className="order-contact-card mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="order-contact-aside flex flex-col justify-between p-7 text-white sm:p-10">
            <div>
              <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <Sparkles size={22} />
              </span>
              <h2 className="serif text-4xl font-medium sm:text-5xl">Your idea, our oven.</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
                Tell us a little about your celebration and we&apos;ll pick up the conversation on WhatsApp.
              </p>
            </div>
            <p className="mt-10 inline-flex items-center gap-2 text-sm text-white/65">
              <MessageCircle size={17} /> Quick, easy, and personal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10">
            <h2 className="serif text-3xl font-semibold text-brown">Custom cake enquiry</h2>
            <p className="mt-2 text-sm leading-6 text-brown/60">
              We&apos;ll prepare your message to <strong>+880 1838-120302</strong>. You can review it before sending.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="custom-order-name">Your name</label>
                <input
                  id="custom-order-name"
                  autoComplete="name"
                  maxLength={80}
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="What should we call you?"
                  required
                />
              </div>
              <div>
                <label htmlFor="custom-order-contact">Contact number</label>
                <input
                  id="custom-order-contact"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={24}
                  value={form.contactNumber}
                  onChange={(event) => setForm((current) => ({ ...current, contactNumber: event.target.value }))}
                  placeholder="Your phone number"
                  required
                />
              </div>
              <div>
                <label htmlFor="custom-order-address">Delivery address</label>
                <textarea
                  id="custom-order-address"
                  autoComplete="street-address"
                  rows={2}
                  maxLength={300}
                  value={form.address}
                  onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))}
                  placeholder="House, road, area, and city"
                  required
                />
              </div>
              <div>
                <label htmlFor="custom-order-occasion">Occasion or date <span className="font-normal text-brown/45">(optional)</span></label>
                <input
                  id="custom-order-occasion"
                  maxLength={120}
                  value={form.occasion}
                  onChange={(event) => setForm((current) => ({ ...current, occasion: event.target.value }))}
                  placeholder="Birthday, wedding, or a date..."
                />
              </div>
              <div>
                <label htmlFor="custom-order-details">Cake idea</label>
                <textarea
                  id="custom-order-details"
                  rows={4}
                  maxLength={600}
                  value={form.details}
                  onChange={(event) => setForm((current) => ({ ...current, details: event.target.value }))}
                  placeholder="Flavours, size, colours, or any details you have in mind..."
                  required
                />
              </div>
            </div>
            <button type="submit" className="whatsapp-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-white transition">
              <MessageCircle size={18} /> Confirm and continue to WhatsApp <ArrowUpRight size={16} />
            </button>
            {whatsAppUrl && (
              <p role="status" className="whatsapp-note mt-3 rounded-xl px-3 py-2.5 text-xs leading-5">
                Your message is ready. Review it in WhatsApp and press Send to confirm.
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="ml-1 font-bold underline">
                  Open WhatsApp again
                </a>
              </p>
            )}
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}