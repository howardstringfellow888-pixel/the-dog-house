import { useState } from 'react';
import { Heart, PawPrint, Mail, Send, CheckCircle2, MapPin, Phone } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

export default function About() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 py-16">
        <div className="container-x text-center">
          <span className="chip bg-brown-100 text-brown-600">
            <PawPrint size={15} aria-hidden="true" /> Our mission & story
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-brown-950 text-balance sm:text-5xl">
            About The Dog House
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brown-700">
            Dedicated to celebrating canine companionship, sharing reliable care
            wisdom, and helping people find their lifelong furry best friends.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=70"
                alt="A golden retriever hugging someone"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              align="left"
              eyebrow="Our purpose"
              title="Built for the love of dogs"
              subtitle="Dogs bring unmatched joy, loyalty, and laughter into our homes. Yet finding clear, reliable guidance on breeds and care can be overwhelming."
            />
            <p className="mt-6 leading-relaxed text-brown-700">
              The Dog House was created to be a warm, welcoming digital haven
              where you can explore detailed breed profiles, learn best practices for
              daily care, and enjoy gorgeous photography of dogs living their best
              lives.
            </p>
            <p className="mt-4 leading-relaxed text-brown-700">
              We believe in positive reinforcement, responsible pet ownership, and
              that every dog deserves a safe, loving home.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-b from-cream-100 to-cream-50 py-20" id="contact">
        <div className="container-x">
          <SectionHeading
            eyebrow="Get in touch"
            title="We’d love to hear from you"
            subtitle="Have a question about a breed, want to share a dog story, or just want to say hello? Drop us a line below."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            <Reveal className="card flex flex-col justify-between p-8 bg-brown-500 text-cream-50">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-amber text-brown-900">
                  <PawPrint size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold">Contact info</h3>
                <p className="mt-2 text-cream-200 text-sm leading-relaxed">
                  Reach out anytime. Our pack is always happy to chat about dogs!
                </p>

                <ul className="mt-8 space-y-4 text-sm text-cream-100">
                  <li className="flex items-center gap-3">
                    <Mail size={18} className="text-accent-amber" aria-hidden="true" />
                    <a href="mailto:hellobythedoghouseofficial@gmail.com" className="hover:text-cream-50 hover:underline">hellobythedoghouseofficial@gmail.com</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone size={18} className="text-accent-amber" aria-hidden="true" />
                    +1 (555) 010-2020
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin size={18} className="text-accent-amber" aria-hidden="true" />
                    12 Woofington Lane, Barkville
                  </li>
                </ul>
              </div>

              <div className="mt-12 pt-6 border-t border-brown-600 flex items-center gap-2 text-xs text-cream-200">
                <Heart size={14} className="fill-accent-terracotta text-accent-terracotta" aria-hidden="true" />
                Response within 24 hours
              </div>
            </Reveal>

            <Reveal delay={150} className="card p-8 lg:col-span-2">
              {submitted ? (
                <div className="py-16 text-center animate-fade-up">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 size={32} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-brown-900">
                    Message received! 🐾
                  </h3>
                  <p className="mt-2 text-brown-700 max-w-md mx-auto">
                    Thank you, {form.name}! We’ve received your message and will get
                    back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', subject: 'General inquiry', message: '' });
                    }}
                    className="btn-secondary mt-8"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block font-display text-sm font-bold text-brown-800 mb-2">
                        Your name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Sarah Jenkins"
                        className="input"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block font-display text-sm font-bold text-brown-800 mb-2">
                        Email address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="e.g., sarah@example.com"
                        className="input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block font-display text-sm font-bold text-brown-800 mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="input"
                    >
                      <option value="General inquiry">General inquiry</option>
                      <option value="Breed question">Breed question</option>
                      <option value="Care advice">Care advice</option>
                      <option value="Share a photo">Share a dog photo</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-display text-sm font-bold text-brown-800 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help you and your pup?"
                      className="input resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Send message <Send size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
