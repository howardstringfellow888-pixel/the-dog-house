import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PawPrint } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/breeds', label: 'Dog Breeds' },
  { to: '/care', label: 'Dog Care' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/photo-credits', label: 'Photo Credits' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-cream-50/90 backdrop-blur-md shadow-soft'
          : 'bg-cream-50/60 backdrop-blur-sm'
      }`}
    >
      <nav className="container-x flex h-18 items-center justify-between py-3">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="The Dog House home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brown-500 text-cream-50 shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <PawPrint size={24} aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold text-brown-800">
            The Dog House
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 font-display font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-brown-500 text-cream-50 shadow-soft'
                      : 'text-brown-700 hover:bg-cream-200 hover:text-brown-900'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/breeds" className="btn-accent hidden md:inline-flex !py-2.5 !px-5 text-sm">
          Meet the Dogs
        </Link>

        {/* Mobile toggle */}
        <button
          className="grid h-11 w-11 place-items-center rounded-2xl text-brown-700 transition hover:bg-cream-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`transition-all duration-300 md:hidden ${
          open ? 'max-h-96 opacity-100 translate-y-0' : 'max-h-0 opacity-0 translate-y-4'
        }`}
      >
        <ul className="container-x flex flex-col gap-1 pb-4">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 font-display font-semibold transition-transform duration-300 ${
                    isActive
                      ? 'bg-brown-500 text-cream-50'
                      : 'text-brown-700 hover:bg-cream-200'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
