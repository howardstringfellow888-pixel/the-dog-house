import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, Dog, ChevronDown } from 'lucide-react';
import BreedCard from '../components/BreedCard.jsx';
import { breeds, SIZES, TEMPERAMENTS } from '../data/breeds.js';

const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'name', label: 'A → Z' },
  { value: 'size', label: 'Size (small → large)' },
  { value: 'lifespan', label: 'Longest lifespan' },
];

const sizeRank = { Toy: 0, Small: 1, Medium: 2, Large: 3, Giant: 4 };

function lifespanValue(str) {
  const match = str.match(/(\d+)/g);
  return match ? Number(match[0]) : 0;
}

export default function Breeds() {
  const [query, setQuery] = useState('');
  const [size, setSize] = useState('All');
  const [temperament, setTemperament] = useState('All');
  const [sort, setSort] = useState('popular');
  const [mobileOpen, setMobileOpen] = useState(false);

  const results = useMemo(() => {
    let list = breeds.filter((b) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.group.toLowerCase().includes(q) ||
        b.temperament.some((t) => t.toLowerCase().includes(q));
      const matchesSize = size === 'All' || b.size === size;
      const matchesTemp = temperament === 'All' || b.temperament.includes(temperament);
      return matchesQuery && matchesSize && matchesTemp;
    });

    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'size':
          return sizeRank[a.size] - sizeRank[b.size] || a.name.localeCompare(b.name);
        case 'lifespan':
          return lifespanValue(b.lifespan) - lifespanValue(a.lifespan);
        default:
          return a.popularity - b.popularity;
      }
    });
    return list;
  }, [query, size, temperament, sort]);

  const hasFilters = query || size !== 'All' || temperament !== 'All';
  const clearFilters = () => {
    setQuery('');
    setSize('All');
    setTemperament('All');
  };

  return (
    <div>
      {/* Page header */}
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 py-14">
        <div className="container-x text-center">
          <span className="chip bg-brown-100 text-brown-600">
            <Dog size={15} aria-hidden="true" /> {breeds.length} breeds profiled
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-brown-900 text-balance sm:text-5xl">
            Explore Dog Breeds
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brown-700">
            Search and filter through our library of dog breeds. Every profile
            includes size, temperament, lifespan, and care needs so you can find
            your perfect match.
          </p>
        </div>
      </section>

      {/* Toolbar */}
      <section className="sticky top-18 z-30 border-b border-cream-200 bg-cream-50/95 py-4 backdrop-blur-md">
        <div className="container-x">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search breeds</span>
              <Search
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brown-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, group, or temperament…"
                className="input !pl-11"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-brown-400 hover:bg-cream-200 hover:text-brown-700"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </label>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="btn-secondary lg:hidden flex items-center gap-2"
              aria-expanded={mobileOpen}
              aria-controls="mobile-filters"
            >
              <SlidersHorizontal size={18} />
              <span className="hidden sm:inline">Filters</span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${mobileOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-brown-500" aria-hidden="true" />
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="input !w-auto !py-2.5"
                  aria-label="Filter by size"
                >
                  <option value="All">All sizes</option>
                  {SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={temperament}
                onChange={(e) => setTemperament(e.target.value)}
                className="input !w-auto !py-2.5"
                aria-label="Filter by temperament"
              >
                <option value="All">All temperaments</option>
                {TEMPERAMENTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input !w-auto !py-2.5"
                aria-label="Sort breeds"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile filters panel */}
          <div
            id="mobile-filters"
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-brown-600">Size:</span>
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                      size === s
                        ? 'bg-brown-500 text-cream-50'
                        : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
                <button
                  onClick={() => setSize('All')}
                  className="px-2 py-1 rounded-full text-xs font-semibold bg-cream-100 text-brown-500 hover:bg-cream-200"
                >
                  Clear
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-brown-600">Temperament:</span>
                {TEMPERAMENTS.slice(0, 4).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTemperament(t)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                      temperament === t
                        ? 'bg-brown-500 text-cream-50'
                        : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
                <button
                  onClick={() => setTemperament('All')}
                  className="px-2 py-1 rounded-full text-xs font-semibold bg-cream-100 text-brown-500 hover:bg-cream-200"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container-x">
          <p className="mb-6 text-sm font-semibold text-brown-600" aria-live="polite">
            Showing {results.length} of {breeds.length} breeds
          </p>

          {results.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((b, i) => (
                <BreedCard key={b.slug} breed={b} index={i} />
              ))}
            </div>
          ) : (
            <div className="card mx-auto max-w-md p-12 text-center">
              <img
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=300&q=60"
                alt="A puzzled french bulldog"
                className="mx-auto h-32 w-32 rounded-full object-cover"
                loading="lazy"
              />
              <h2 className="mt-5 font-display text-xl font-bold text-brown-900">
                No pups found
              </h2>
              <p className="mt-2 text-sm text-brown-700">
                We couldn't find a breed matching your filters. Try adjusting your
                search or clearing the filters.
              </p>
              {hasFilters && (
                <button onClick={clearFilters} className="btn-secondary mt-6">
                  Clear all filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}