import { Link } from 'react-router-dom';
import { Home as HomeIcon, PawPrint } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-3xl bg-brown-100 text-brown-500">
        <PawPrint size={40} aria-hidden="true" />
      </span>
      <h1 className="mt-6 font-display text-5xl font-bold text-brown-900">404</h1>
      <p className="mt-3 max-w-md text-lg text-brown-700">
        That page seems to have run off with the ball. Let’s get you back home.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <HomeIcon size={18} aria-hidden="true" /> Back to home
      </Link>
    </section>
  );
}
