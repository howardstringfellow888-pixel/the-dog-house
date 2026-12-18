import { Link } from 'react-router-dom';
import { PawPrint, Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto bg-brown-800 text-cream-100">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-amber text-brown-900">
              <PawPrint size={24} aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-bold text-cream-50">The Dog House</span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed text-cream-200">
            A warm, friendly corner of the internet dedicated to dog lovers — from
            breed guides and daily care tips to a gallery of very good pups.
          </p>
          <p className="mt-6 flex items-center gap-2 text-sm text-cream-300">
            Made with <Heart size={16} className="fill-accent-terracotta text-accent-terracotta" aria-hidden="true" /> for dog lovers everywhere.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-accent-amber">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-cream-200">
            {[
              ['/', 'Home'],
              ['/breeds', 'Dog Breeds'],
              ['/care', 'Dog Care'],
              ['/gallery', 'Gallery'],
              ['/about', 'About'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition hover:text-cream-50 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-accent-amber">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-cream-200">
            <li className="flex items-start gap-2.5">
              <Mail size={16} className="mt-0.5 text-accent-amber" aria-hidden="true" />
              <a href="mailto:hellobythedoghouseofficial@gmail.com" className="hover:text-cream-50 hover:underline">hellobythedoghouseofficial@gmail.com</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="mt-0.5 text-accent-amber" aria-hidden="true" />
              +1 (555) 010-2020
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 text-accent-amber" aria-hidden="true" />
              12 Woofington Lane, Barkville
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brown-700">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-sm text-cream-300 sm:flex-row">
          <p>© {new Date().getFullYear()} The Dog House. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Every dog deserves a home <Heart size={14} className="fill-accent-terracotta text-accent-terracotta" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
