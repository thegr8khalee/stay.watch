import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center bg-base-100">
      <div className="max-w-xl mx-auto px-6 text-center">
        <p className="eyebrow opacity-60 mb-6">404</p>
        <h1 className="font-display uppercase text-4xl md:text-6xl tracking-[0.04em] leading-[1]">
          Out of<br /><span className="font-italic lowercase tracking-normal">sync.</span>
        </h1>
        <p className="mt-8 opacity-70 leading-relaxed">
          The page you were looking for isn&rsquo;t here. It may have been moved,
          or it may never have existed.
        </p>
        <Link to="/" className="rm-link mt-10 inline-flex">
          Return home <span>+</span>
        </Link>
      </div>
    </section>
  );
}
