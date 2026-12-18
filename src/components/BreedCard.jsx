import { Link } from 'react-router-dom';
import { Ruler, Clock, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const sizeColor = {
  Toy: 'bg-pink-100 text-pink-700',
  Small: 'bg-sky-100 text-sky-700',
  Medium: 'bg-emerald-100 text-emerald-700',
  Large: 'bg-amber-100 text-amber-700',
  Giant: 'bg-violet-100 text-violet-700',
};

const FALLBACK_IMG = 'https://placedog.net/show/id/fallback';

export default function BreedCard({ breed, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  return (
    <Link
      to={`/breeds/${breed.slug}`}
      className="card group flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-lift focus:outline-none focus-visible:ring-4 focus-visible:ring-brown-300/60"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={imgError ? FALLBACK_IMG : breed.photo}
          alt={breed.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={() => setImgError(true)}
        />
        <span
          className={`chip absolute left-4 top-4 shadow-sm ${sizeColor[breed.size] || 'bg-cream-100 text-brown-700'}`}
        >
          {breed.size}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-brown-700 shadow-sm backdrop-blur-sm">
          #{breed.popularity} Popular
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold text-brown-900 transition-colors group-hover:text-brown-600">
          {breed.name}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-brown-700">
          {breed.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-brown-600">
          <span className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-2.5 py-1">
            <Ruler size={13} aria-hidden="true" /> {breed.weight}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-2.5 py-1">
            <Clock size={13} aria-hidden="true" /> {breed.lifespan}
          </span>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-brown-500 transition-all group-hover:gap-3 group-hover:text-brown-600">
          Meet {breed.name.split(' ')[0]} <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
