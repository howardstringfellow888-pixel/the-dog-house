import { useState } from 'react';
import {
  Utensils,
  Scissors,
  Dumbbell,
  GraduationCap,
  Check,
  AlertTriangle,
  Lightbulb,
  Heart,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

const sections = [
  {
    id: 'feeding',
    icon: Utensils,
    label: 'Feeding',
    title: 'Feeding advice',
    intro:
      'Good nutrition is the foundation of a long, happy life. Feed your dog a balanced, age-appropriate diet and keep portions right for their size and activity level.',
    image:
      'https://images.unsplash.com/photo-1589924691995-28dc13e4b1d5?auto=format&fit=crop&w=900&q=70',
    imageAlt: 'A dog bowl with healthy food',
    tips: [
      'Choose a complete and balanced food labeled by life stage (puppy, adult, senior).',
      'Measure meals — portion size depends on breed size and activity level.',
      'Split daily food into two or three meals rather than one large serving.',
      'Keep fresh, clean water available at all times.',
      'Avoid feeding table scraps; many human foods are toxic to dogs.',
      'Make diet changes gradually over 7–10 days to avoid tummy upsets.',
    ],
    note: {
      kind: 'warning',
      text: 'Never feed chocolate, grapes, raisins, onions, garlic, or xylitol — these are toxic to dogs.',
    },
  },
  {
    id: 'grooming',
    icon: Scissors,
    label: 'Grooming',
    title: 'Grooming information',
    intro:
      'Regular grooming keeps coats healthy, skin comfortable, and lets you spot small problems early. How much grooming your dog needs depends largely on their coat type.',
    image:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=70',
    imageAlt: 'A dog being brushed',
    tips: [
      'Brush long or double coats 3–4 times a week; short coats once a week.',
      'Bathe every 4–8 weeks using dog-specific shampoo, never human shampoo.',
      'Trim nails every 3–4 weeks; you should hear them click lightly on floors.',
      'Clean ears monthly and check for redness or odor.',
      'Brush teeth several times a week with dog toothpaste.',
      'Check for ticks and fleas after outdoor adventures.',
    ],
    note: {
      kind: 'tip',
      text: 'Start grooming early and make it a positive experience with treats — it becomes quality bonding time.',
    },
  },
  {
    id: 'exercise',
    icon: Dumbbell,
    label: 'Exercise',
    title: 'Exercise recommendations',
    intro:
      'Exercise keeps dogs physically fit, mentally stimulated, and behaviorally balanced. Match activity to your dog’s breed, age, and energy level.',
    image:
      'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=900&q=70',
    imageAlt: 'A dog running happily',
    tips: [
      'Aim for at least 30–60 minutes of activity daily for most adult dogs.',
      'High-energy breeds (herders, retrievers) need more — often 90 minutes+.',
      'Break exercise into walks, fetch, sniffing games, and free play.',
      'Puppies: short, frequent play plus rest — 5 minutes per month of age rule.',
      'Adjust intensity to weather; avoid midday heat and ice-cold days.',
      'Mental games (puzzles, training) tire a dog as much as running does.',
    ],
    note: {
      kind: 'tip',
      text: 'A tired dog is a happy dog. Regular exercise prevents boredom and many common behavior problems.',
    },
  },
  {
    id: 'training',
    icon: GraduationCap,
    label: 'Training',
    title: 'Basic training tips',
    intro:
      'Positive-reinforcement training builds trust, confidence, and a strong bond. Consistency and patience beat punishment every time.',
    image:
      'https://images.unsplash.com/photo-1525253087136-7fca5f7b6bb5?auto=format&fit=crop&w=900&q=70',
    imageAlt: 'A dog during training',
    tips: [
      'Use treats, praise, and play — reward the behavior you want, immediately.',
      'Keep sessions short (5–10 minutes) and end on a success.',
      'Start with basics: sit, stay, come, down, and loose-leash walking.',
      'Socialize your puppy early with people, dogs, and new environments.',
      'Be consistent — use the same cues and rules from everyone in the home.',
      'Never punish or use harsh corrections; they damage trust and learning.',
    ],
    note: {
      kind: 'warning',
      text: 'If your dog shows fear or aggression, consult a certified professional trainer or behaviorist.',
    },
  },
];

export default function Care() {
  const [active, setActive] = useState('feeding');
  const current = sections.find((s) => s.id === active);

  return (
    <div>
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 py-14">
        <div className="container-x text-center">
          <span className="chip bg-brown-100 text-brown-600">
            <Heart size={15} aria-hidden="true" /> Daily care library
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-brown-900 text-balance sm:text-5xl">
            Dog Care Made Simple
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brown-700">
            Feeding, grooming, exercise, and training — the four pillars of great
            dog care. Choose a topic below to dive in.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <nav className="sticky top-18 z-30 border-b border-cream-200 bg-cream-50/95 backdrop-blur-md" aria-label="Care topics">
        <div className="container-x flex gap-2 overflow-x-auto py-3 no-scrollbar">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              aria-pressed={active === s.id}
              className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 font-display font-semibold transition-all duration-200 ${
                active === s.id
                  ? 'bg-brown-500 text-cream-50 shadow-soft'
                  : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
              }`}
            >
              <s.icon size={18} aria-hidden="true" /> {s.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <section className="py-14">
        <div className="container-x" key={current.id}>
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2.5 shadow-soft backdrop-blur-sm">
                  <current.icon size={20} className="text-brown-500" aria-hidden="true" />
                  <span className="font-display font-bold text-brown-800">{current.label}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="font-display text-3xl font-bold text-brown-900 sm:text-4xl">
                {current.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brown-700">{current.intro}</p>

              <ul className="mt-7 space-y-3.5">
                {current.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brown-100 text-brown-600">
                      <Check size={14} aria-hidden="true" />
                    </span>
                    <span className="text-brown-800">{tip}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-8 flex items-start gap-3 rounded-2xl p-5 ${
                  current.note.kind === 'warning'
                    ? 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                    : 'bg-sage/15 text-brown-800 ring-1 ring-sage/30'
                }`}
              >
                {current.note.kind === 'warning' ? (
                  <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                ) : (
                  <Lightbulb size={20} className="mt-0.5 shrink-0 text-brown-500" aria-hidden="true" />
                )}
                <p className="text-sm leading-relaxed">{current.note.text}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
