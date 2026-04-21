import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts.js';

const IMG = (seed, w = 1200, h = 1600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}?grayscale&blur=1`;

const collections = [
  {
    tier: 'Entry Luxury',
    name: 'STAY Signature',
    price: 'From $500',
    blurb:
      'Swiss automatic movement. Sapphire crystal. NFC payments. AI health monitoring. Blockchain certified. The everyday watch, done properly.',
    image: IMG('stay-signature-full', 1920, 1200),
  },
  {
    tier: 'Mid Luxury',
    name: 'STAY Prestige',
    price: 'From $2,000',
    blurb:
      'Swiss chronograph. Full AI health suite. Biometric wrist lock. Temperature-reactive dial. For those who want more than just accurate time.',
    image: IMG('stay-prestige-full', 1920, 1200),
  },
  {
    tier: 'High Luxury',
    name: 'STAY Maison',
    price: 'From $10,000',
    blurb:
      'Vaucher Manufacture Fleurier movement. Graphene case. Satellite connectivity. Personal AI concierge. For the collector who understands.',
    image: IMG('stay-maison-full', 1920, 1200),
  },
  {
    tier: 'Ultra Luxury',
    name: 'STAY Aurum',
    price: 'From $50,000',
    blurb:
      'Bespoke tourbillon. Platinum or gold. Precious stones. Neural interface ready. Not sold — acquired. Built once, for one person.',
    image: IMG('stay-aurum-full', 1920, 1200),
  },
];

const tickerItems = [
  'Swiss Made',
  'Precision Engineered',
  'Sellita Movements',
  'Vaucher Manufacture Fleurier',
  'Integrated AI',
  'Blockchain Authenticated',
  'Built to Last',
];

const stats = [
  ['4', '+', 'Collections'],
  ['100', '%', 'Swiss Made'],
  ['12', '', 'Technologies'],
  ['∞', '', 'Built to Last'],
];

/* Decorative "watch" SVG as stand-in for hero photography */
function WatchSilhouette({ tone = 'light' }) {
  const stroke = tone === 'light' ? 'rgba(241,237,230,0.35)' : 'rgba(10,10,10,0.35)';
  const accent = tone === 'light' ? 'rgba(241,237,230,0.7)' : 'rgba(10,10,10,0.7)';
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
      <circle cx="200" cy="200" r="150" stroke={stroke} strokeWidth="1" />
      <circle cx="200" cy="200" r="130" stroke={stroke} strokeWidth="0.5" />
      <circle cx="200" cy="200" r="105" stroke={stroke} strokeWidth="0.5" />
      <rect x="185" y="35" width="30" height="25" stroke={stroke} />
      <rect x="185" y="340" width="30" height="25" stroke={stroke} />
      <rect x="352" y="190" width="18" height="20" stroke={stroke} />
      <line x1="200" y1="200" x2="200" y2="110" stroke={accent} strokeWidth="1.5" />
      <line x1="200" y1="200" x2="265" y2="220" stroke={accent} strokeWidth="1.2" />
      <circle cx="200" cy="200" r="3" fill={accent} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
        const rad = (a - 90) * (Math.PI / 180);
        const x1 = 200 + Math.cos(rad) * 140;
        const y1 = 200 + Math.sin(rad) * 140;
        const x2 = 200 + Math.cos(rad) * 125;
        const y2 = 200 + Math.sin(rad) * 125;
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1" />;
      })}
    </svg>
  );
}

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('snap-home');
    return () => document.documentElement.classList.remove('snap-home');
  }, []);

  return (
    <>
      {/* ───── HERO ───── */}
      <section className="snap-panel relative min-h-screen flex items-end grain overflow-hidden text-neutral-content">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMG('stay-hero', 1920, 1080)})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30" />
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.12] pointer-events-none">
          <div className="w-[70vmin] h-[70vmin]">
            <WatchSilhouette tone="light" />
          </div>
        </div>
        <div className="relative z-10 w-full px-6 md:px-10 pb-28 md:pb-32">
          <div className="max-w-7xl mx-auto">
            <p className="eyebrow text-neutral-content/70 mb-8 flex items-center gap-4">
              <span className="w-7 h-px bg-current" />
              Swiss Made &nbsp;·&nbsp; Precision Engineered &nbsp;·&nbsp; Future Built
            </p>
            <h1 className="font-display uppercase text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.03em] leading-[0.9] text-neutral-content">
              The watch,<br />
              <span className="font-italic lowercase tracking-normal text-4xl sm:text-5xl md:text-6xl lg:text-7xl">reimagined.</span>
            </h1>
            <p className="mt-8 text-base md:text-lg max-w-xl text-neutral-content/75 leading-relaxed">
              STAY is a luxury watch house engineered for the next era. Swiss mechanical mastery on the outside. Advanced intelligence inside. A timepiece built to stay relevant for the rest of your life.
            </p>
            <div className="mt-12 flex flex-wrap gap-10 items-center">
              <a href="#collections" className="rm-link text-neutral-content">Explore Collections <span>+</span></a>
              <a href="#philosophy" className="rm-link text-neutral-content/70">Our Philosophy <span>+</span></a>
            </div>
          </div>
        </div>

        
      </section>

      {/* ───── TICKER ───── */}
      

      {/* ───── MANIFESTO / ABOUT ───── */}
      <section id="about" className="snap-panel bg-base-200 py-16 lg:py-24 border-y border-base-content/10 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-0 md:gap-0 items-stretch">
          {/* left */}
          <div className="md:pr-12 lg:pr-20 md:border-r md:border-base-content/10">
            <p className="eyebrow opacity-60 mb-5 flex items-center gap-4">
              <span className="w-5 h-px bg-current" />
              The House of STAY
            </p>
            <h2 className="font-display uppercase text-3xl md:text-5xl tracking-[0.04em] leading-[1.08]">
              The luxury watch,<br />
              engineered for<br />
              what comes{' '}
              <span className="font-italic lowercase tracking-normal">next.</span>
            </h2>
            <blockquote className="mt-9 mb-9 pl-6 border-l-2 border-base-content/30 font-italic text-lg md:text-2xl leading-snug opacity-80">
              &ldquo;A great watch should not only tell time. It should understand the person wearing it.&rdquo;
            </blockquote>
            <div className="space-y-4 text-sm md:text-base opacity-75 leading-relaxed">
              <p>
                STAY is a luxury watch house built at the intersection of Swiss horological tradition and advanced technology. We engineer timepieces that honour centuries of watchmaking craft — and extend that craft into the future.
              </p>
              <p>
                Every STAY watch is Swiss Made. Every component is selected with intention. Every detail is finished to a standard the industry has spent generations perfecting. And every watch carries technology that no other luxury watch house has ever attempted.
              </p>
              <p>
                We are not a smartwatch. We are not a traditional watch. We are what happens when both are built correctly, together, for the first time.
              </p>
            </div>
          </div>

          {/* right — stats */}
          <div className="md:pl-12 lg:pl-20 pt-12 md:pt-0 flex flex-col justify-center">
            <p className="eyebrow opacity-60 mb-5 flex items-center gap-4">
              <span className="w-5 h-px bg-current" />
              Precision in Numbers
            </p>
            <h3 className="font-display uppercase text-2xl md:text-3xl tracking-[0.04em] leading-[1.15] mb-8">
              A house built<br />on{' '}
              <span className="font-italic lowercase tracking-normal">standards.</span>
            </h3>
            <div className="grid grid-cols-2 border-t border-l border-base-content/10">
              {stats.map(([num, suffix, label]) => (
                <div
                  key={label}
                  className="border-r border-b border-base-content/10 p-8 md:p-10 hover:bg-base-100 transition-colors"
                >
                  <div className="font-display text-4xl md:text-5xl leading-none">
                    {num}
                    {suffix && <span className="text-xl md:text-2xl opacity-60 ml-0.5">{suffix}</span>}
                  </div>
                  <div className="eyebrow opacity-50 mt-3">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── COLLECTIONS INTRO ───── */}
      <section id="collections" className="snap-panel bg-base-100 flex items-center border-t border-base-content/10">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 text-center">
          <p className="eyebrow opacity-60 mb-6 flex items-center justify-center gap-4">
            <span className="w-5 h-px bg-current" />
            Our Collections
            <span className="w-5 h-px bg-current" />
          </p>
          <h2 className="font-display uppercase text-4xl md:text-6xl tracking-[0.04em] leading-[1]">
            Four tiers.<br />
            One <span className="font-italic lowercase tracking-normal">standard.</span>
          </h2>
          <p className="mt-10 max-w-xl mx-auto opacity-70 leading-relaxed">
            Four distinct expressions of the same philosophy. Swiss mechanics,
            integrated intelligence, built to stay relevant for the rest of your life.
          </p>
        </div>
      </section>

      {/* ───── COLLECTION TIERS ─── one section per tier ───── */}
      {collections.map((c, i) => (
        <section
          key={c.name}
          id={`tier-${i + 1}`}
          className="snap-panel relative bg-neutral text-neutral-content overflow-hidden flex items-center"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${c.image})` }}
          />
          <div
            className={`absolute inset-0 ${
              i % 2 === 0
                ? 'bg-gradient-to-r from-black/90 via-black/60 to-black/20'
                : 'bg-gradient-to-l from-black/90 via-black/60 to-black/20'
            }`}
          />
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 py-16 lg:py-24">
            <div className={`max-w-xl ${i % 2 === 1 ? 'ml-auto text-right' : ''}`}>
              <p className="eyebrow text-neutral-content/60 mb-6 flex items-center gap-4"
                 style={i % 2 === 1 ? { flexDirection: 'row-reverse' } : undefined}>
                <span className="w-7 h-px bg-current" />
                {c.tier} — 0{i + 1} / 04
              </p>
              <h3 className="font-display uppercase text-3xl md:text-5xl lg:text-6xl tracking-[0.03em] leading-[0.95]">
                {c.name}
              </h3>
              <p className="mt-4 eyebrow text-neutral-content/70">
                {c.price}
              </p>
              <p className="mt-6 text-sm md:text-base text-neutral-content/80 leading-relaxed">
                {c.blurb}
              </p>
              <a href="#contact" className="rm-link mt-8 inline-flex text-neutral-content">
                Enquire <span>+</span>
              </a>
            </div>
          </div>
        </section>
      ))}

      {/* ───── TRUNCATED CONTENT PLACEHOLDER ─────
          The reference HTML was cut off after the Showcase tab markup.
          The sections below (Technology, Craft, Quote, Philosophy, Journal,
          Name, CTA) still use my earlier scaffolding — paste the rest of
          the reference to replace them verbatim. */}

      {/* ───── TECHNOLOGY ───── */}
      <section id="technology" className="snap-panel relative bg-neutral text-neutral-content py-16 lg:py-24 flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${IMG('stay-tech', 1920, 1080)})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black/95" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl mb-14 text-center mx-auto">
            <p className="eyebrow text-neutral-content/60 mb-5">Technology</p>
            <h2 className="font-display uppercase text-3xl md:text-5xl tracking-[0.04em] leading-[1.1]">
              Twelve technologies,<br />
              <span className="font-italic lowercase tracking-normal">one discreet wrist.</span>
            </h2>
            <p className="mt-5 opacity-60 leading-relaxed">
              [Content for this section was truncated — please paste the remainder of the reference HTML.]
            </p>
          </div>
        </div>
      </section>

      {/* ───── QUOTE ───── */}
      {/* Not snap-panel: mandatory snap would trap the scroll at the last
          snap point, preventing the footer from being reachable. */}
      <section className="bg-base-200 border-y border-base-content/10 py-28 md:py-36 text-center min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-italic text-2xl md:text-4xl leading-snug">
            &ldquo;A great watch should not only tell time. It should understand the person wearing it.&rdquo;
          </p>
          <p className="eyebrow opacity-50 mt-10">— The STAY Philosophy</p>
        </div>
      </section>

      {/* ───── JOURNAL ───── */}
      {/* Intentionally NOT snap-panel — this is the last section before
          the non-snapped Contact + Footer, so mandatory snap must release
          here or the footer becomes unreachable. */}
      <section id="journal" className="bg-base-100 py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-8 mb-14">
            <div>
              <p className="eyebrow opacity-60 mb-5">Journal</p>
              <h2 className="font-display uppercase text-4xl md:text-6xl tracking-[0.04em] leading-[1]">
                From the<br />
                <span className="font-italic lowercase tracking-normal">workshop.</span>
              </h2>
            </div>
            <Link to="/blog" className="rm-link">All entries <span>+</span></Link>
          </div>

          <div className="grid md:grid-cols-3 border-t border-l border-base-content/10">
            {posts.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="group aspect-[4/5] relative border-r border-b border-base-content/10 overflow-hidden bg-neutral text-neutral-content"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url(${IMG(`stay-journal-${p.slug}`, 900, 1100)})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/25" />
                <div className="relative z-10 h-full p-8 md:p-10 flex flex-col justify-between">
                  <p className="eyebrow text-neutral-content/70">{p.category}</p>
                  <div>
                    <h3 className="font-display uppercase text-2xl md:text-3xl tracking-[0.04em] leading-[1.05]">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-sm text-neutral-content/75 leading-relaxed line-clamp-3">
                      {p.excerpt}
                    </p>
                    <span className="rm-link mt-6 inline-flex text-neutral-content">Read <span>+</span></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CONTACT / CTA ───── */}
      <section id="contact" className="relative bg-neutral text-neutral-content py-28 md:py-36 flex items-center min-h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${IMG('stay-contact', 1920, 1080)})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/95" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="eyebrow text-neutral-content/60 mb-6">Private Appointment</p>
          <h2 className="font-display uppercase text-3xl md:text-5xl tracking-[0.04em] leading-[1.1]">
            A quiet conversation,<br />
            <span className="font-italic lowercase tracking-normal">in private.</span>
          </h2>
          <p className="mt-8 opacity-70 leading-relaxed max-w-xl mx-auto">
            Viewings are by appointment. Tell us which collection you&rsquo;d like to see,
            and we&rsquo;ll arrange the rest.
          </p>
          <a href="mailto:appointments@stay.watch" className="rm-link mt-12 inline-flex text-neutral-content">
            appointments@stay.watch <span>+</span>
          </a>
        </div>
      </section>
    </>
  );
}
