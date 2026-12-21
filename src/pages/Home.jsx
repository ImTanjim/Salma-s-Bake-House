import { useEffect, useState } from 'react';
import { ArrowRight, Heart, Leaf, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import CakeCard from '../components/CakeCard';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import { cakeApi } from '../lib/api';

export default function Home() {
  const [cakes, setCakes] = useState([]);

  useEffect(() => {
    cakeApi.list()
      .then(({ data }) => setCakes(data.slice(0, 6)))
      .catch(() => setCakes([]));
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section className="promise-strip px-6 py-7 sm:px-10 lg:px-16" aria-label="Our promise">
          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3 sm:gap-4">
            <div className="promise-item">
              <span className="promise-icon"><Sparkles size={19} aria-hidden="true" /></span>
              <span><strong>Always freshly baked</strong><small>Made to order, never mass produced</small></span>
            </div>
            <div className="promise-item">
              <span className="promise-icon"><Leaf size={19} aria-hidden="true" /></span>
              <span><strong>Thoughtful ingredients</strong><small>Simple, lovely, quality ingredients</small></span>
            </div>
            <div className="promise-item">
              <span className="promise-icon"><Heart size={19} aria-hidden="true" /></span>
              <span><strong>Made just for you</strong><small>Personal touches for every occasion</small></span>
            </div>
          </div>
        </section>

        <section id="favorites" className="section favorites-section scroll-mt-24">
          <div className="section-heading mx-auto max-w-7xl">
            <p className="eyebrow mx-auto w-fit">A few little favourites</p>
            <div className="flex flex-col items-center justify-between gap-5 sm:flex-row sm:items-end">
              <div className="text-center sm:text-left">
                <h2 className="section-title mb-3">Made to make you smile.</h2>
                <p className="max-w-xl text-base leading-7 text-brown/65">
                  The cakes that keep finding their way back to the table.
                  Pick one for today, or save the idea for your next celebration.
                </p>
              </div>
              <Link to="/cakes" className="text-link inline-flex shrink-0 items-center gap-2">
                View all cakes <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cakes.map((cake) => <CakeCard key={cake.id} cake={cake} />)}
          </div>
        </section>

        <section className="story-section section">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="story-photo relative">
              <img
                src="/images/bakehouse-hero.jpg"
                alt="A handcrafted cake ready to make someone's day"
                className="h-[22rem] w-full rounded-[2rem] object-cover sm:h-[30rem]"
                loading="lazy"
              />
              <span className="story-badge absolute -bottom-5 right-5 rounded-2xl px-5 py-4 shadow-lg sm:right-8">
                <span className="serif block text-2xl text-brown">Since day one</span>
                <span className="mt-1 block text-xs uppercase tracking-[0.15em] text-brown/55">made with heart</span>
              </span>
            </div>
            <div className="pt-4 text-center lg:pt-0 lg:text-left">
              <p className="eyebrow mx-auto w-fit lg:mx-0">A little about us</p>
              <h2 className="serif mt-4 text-4xl font-medium leading-tight text-brown sm:text-5xl">
                Good things take a little <span className="hero-title-accent italic">butter.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-brown/65 lg:mx-0">
                We believe the best celebrations start with something made by hand.
                Every layer, swirl, and sprinkle gets the time and care it deserves —
                so you can spend more time sharing the moment.
              </p>
              <Link to="/contact" className="gold-btn mt-7 inline-flex items-center gap-2">
                Tell us what you&apos;re celebrating <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="custom-cta mx-6 mb-16 overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:mx-10 sm:px-10 sm:py-16 lg:mx-auto lg:mb-24 lg:max-w-7xl">
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="eyebrow mx-auto w-fit">Your idea, our oven</p>
            <h2 className="serif mt-4 text-4xl font-medium leading-tight text-brown sm:text-5xl">
              Dreaming of something <span className="hero-title-accent italic">special?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg leading-7 text-brown/65">
              Tell us the occasion, the flavour, or even just the feeling.
              We&apos;ll make something lovely together.
            </p>
            <Link to="/contact" className="gold-btn mt-7 inline-flex items-center gap-2">
              Let&apos;s make it happen <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}