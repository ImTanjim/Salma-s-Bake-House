import { Link } from 'react-router-dom';
import { ArrowUpRight, CakeSlice } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer px-6 pb-7 pt-12 text-white sm:px-10 sm:pt-16 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 sm:items-end lg:grid-cols-[1fr_auto_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="footer-mark flex h-10 w-10 items-center justify-center rounded-full">
              <CakeSlice size={19} aria-hidden="true" />
            </span>
            <span className="serif text-xl font-semibold">Salma&apos;s Bake House</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">
            Thoughtful little bakes for the days you want to make unforgettable.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75">
          <Link className="transition hover:text-white" to="/cakes">Our cakes</Link>
          <Link className="transition hover:text-white" to="/contact">Custom orders</Link>
          <a className="transition hover:text-white" href="#top">Back to top <ArrowUpRight className="ml-1 inline" size={14} /></a>
        </div>
        <p className="text-sm text-white/65 sm:col-span-2 lg:col-span-1 lg:text-right">
          Made with care, one cake at a time.
        </p>
      </div>
      <p className="mx-auto max-w-7xl pt-6 text-xs text-white/45">
        &copy; {new Date().getFullYear()} Salma&apos;s Bake House. All sweetness reserved.
      </p>
    </footer>
  );
}