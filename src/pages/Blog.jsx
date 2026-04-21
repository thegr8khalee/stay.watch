import { Link } from 'react-router-dom';
import { posts } from '../data/posts.js';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function Blog() {
  const [lead, ...rest] = posts;

  return (
    <>
      <section className="pt-20 pb-16 md:pt-28 md:pb-20 border-b border-base-content/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <p className="eyebrow opacity-60 mb-6">The Journal</p>
          <h1 className="font-display uppercase text-4xl md:text-7xl tracking-[0.04em] leading-[0.95]">
            From the<br />
            <span className="font-italic lowercase tracking-normal">workshop.</span>
          </h1>
          <p className="mt-8 opacity-70 max-w-xl mx-auto leading-relaxed">
            Notes on horology, intelligence, and the quiet work of building things that outlast us.
          </p>
        </div>
      </section>

      {/* Lead entry */}
      {lead && (
        <section className="bg-base-200 border-b border-base-content/10">
          <Link
            to={`/blog/${lead.slug}`}
            className="group grid md:grid-cols-2 items-center min-h-[60vh]"
          >
            <div className="bg-neutral text-neutral-content aspect-[4/3] md:aspect-auto md:h-full flex items-center justify-center relative grain overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700">
                <svg viewBox="0 0 400 400" className="w-2/3 h-2/3" fill="none">
                  <circle cx="200" cy="200" r="150" stroke="rgba(241,237,230,0.4)" />
                  <circle cx="200" cy="200" r="105" stroke="rgba(241,237,230,0.2)" />
                  <line x1="200" y1="200" x2="200" y2="110" stroke="rgba(241,237,230,0.8)" />
                  <line x1="200" y1="200" x2="265" y2="220" stroke="rgba(241,237,230,0.6)" />
                  <circle cx="200" cy="200" r="3" fill="rgba(241,237,230,0.8)" />
                </svg>
              </div>
              <p className="eyebrow absolute top-6 left-6 text-neutral-content/60">Featured</p>
            </div>
            <div className="p-10 md:p-16">
              <p className="eyebrow opacity-60 mb-5">{lead.category}</p>
              <h2 className="font-display uppercase text-3xl md:text-5xl tracking-[0.04em] leading-[1.05]">
                {lead.title}
              </h2>
              <p className="mt-6 opacity-75 leading-relaxed max-w-md">{lead.excerpt}</p>
              <div className="mt-10 flex items-center gap-6">
                <span className="rm-link">Read the entry <span>+</span></span>
                <span className="eyebrow opacity-50">{formatDate(lead.date)}</span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Rest of entries as a grid */}
      <section className="py-20 md:py-28 bg-base-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="eyebrow opacity-60 mb-10">All entries</p>
          <ul className="border-t border-base-content/10">
            {rest.concat(lead ? [] : []).map((p) => (
              <li key={p.slug} className="border-b border-base-content/10">
                <Link
                  to={`/blog/${p.slug}`}
                  className="group grid md:grid-cols-[140px_1fr_auto] items-baseline gap-8 py-10 hover:bg-base-200 -mx-4 px-4 md:-mx-8 md:px-8 transition-colors"
                >
                  <time className="eyebrow opacity-50">{formatDate(p.date)}</time>
                  <div>
                    <p className="eyebrow opacity-60 mb-3">{p.category}</p>
                    <h2 className="font-display uppercase text-2xl md:text-4xl tracking-[0.04em] leading-[1.05] group-hover:italic group-hover:font-serif group-hover:normal-case group-hover:tracking-normal transition-all duration-300">
                      {p.title}
                    </h2>
                    <p className="mt-3 text-sm md:text-base opacity-70 leading-relaxed max-w-2xl">
                      {p.excerpt}
                    </p>
                  </div>
                  <span className="eyebrow opacity-60 group-hover:opacity-100 hidden md:inline-block self-center">
                    Read +
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
