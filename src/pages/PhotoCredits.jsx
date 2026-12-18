import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

export default function PhotoCredits() {
  const images = [
    {
      name: 'hero-1.jpg – Golden Retriever',
      license: 'Public Domain (PD-self)',
      photographer: 'Janneke Vreugdenhil (original), Anka Friedrich (derivative)',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Golden_Retriever_Dukedestiny01_drvd.jpg',
      section: 'Home (hero image)'
    },
    {
      name: 'hero-2.jpg – Boxer',
      license: 'CC BY-SA 3.0 & GFDL 1.2+',
      photographer: 'Mood210',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Male_fawn_Boxer_undocked.jpg',
      section: 'Home (hero image)'
    },
    {
      name: 'hero-3.jpg – White Dog Walking',
      license: 'CC0 1.0 Universal',
      photographer: 'Clem Onojeghuo (Unsplash)',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:White_dog_walk_in_richmond_(Unsplash).jpg',
      section: 'Home (hero image)'
    },
    {
      name: 'about-hero.jpg – Smiling Dog at Pype Hayes Park',
      license: 'CC0 1.0 Universal',
      photographer: 'Benocalla2',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Smiling_dog_at_Pype_Hayes_park.jpg',
      section: 'About'
    },
    {
      name: 'welcome.jpg – Happy Dog at Anjuna Beach',
      license: 'CC0 1.0 Universal',
      photographer: 'Samantha Scholl (Unsplash)',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Happy_dog_at_Anjuna_Beach_(Unsplash).jpg',
      section: 'Home'
    },
    {
      name: 'exercise.jpg – Puppy Running',
      license: 'CC0 1.0 Universal',
      photographer: 'Leo Rivas-Micoud (Unsplash)',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Cute_puppy_running_(Unsplash).jpg',
      section: 'Dog Care'
    },
    {
      name: 'grooming.jpg – Vet Cleaning Dog Teeth',
      license: 'CC0 1.0 Universal',
      photographer: 'Julie Gentry',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Vet-cleaning-dog-teeth.jpg',
      section: 'Dog Care'
    },
    {
      name: 'training.jpg – Great Dane Puppy',
      license: 'CC0 1.0 Universal',
      photographer: 'Karen Arnold',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Great-dane-puppy-dog.jpg',
      section: 'Dog Care'
    },
    {
      name: 'food-bowl.jpg – Slow Feeder Bowl',
      license: 'CC0 1.0 Universal',
      photographer: 'ELTORO.VET',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Blue_Slow_Feeder_Dog_Bowl_with_Raised_Studs_and_Ridges.jpg',
      section: 'Dog Care'
    },
    {
      name: 'australian-shepherd.jpg',
      license: 'CC BY-SA 3.0',
      photographer: 'Martin Voss',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Australian_Shepherd_Blue_Merle.jpg',
      section: 'Breeds'
    },
    {
      name: 'beagle.jpg',
      license: 'Public Domain',
      photographer: 'Tufflaw',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Beagle_resting.jpg',
      section: 'Breeds'
    },
    {
      name: 'border-collie.jpg',
      license: 'CC BY-SA 3.0',
      photographer: 'User:Sannse',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Border_Collie_600.jpg',
      section: 'Breeds'
    },
    {
      name: 'boxer.jpg',
      license: 'CC BY-SA 3.0 & GFDL 1.2+',
      photographer: 'Mood210',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Male_fawn_Boxer_undocked.jpg',
      section: 'Breeds'
    },
    {
      name: 'bulldog.jpg',
      license: 'GFDL 1.2+',
      photographer: 'Av3553',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Whitebulldog.jpg',
      section: 'Breeds'
    },
    {
      name: 'dachshund.jpg',
      license: 'CC BY-SA 3.0',
      photographer: 'Томасина (Thomasina)',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Dachshund_smooth.JPG',
      section: 'Breeds'
    },
    {
      name: 'french-bulldog.jpg',
      license: 'CC BY-SA 4.0 & GFDL 1.2+',
      photographer: 'Ildar Sagdejev (Specious)',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:2008-07-28_Dog_at_Frolick_Field.jpg',
      section: 'Breeds'
    },
    {
      name: 'german-shepherd.jpg',
      license: 'CC0 1.0 Universal',
      photographer: 'Waughm',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:German-shepherd-4040871920._%282%29.jpg',
      section: 'Breeds'
    },
    {
      name: 'golden-retriever.jpg',
      license: 'Public Domain (PD-self)',
      photographer: 'Janneke Vreugdenhil, derivative by Anka Friedrich',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Golden_Retriever_Dukedestiny01_drvd.jpg',
      section: 'Breeds'
    },
    {
      name: 'labrador-retriever.jpg',
      license: 'CC BY 3.0',
      photographer: 'Webdude1',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Labrador-retriever.jpg',
      section: 'Breeds'
    },
    {
      name: 'pembroke-welsh-corgi.jpg',
      license: 'CC BY-SA 3.0',
      photographer: 'Marsiyanka',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Pembroke_Welsh_Corgi_dog.jpg',
      section: 'Breeds'
    },
    {
      name: 'poodle.jpg',
      license: 'CC BY 2.0',
      photographer: 'Tim Wilson',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Full_attention_(8067543690).jpg',
      section: 'Breeds'
    },
    {
      name: 'rottweiler.jpg',
      license: 'CC BY-SA 3.0 & GFDL 1.2+',
      photographer: 'Dr. Manfred Herrmann (ADRK e.V.)',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Rottweiler_standing_facing_left.jpg',
      section: 'Breeds'
    },
    {
      name: 'shih-tzu.jpg',
      license: 'Public Domain (PD-self)',
      photographer: 'Canino21',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Shihtzu_%28cropped%29.jpg',
      section: 'Breeds'
    },
    {
      name: 'siberian-husky.jpg',
      license: 'CC BY-SA 3.0 & GFDL',
      photographer: 'User:xJaM',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Husky_L.jpg',
      section: 'Breeds'
    },
    {
      name: 'yorkshire-terrier.jpg',
      license: 'CC BY-SA 2.0',
      photographer: 'Dagur Brynjólfsson',
      source: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Yorkshire_Terrier_at_show.jpg',
      section: 'Breeds'
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-cream-100 to-cream-50 py-16">
        <div className="container-x text-center">
          <h1 className="font-display text-4xl font-bold text-brown-950 sm:text-5xl">
            Photo Credits
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-brown-700">
            All images on The Dog House are sourced from Wikimedia Commons
            with appropriate Creative Commons licensing.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <TableOfContents images={images} />
          </Reveal>
          <div className="mt-12 grid gap-8">
            {images.map((img, idx) => (
              <Reveal key={idx} delay={(idx % 6) * 100}>
                <div className="rounded-xl border border-brown-200 bg-cream-50 p-6 shadow-soft">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <h3 className="font-display text-lg font-bold text-brown-900">
                        {img.name}
                      </h3>
                      <p className="mt-1 text-sm text-brown-600">
                        <span className="font-semibold">Used in:</span> {img.section}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 text-sm text-brown-600">
                      <p>
                        <span className="font-semibold">License:</span> {img.license}
                      </p>
                      <p>
                        <span className="font-semibold">Photographer:</span> {img.photographer}
                      </p>
                      <p>
                        <span className="font-semibold">Source:</span>{' '}
                        <a
                          href={img.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brown-700 underline hover:text-brown-900"
                        >
                          Wikimedia Commons
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-cream-50 to-cream-100 py-20">
        <div className="container-x">
          <Reveal>
            <div className="rounded-xl border border-brown-200 bg-white p-8 shadow-soft">
              <h2 className="font-display text-2xl font-bold text-brown-900 mb-4">
                License Summary
              </h2>
              <ul className="space-y-3 text-brown-700">
                <li>
                  <strong>CC0 1.0 Universal</strong> - Creative Commons Zero Public
                  Domain Dedication. No restrictions on use.
                </li>
                <li>
                  <strong>CC BY 2.0/3.0/4.0</strong> - Creative Commons Attribution.
                  Credit required when using the image.
                </li>
                <li>
                  <strong>CC BY-SA 3.0</strong> - Creative Commons Attribution-ShareAlike.
                  Credit required; derivative works must use the same license.
                </li>
                <li>
                  <strong>GFDL</strong> - GNU Free Documentation License. Credit required;
                  derivative works must use the same license.
                </li>
                <li>
                  <strong>Public Domain (PD-self)</strong> - Released into public domain
                  by copyright holder. No restrictions.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function TableOfContents({ images }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border border-brown-200 bg-white p-6 shadow-soft">
      <h2 className="font-display text-xl font-bold text-brown-900 mb-4">
        All Images ({images.length})
      </h2>
      <p className="text-sm text-brown-600 mb-4">
        Images are organized by license type and section.
      </p>
      <details open={open} className="space-y-2">
        <summary className="cursor-pointer font-semibold text-brown-700 hover:text-brown-900">
          Click to expand full list
        </summary>
        <div className="grid gap-2 mt-2">
          {[...new Set(images.map(i => i.section))].map((section) => (
            <div key={section}>
              <p className="font-medium text-brown-800">{section}</p>
              <ul className="ml-4 mt-1 space-y-1 text-sm">
                {images.filter(i => i.section === section).map((img) => (
                  <li key={img.name} className="text-brown-600">
                    {img.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}