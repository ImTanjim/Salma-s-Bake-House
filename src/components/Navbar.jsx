import { useState } from 'react';
import { CakeSlice, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors hover:text-gold ${isActive ? 'text-gold' : 'text-brown'}`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header sticky top-0 z-30">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-10 lg:px-16" aria-label="Main navigation">
        <Link to="/" className="brand-link flex items-center gap-2.5" onClick={closeMenu}>
          <span className="brand-mark flex h-10 w-10 items-center justify-center rounded-full">
            <CakeSlice size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="serif text-xl font-semibold leading-tight text-brown sm:text-2xl">
            Salma&apos;s <span className="brand-subtitle block font-sans text-[9px] font-semibold uppercase tracking-[0.25em]">Bake House</span>
          </span>
        </Link>
        <button
          type="button"
          className="menu-toggle flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div
          id="primary-navigation"
          className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}
          onClick={closeMenu}
        >
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/cakes" className={linkClass}>Our cakes</NavLink>
          <Link to="/contact" className="nav-cta">Order a custom cake</Link>
        </div>
      </nav>
    </header>
  );
}