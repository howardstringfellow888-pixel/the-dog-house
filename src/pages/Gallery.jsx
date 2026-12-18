import { useState, useMemo, useRef, useEffect } from 'react';
import { Camera, X, Filter, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { GALLERY_IMAGES, breeds } from '../data/breeds.js';

const FALLBACK_IMG = '/images/dogs/placeholder.jpg';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const lightboxError = useRef(false);
  const lightboxIndex = useRef(0);
  const lightboxRef = useRef(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.breed === filter);
  }, [filter]);

  const activeBreedName =
    filter === 'all'
      ? 'All Pups'
      : breeds.find((b) => b.slug === filter)?.name || filter;

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  // Focus management for lightbox
  useEffect(() => {
    if (lightbox) {
      lightboxRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  const openLightbox = (item, index) => {
    lightboxIndex.current = index;
    setLightbox(item);
  };

  const closeLightbox = () => {
    setLightbox(null);
  };

  const goPrev = () => {
    if (filtered.length === 0) return;
    const prevIndex = (lightboxIndex.current - 1 + filtered.length) % filtered.length;
    lightboxIndex.current = prevIndex;
    setLightbox(filtered[prevIndex]);
  };

  const goNext = () => {
    if (filtered.length === 0) return;
    const nextIndex = (lightboxIndex.current + 1) % filtered.length;
    lightboxIndex.current = nextIndex;
    setLightbox(filtered[nextIndex]);
  };

  return (
    <div>
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 py-14">
        <div className="container-x text-center">
          <span className="chip bg-brown-100 text-brown-600">
            <Camera size={15} aria-hidden="true" /> {GALLERY_IMAGES.length} photos
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-brown-900 text-balance sm:text-5xl">
            Dog Gallery
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brown-700">
            A celebration of canine joy. Filter by breed to see your favorite dogs
            living their best lives.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-18 z-30 border-b border-cream-200 bg-cream-50/95 py-4 backdrop-blur-md">
        <div className="container-x">
          {/* Mobile filter toggle */}
          <button
            onClick={() => {
              const newOpen = !document.getElementById('mobile-filters')?.classList.contains('open');
              document.getElementById('mobile-filters')?.classList.toggle('open', newOpen);
            }}
            className="btn-secondary mb-3 lg:mb-0 lg:hidden flex items-center gap-2"
            aria-expanded="false"
            aria-controls="mobile-filters"
          >
            <SlidersHorizontal size={18} />
            <span>Filter</span>
          </button>

          <div
            id="mobile-filters"
            className="lg:flex lg:items-center lg:gap-2 overflow-x-auto no-scrollbar"
          >
            <span className="flex items-center gap-1.5 text-sm font-bold text-brown-600 pr-2 whitespace-nowrap">
              <Filter size={16} aria-hidden="true" /> Filter:
            </span>
            <button
              onClick={() => setFilter('all')}
              className={`chip shrink-0 cursor-pointer transition ${
                filter === 'all'
                  ? 'bg-brown-500 text-cream-50 shadow-soft'
                  : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
              }`}
            >
              All Photos
            </button>
            {breeds.map((b) => {
              const count = GALLERY_IMAGES.filter((img) => img.breed === b.slug).length;
              if (count === 0) return null;
              return (
                <button
                  key={b.slug}
                  onClick={() => setFilter(b.slug)}
                  className={`chip shrink-0 cursor-pointer transition ${
                    filter === b.slug
                      ? 'bg-brown-500 text-cream-50 shadow-soft'
                      : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
                  }`}
                >
                  {b.name} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container-x">
          <p className="mb-6 text-sm font-semibold text-brown-600" aria-live="polite">
            Showing {filtered.length} photos for {activeBreedName}
          </p>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((item, i) => (
              <Reveal key={item.src + i} delay={(i % 8) * 50}>
                <button
                  onClick={() => openLightbox(item, i)}
                  className="card group relative aspect-square w-full overflow-hidden text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-brown-300/60"
                  aria-label={`View ${item.caption}, ${breeds.find((b) => b.slug === item.breed)?.name || item.breed}`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brown-900/70 via-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4 text-cream-50">
                    <p className="font-display font-semibold text-sm">{item.caption}</p>
                    <p className="text-xs text-cream-200 capitalize">
                      {breeds.find((b) => b.slug === item.breed)?.name || item.breed}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          tabIndex={-1}
          ref={lightboxRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown-900/80 p-4 backdrop-blur-md"
          onClick={closeLightbox}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl bg-white shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-brown-900/75 text-cream-50 hover:bg-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-300"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {/* Navigation buttons */}
            {filtered.length > 1 && (
              <>
                <button
                  onClick={goPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 grid h-12 w-12 place-items-center rounded-full bg-brown-900/75 text-cream-50 hover:bg-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-300"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={goNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 grid h-12 w-12 place-items-center rounded-full bg-brown-900/75 text-cream-50 hover:bg-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-300"
                  aria-label="Next image"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <img
              src={lightboxError.current ? FALLBACK_IMG : lightbox.src}
              alt={lightbox.caption}
              className="max-h-[70vh] w-full object-contain bg-brown-950"
              onError={() => { lightboxError.current = true; }}
            />
            <div className="p-6">
              <h3 className="font-display text-xl font-bold text-brown-900">
                {lightbox.caption}
              </h3>
              <p className="mt-1 text-sm text-brown-600">
                Breed:{' '}
                <span className="font-semibold text-brown-800">
                  {breeds.find((b) => b.slug === lightbox.breed)?.name || lightbox.breed}
                </span>
              </p>
              {filtered.length > 1 && (
                <p className="mt-2 text-xs text-brown-500">
                  Image {lightboxIndex.current + 1} of {filtered.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}