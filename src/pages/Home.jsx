import { Link } from 'react-router-dom';
import {
  PawPrint,
  ArrowRight,
  Heart,
  Sparkles,
  Utensils,
  Scissors,
  Dumbbell,
  GraduationCap,
  Camera,
  BookOpen,
  ChevronRight,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import BreedCard from '../components/BreedCard.jsx';
import { breeds, featuredBreeds } from '../data/breeds.js';

const featured = featuredBreeds.map((slug) => breeds.find((b) => b.slug === slug));

const careCards = [
  {
    icon: Utensils,
    title: 'Feeding',
    text: 'Right-sized meals, quality food, and a steady routine keep tails wagging.',
    to: '/care',
  },
  {
    icon: Scissors,
    title: 'Grooming',
    text: 'Brushing, baths, and nail trims keep coats shiny and pups comfortable.',
    to: '/care',
  },
  {
    icon: Dumbbell,
    title: 'Exercise',
    text: 'Play, walks, and sniffari time match every breed’s energy level.',
    to: '/care',
  },
  {
    icon: GraduationCap,
    title: 'Training',
    text: 'Positive, patient sessions build a happy, well-mannered companion.',
    to: '/care',
  },
];

const heroPhotos = [
  'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=70',
  'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=70',
  'https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=700&q=70',
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream-100 to-cream-50">
        <div className="bg-dots absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <span className="chip bg-accent-amber/20 text-brown-700">
              <Sparkles size={15} aria-hidden="true" /> Your friendly guide to all things dog
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-brown-900 text-balance sm:text-5xl lg:text-6xl">
              Welcome to{' '}
              <span className="relative whitespace-nowrap text-brown-500">
                The Dog House
                <svg
                  className="absolute -bottom-2 left-0 w-full text-accent-amber"
                  viewBox="0 0 200 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9C60 2 140 2 198 9"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brown-700">
              Discover amazing dog breeds, learn daily care tips, and fall in love
              with a gallery of wonderful pups. Whether you’re a new dog parent or a
              lifelong enthusiast, there’s a treat for you here.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/breeds" className="btn-primary">
                Explore Breeds <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/gallery" className="btn-secondary">
                <Camera size={18} aria-hidden="true" /> View Gallery
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-brown-600">
              <span className="flex items-center gap-2">
                <Heart size={18} className="fill-accent-terracotta text-accent-terracotta" aria-hidden="true" />
                Loved by families
              </span>
              <span className="flex items-center gap-2">
                <PawPrint size={18} className="text-brown-500" aria-hidden="true" />
                {breeds.length} breeds profiled
              </span>
              <span className="flex items-center gap-2">
                <BookOpen size={18} className="text-brown-500" aria-hidden="true" />
                100% free guides
              </span>
            </div>
          </div>

          {/* Hero collage */}
          <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4 lg:max-w-none">
            <div className="col-span-2 animate-float">
              <div className="overflow-hidden rounded-[2rem] shadow-lift">
                <img
                  src={heroPhotos[0]}
                  alt="A happy golden dog"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-soft animate-fade-up" style={{ animationDelay: '150ms' }}>
              <img src={heroPhotos[1]} alt="A golden retriever puppy" className="aspect-square w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-3xl shadow-soft animate-fade-up" style={{ animationDelay: '250ms' }}>
              <img src={heroPhotos[2]} alt="A german shepherd" className="aspect-square w-full object-cover" />
            </div>
            <div className="absolute -left-4 -top-4 animate-paw-pop grid h-16 w-16 place-items-center rounded-2xl bg-accent-amber text-brown-900 shadow-lift" style={{ animationDelay: '600ms' }}>
              <PawPrint size={30} aria-hidden="true" />
            </div>
            <div className="absolute -right-3 bottom-8 animate-paw-pop rounded-2xl bg-white px-4 py-3 shadow-lift" style={{ animationDelay: '800ms' }}>
              <p className="font-display text-sm font-bold text-brown-800">Woof! 🐾</p>
              <p className="text-xs text-brown-500">Adopt, don’t shop</p>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome message */}
      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=70"
                alt="Two dogs walking together"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 rounded-2xl bg-white/90 px-4 py-3 shadow-soft backdrop-blur-sm">
                <p className="font-display text-sm font-bold text-brown-800">Best friends forever</p>
              </div>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Welcome"
              title="A tail-wagging home for dog lovers"
              subtitle="The Dog House began with a simple idea: make trustworthy, friendly dog information available to everyone. We research each breed, test every care tip, and celebrate every happy pup we meet along the way."
            />
            <Reveal delay={150} className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: PawPrint, title: 'Breed guides', text: 'In-depth profiles of popular and rare breeds.' },
                { icon: Heart, title: 'Care wisdom', text: 'Practical feeding, grooming, and training advice.' },
                { icon: Camera, title: 'Real photos', text: 'Beautiful photography of dogs living their best lives.' },
                { icon: Sparkles, title: 'Always free', text: 'No paywalls — just good information, forever.' },
              ].map((f) => (
                <div key={f.title} className="rounded-2xl border border-cream-200 bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <f.icon size={22} className="text-brown-500" aria-hidden="true" />
                  <h3 className="mt-2 font-display font-bold text-brown-900">{f.title}</h3>
                  <p className="mt-1 text-sm text-brown-700">{f.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured breeds */}
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Featured breeds"
            title="Meet some of our favorites"
            subtitle="From loyal guardians to playful clowns — these are the breeds our visitors love most."
          />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((b, i) => (
              <Reveal key={b.slug} delay={i * 90}>
                <BreedCard breed={b} index={i} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/breeds" className="btn-secondary">
              See all breeds <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Care highlights */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Daily care"
            title="How to keep your pup thriving"
            subtitle="Great dog care comes down to four simple pillars. We’ve built a full guide for each."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {careCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <Link
                  to={c.to}
                  className="card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lift focus:outline-none focus-visible:ring-4 focus-visible:ring-brown-300/60"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brown-100 text-brown-600 transition-all duration-300 group-hover:bg-brown-500 group-hover:text-cream-50 group-hover:-rotate-6">
                    <c.icon size={26} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-brown-900">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brown-700">{c.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brown-500 transition-all group-hover:gap-3 group-hover:text-brown-600">
                    Learn more <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="pb-20">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-brown-500 px-6 py-16 text-center shadow-lift sm:px-12">
            <div className="bg-dots absolute inset-0 opacity-20" aria-hidden="true" />
            <div className="relative">
              <PawPrint size={40} className="mx-auto text-accent-amber" aria-hidden="true" />
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold text-cream-50 text-balance sm:text-4xl">
                Ready to find your new best friend?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-cream-100">
                Start with our breed guides, learn what each dog needs, and visit
                your local shelter to meet wonderful pups waiting for a home.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/breeds" className="btn-accent">
                  Browse breeds <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  to="/care"
                  className="btn border border-cream-50/40 px-6 py-3 text-cream-50 hover:bg-cream-50/10"
                >
                  Read care guides
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
