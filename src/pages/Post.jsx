import { Link, useParams } from 'react-router-dom';
import { getPost, posts } from '../data/posts.js';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function renderBlock(block, i) {
  if (block.type === 'h2') {
    return (
      <h2
        key={i}
        className="font-display uppercase text-2xl md:text-3xl tracking-[0.06em] leading-tight mt-14 mb-5"
      >
        {block.text}
      </h2>
    );
  }
  if (block.type === 'blockquote') {
    return (
      <blockquote
        key={i}
        className="my-10 font-italic text-2xl md:text-3xl leading-snug text-base-content border-t border-b border-base-content/15 py-8"
      >
        {block.text}
      </blockquote>
    );
  }
  if (block.type === 'ul') {
    return (
      <ul key={i} className="my-6 space-y-3 pl-6 list-none">
        {block.items.map((item, j) => (
          <li key={j} className="relative leading-relaxed before:content-['—'] before:absolute before:-left-6 before:opacity-50">
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p key={i} className="my-5 leading-[1.75]">
      {block.text}
    </p>
  );
}

export default function Post() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <section className="py-32">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="eyebrow opacity-60 mb-5">404</p>
          <h1 className="font-display uppercase text-3xl md:text-5xl tracking-[0.04em]">
            Entry not found
          </h1>
          <Link to="/blog" className="rm-link mt-10 inline-flex">
            Back to the journal <span>+</span>
          </Link>
        </div>
      </section>
    );
  }

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article>
      {/* Article hero */}
      <header className="relative min-h-[70vh] flex items-end bg-neutral text-neutral-content grain overflow-hidden border-b border-neutral-content/10">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <svg viewBox="0 0 400 400" className="w-[60vmin] h-[60vmin]" fill="none">
            <circle cx="200" cy="200" r="180" stroke="currentColor" />
            <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="0.5" />
            <line x1="200" y1="200" x2="200" y2="80" stroke="currentColor" />
            <circle cx="200" cy="200" r="4" fill="currentColor" />
          </svg>
        </div>
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 py-20">
          <Link to="/blog" className="rm-link text-neutral-content/80 mb-12 inline-flex">
            <span>←</span> The Journal
          </Link>
          <p className="eyebrow text-neutral-content/60 mt-10 mb-6">{post.category}</p>
          <h1 className="font-display uppercase text-4xl md:text-6xl lg:text-7xl tracking-[0.04em] leading-[0.95] max-w-4xl">
            {post.title}
          </h1>
          <p className="eyebrow text-neutral-content/60 mt-10">{formatDate(post.date)}</p>
        </div>
      </header>

      {/* Body */}
      <div className="bg-base-100 py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-6 text-[17px] text-base-content/85">
          {post.body.map(renderBlock)}
        </div>
      </div>

      {/* Continue reading */}
      {others.length > 0 && (
        <section className="bg-base-200 border-t border-base-content/10 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <p className="eyebrow opacity-60 mb-10">Continue reading</p>
            <div className="grid md:grid-cols-2 border-t border-l border-base-content/10">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group aspect-[16/9] md:aspect-[3/2] relative border-r border-b border-base-content/10 p-10 flex flex-col justify-between bg-base-100 hover:bg-base-300 transition-colors"
                >
                  <p className="eyebrow opacity-60">{p.category}</p>
                  <div>
                    <h3 className="font-display uppercase text-2xl md:text-4xl tracking-[0.04em] leading-[1.05] group-hover:italic group-hover:font-serif group-hover:normal-case group-hover:tracking-normal transition-all duration-300">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-sm opacity-70 leading-relaxed max-w-md">{p.excerpt}</p>
                    <span className="rm-link mt-6 inline-flex">Read <span>+</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
