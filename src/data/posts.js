export const posts = [
  {
    slug: 'why-swiss-still-matters',
    title: 'Why Swiss still matters in an era of sensors',
    category: 'Heritage',
    date: '2026-03-14',
    excerpt:
      'Assembly standards, legal protections, and why "Swiss Made" is a promise, not a sticker.',
    body: [
      { type: 'p', text: 'It would be easy, in a century defined by software, to argue that geography no longer matters. The chip in a watch is the same chip whether it is soldered in Shenzhen or Shaffhausen. The accelerometer does not care about altitude. So why, at STAY, do we insist on Swiss assembly?' },
      { type: 'p', text: 'Because the label is a legal instrument, not a marketing one. To mark a watch "Swiss Made" under the Swiss Federal Act, at least 60% of the manufacturing cost must originate in Switzerland, the movement must be cased up in Switzerland, and the final inspection must happen in Switzerland. That is a floor, not a ceiling. Serious houses — ours included — sit well above it.' },
      { type: 'h2', text: 'What the label actually protects' },
      { type: 'p', text: 'The Swiss standard protects three things that matter when you are buying something you hope to hand down. First, concentration of tacit knowledge: the cluster of finishers, regleurs, and case-makers in Vallée de Joux and Neuchâtel cannot be relocated by a spreadsheet. Second, accountability: a watch assembled in Switzerland has a paper trail a regulator can follow. Third, service longevity: the same network that built your watch will still be the network servicing it in thirty years.' },
      { type: 'h2', text: 'Sensors do not replace regleurs' },
      { type: 'p', text: 'A modern STAY watch contains sensors that measure your heart rate, your skin temperature, your location. Those sensors are excellent — they are also replaceable. The movement underneath is regulated by a human being in six positions over multiple days. That is not a nostalgic choice. It is the part of the watch that has to be right on day one and on day ten thousand, and it is the part that no sensor can second-guess.' },
      { type: 'blockquote', text: 'The intelligence inside the watch is upgradeable. The watchmaking outside of it has to be correct the first time.' },
      { type: 'p', text: 'So Swiss is not a flag we wave. It is the part of the machine that the rest of the machine relies on being true.' },
    ],
  },
  {
    slug: 'intelligence-without-a-screen',
    title: 'Intelligence without a screen',
    category: 'Technology',
    date: '2026-02-22',
    excerpt:
      'How we built a watch that learns you, without turning your wrist into another notification surface.',
    body: [
      { type: 'p', text: 'Most "smart" watches solve the wrong problem. They treat the wrist as a second phone screen: another place to look at, another place to be interrupted from. We started from the opposite premise. What if the watch knew more, but asked for less?' },
      { type: 'h2', text: 'The rule: the dial stays a dial' },
      { type: 'p', text: 'In a STAY watch, the dial is what it has always been — a mechanical face showing the time, the date, and, depending on the collection, a second time zone or a power reserve. It does not animate. It does not notify. Every sensor, every radio, every piece of silicon sits quietly under the caseback.' },
      { type: 'h2', text: 'What the intelligence actually does' },
      { type: 'p', text: 'The model on board is trained on your patterns, not on the internet. Over a few weeks it learns your resting heart rate, your sleep rhythm, the shape of your travel, the difference between a good day and a bad one. It uses that knowledge sparingly:' },
      { type: 'ul', items: [
        'It unlocks your phone, your car, and your door when it recognises your wrist.',
        'It flags a health anomaly — a sustained elevated HRV, say — to your physician, not to you, unless you asked.',
        'It adjusts a discreet haptic alarm when it sees you are already waking.',
        'It pays, using NFC, with a small confirmation you feel but do not see.',
      ] },
      { type: 'h2', text: 'Silence as a feature' },
      { type: 'p', text: 'There is no default app. There is no home screen. If you never open the companion application after the first pairing, the watch still works exactly as intended. The assumption is that your attention is more valuable than any notification we could send you, and our job is to respect that.' },
      { type: 'blockquote', text: 'A great watch should not only tell time. It should understand the person wearing it — and then stay quiet about it.' },
    ],
  },
  {
    slug: 'on-building-things-that-last',
    title: 'On building things that last',
    category: 'Philosophy',
    date: '2026-01-30',
    excerpt:
      'A case for repair, upgrade and inheritance — and against the annual refresh.',
    body: [
      { type: 'p', text: 'The dominant story in consumer technology is the annual refresh. A product arrives, it works beautifully for a year, a new one arrives, the old one becomes quietly obsolete. That cadence makes sense for a company that sells through novelty. It makes no sense for a watch.' },
      { type: 'h2', text: 'The thirty-year watch' },
      { type: 'p', text: 'Every STAY is built with a thirty-year horizon. That constraint shapes every decision. Cases are cut from solid block because machined cases survive drops; pressed ones do not. Sapphire is used everywhere a scratch would show. Strap fittings are standard so you are not locked into a single supplier. Batteries — in the collections that use them — are replaceable during service, not glued.' },
      { type: 'h2', text: 'Upgrade is a service, not a purchase' },
      { type: 'p', text: 'The intelligence inside the watch sits on a replaceable module. When the silicon generation advances, you send the watch to Geneva and receive it back with new capabilities and a fresh battery. The case, the dial, the movement, the history — all of it remains. What changes is only what needs to.' },
      { type: 'blockquote', text: 'The question is not "what is the newest watch?" It is "is this still the watch I want to wear in 2056?"' },
      { type: 'h2', text: 'Inheritance over ownership' },
      { type: 'p', text: 'We keep a record of every serial we produce. Ownership transfers are recorded on-chain with the owner\'s consent. A watch passed to a child carries its service history, its certificates, and its provenance with it. This is not a gimmick. It is the part of ownership we care most about — the part that outlives the owner.' },
      { type: 'p', text: 'Building things that last is unfashionable. It is also, we think, the only interesting problem left in this category.' },
    ],
  },
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}
