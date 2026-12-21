import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="top" className="hero-section relative overflow-hidden px-6 pb-16 pt-12 sm:px-10 lg:px-16 lg:pb-24 lg:pt-16">
      <div className="hero-glow pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div className="relative z-10 py-4 text-center lg:py-12 lg:text-left">
          <div className="eyebrow mx-auto mb-6 flex w-fit items-center gap-2 lg:mx-0">
            <Sparkles size={15} aria-hidden="true" />
            Baked fresh, made with love
          </div>
          <h1 className="serif mx-auto max-w-2xl text-5xl font-medium leading-[1.04] tracking-tight text-brown sm:text-6xl lg:mx-0 lg:text-7xl xl:text-[5.25rem]">
            A little joy,
            <span className="hero-title-accent block italic">in every slice.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-brown/70 sm:text-lg sm:leading-8 lg:mx-0">
            Thoughtfully made cakes for the moments that deserve something
            wonderful. Find your new favourite, or let us dream one up for you.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Link to="/cakes" className="gold-btn inline-flex items-center gap-2">
              Explore our cakes <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="ghost-btn inline-flex items-center gap-2">
              Create a custom cake
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3 lg:justify-start">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="avatar-dot bg-[#e7b5a2]">S</span>
              <span className="avatar-dot bg-[#d49a83]">R</span>
              <span className="avatar-dot bg-[#b57864]">A</span>
            </div>
            <p className="text-sm text-brown/65">
              <span className="font-semibold text-brown">Made with care</span>
              <span className="mx-2 text-gold">✦</span>
              Loved by our community
            </p>
          </div>
        </div>

        <div className="hero-photo-wrap relative mx-auto w-full max-w-2xl lg:ml-auto">
          <div className="hero-photo-frame relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
            <img
              src="/images/bakehouse-hero.jpg"
              alt="A beautifully decorated chocolate celebration cake"
              className="h-[24rem] w-full object-cover sm:h-[32rem] lg:h-[39rem]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown/30 via-transparent to-transparent" />
            <span className="photo-caption absolute bottom-5 right-5 text-right sm:bottom-7 sm:right-7">
              A little sweetness goes a long way
            </span>
          </div>
          <div className="hero-note absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:-left-8 sm:bottom-10 sm:px-5 sm:py-4">
            <span className="note-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
              <span aria-hidden="true">♡</span>
            </span>
            <span>
              <span className="block text-sm font-semibold text-brown">Made to celebrate</span>
              <span className="mt-0.5 block text-xs text-brown/60">Little moments, big memories</span>
            </span>
          </div>
          <div className="hero-stamp absolute -right-2 top-7 flex h-20 w-20 flex-col items-center justify-center rounded-full text-center sm:-right-5 sm:top-12 sm:h-24 sm:w-24">
            <span className="serif text-xl leading-none">100%</span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em]">made with love</span>
          </div>
        </div>
      </div>

      <a href="#favorites" className="hero-scroll mx-auto mt-14 hidden w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brown/50 transition hover:text-brown md:flex">
        A taste of what we do <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
