import { Link } from 'react-router-dom';

export default function Footer() {
  const cols = [
    {
      heading: 'The House',
      links: [
        ['About', '/#about'],
        ['Craftsmanship', '/#craft'],
        ['Technology', '/#technology'],
        ['Journal', '/blog'],
      ],
    },
    {
      heading: 'Collections',
      links: [
        ['Signature', '/#collections'],
        ['Prestige', '/#collections'],
        ['Maison', '/#collections'],
        ['Aurum', '/#collections'],
      ],
    },
    {
      heading: 'Services',
      links: [
        ['Private Appointment', 'mailto:appointments@stay.watch'],
        ['Service & Repair', 'mailto:service@stay.watch'],
        ['Authentication', 'mailto:auth@stay.watch'],
        ['Press', 'mailto:press@stay.watch'],
      ],
    },
    {
      heading: 'Connect',
      links: [
        ['Instagram', '#'],
        ['YouTube', '#'],
        ['LinkedIn', '#'],
        ['WeChat', '#'],
      ],
    },
  ];

  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="px-5 md:px-10 pt-20 pb-8">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/"
            className="font-display uppercase tracking-[0.3em] text-xl md:text-2xl font-medium inline-block"
          >
            STAY<span className="opacity-40">.</span>WATCH
          </Link>
          <p className="mt-5 max-w-md opacity-60 text-sm leading-relaxed">
            Swiss Made. Precision Engineered. Future Built. A watch house born at the intersection of horological tradition and integrated intelligence.
          </p>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10">
            {cols.map((c) => (
              <div key={c.heading}>
                <h5 className="eyebrow opacity-60 mb-5">{c.heading}</h5>
                <ul className="space-y-3 text-sm">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="opacity-80 hover:opacity-100 transition-opacity"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-8 border-t border-neutral-content/15 flex flex-col md:flex-row justify-between gap-4 text-xs opacity-50 uppercase tracking-widest">
            <span>© {new Date().getFullYear()} STAY Horology SA. All rights reserved.</span>
            <div className="flex flex-wrap gap-6">
              <a href="#" className="hover:opacity-100">Legal</a>
              <a href="#" className="hover:opacity-100">Privacy</a>
              <a href="#" className="hover:opacity-100">Accessibility</a>
              <a href="#" className="hover:opacity-100">Sitemap</a>
              <span>Geneva · Zurich</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
