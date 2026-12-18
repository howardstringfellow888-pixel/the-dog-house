import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import {
  ChevronLeft,
  Ruler,
  Clock,
  Weight,
  Layers,
  Heart,
  Check,
  ArrowRight,
  PawPrint,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import BreedCard from '../components/BreedCard.jsx';
import Meta from '../components/Meta.jsx';
import { breeds, getBreed } from '../data/breeds.js';
import NotFound from './NotFound.jsx';

const FALLBACK_IMG = '/images/dogs/placeholder.jpg';

export default function BreedDetail() {
  const [imgError, setImgError] = useState(false);
  const { slug } = useParams();
  const breed = getBreed(slug);

  if (!breed) return <NotFound />;

  const related = breeds
    .filter((b) => b.slug !== breed.slug && b.size === breed.size)
    .slice(0, 3);

  const metaSchema = {
    "@context": "https://schema.org",
    "@type": "Animal",
    "name": breed.name,
    "image": breed.photo,
    "description": breed.description,
    "keyword": [breed.name, ...breed.temperament, breed.size, breed.group],
    "breed": breed.name
  };

  return (
    <>
      <Meta
        title={`${breed.name} - Breed Profile | The Dog House`}
        description={`${breed.name}: ${breed.description.slice(0, 120)}... Learn about size, weight, temperament, and care needs for this ${breed.group} breed.`}
        schemaData={metaSchema}
      />
      <div>
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 pb-16 pt-10">
        <div className="container-x">
          <Link
            to="/breeds"
            className="inline-flex items-center gap-1.5 font-display font-semibold text-brown-600 transition hover:gap-3 hover:text-brown-800"
          >
            <ChevronLeft size={18} aria-hidden="true" /> All breeds
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
                <img
                  src={imgError ? FALLBACK_IMG : breed.photo}
                  alt={breed.name}
                  className="aspect-[4/3] w-full object-cover"
                  onError={() => setImgError(true)}
                />
                <span className="chip absolute left-5 top-5 bg-white/90 text-brown-700 shadow-soft backdrop-blur-sm">
                  {breed.group}
                </span>
                <span className="chip absolute bottom-5 left-5 bg-accent-amber text-brown-900 shadow-soft">
                  #{breed.popularity} most popular
                </span>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="chip bg-brown-100 text-brown-600">{breed.size}</span>
              <h1 className="mt-4 font-display text-4xl font-bold text-brown-900 sm:text-5xl">
                {breed.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-brown-700">
                {breed.description}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  { icon: Ruler, label: 'Size', value: breed.size },
                  { icon: Weight, label: 'Weight', value: breed.weight },
                  { icon: Clock, label: 'Lifespan', value: breed.lifespan },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-cream-200 bg-white p-4 shadow-soft">
                    <s.icon size={20} className="text-brown-500" aria-hidden="true" />
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-brown-400">
                      {s.label}
                    </p>
                    <p className="font-display font-bold text-brown-900">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {breed.temperament.map((t) => (
                  <span key={t} className="chip bg-cream-200 text-brown-700">
                    <Heart size={13} className="text-accent-terracotta" aria-hidden="true" /> {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal className="card p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brown-100 text-brown-600">
                <Layers size={24} aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-bold text-brown-900">
                Fun facts
              </h2>
            </div>
            <ul className="mt-6 space-y-4">
              {breed.facts.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check size={20} className="mt-0.5 shrink-0 text-brown-500" aria-hidden="true" />
                  <span className="text-brown-700">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="card p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-amber/25 text-brown-600">
                <PawPrint size={24} aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-bold text-brown-900">
                Care checklist
              </h2>
            </div>
            <p className="mt-4 text-brown-700">
              Keep this {breed.name.split(' ')[0]} happy and healthy with these
              essentials.
            </p>
            <ul className="mt-6 space-y-4">
              {breed.care.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-accent-amber" aria-hidden="true" />
                  <span className="font-medium text-brown-800">{c}</span>
                </li>
              ))}
            </ul>
            <Link to="/care" className="btn-secondary mt-8">
              Read full care guides <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-gradient-to-b from-cream-100 to-cream-50 py-16">
          <div className="container-x">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-brown-900 sm:text-3xl">
                More {breed.size.toLowerCase()} breeds you might like
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((b, i) => (
                <Reveal key={b.slug} delay={i * 90}>
                  <BreedCard breed={b} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      </div>
    </>
  );
}
