// Single source of truth for every fact the site prints. Edit here, then `node build.mjs`.
// Status of each fact lives in ../context/product-facts.md. Never add an UNCONFIRMED fact.

export const SITE = {
  name: 'Montana Movers',
  shortName: 'Montana Movers',
  owner: 'Kyle Robinson',
  tagline: 'We move anywhere, anytime.',

  // Domain bought 2026-10-17 (registrant Kyle). launched: true after Kyle OK 2026-10-17. Thomas redeploys.
  url: 'https://montanamoversmt.com',
  customDomain: 'montanamoversmt.com',
  launched: true,

  phone: { display: '406-589-3946', e164: '+14065893946', schema: '+1-406-589-3946' },
  city: 'Bozeman',
  region: 'MT',
  country: 'US',
  areaPhrase: 'Bozeman and nearby towns',

  // Email-only lead webhook, LIVE since 2026-10-17: n8n Du2pKqqFsHdrX98F emails Kyle. Not speed-to-lead.
  // It needs name (first + last, joined by site.js) and a 10-15 digit phone.
  leadEndpoint: 'https://tggai.app.n8n.cloud/webhook/montana-movers-lead',

  // Google Search Console ownership files. build.mjs writes each into docs/ on every build.
  // Never remove one: that un-verifies Kyle's Search Console account.
  googleVerification: ['googleba4a23bd00fc7fd6.html'],

  updated: '2026-12-13',
  assetVersion: '20261213-four-fields',

  hero: {
    duration: 12,
    holdFrom: 0.88,
    trackDesktop: '260svh',
    trackPhone: '220svh',
    posterAlt: 'Packed two-car garage with a clear path to an open door. Illustrative scene, not a customer home.',
    endAlt: 'A plain white moving truck on a driveway under Montana mountains and open sky. Illustrative scene, not Kyle\'s truck.',
  },

  // Only PUBLIC and STATED items get a page, a link, or schema. UNCONFIRMED is ignored.
  services: [
    {
      id: 'home',
      status: 'STATED',
      slug: 'home-moving',
      name: 'Home moves',
      short: 'Home moves',
      nav: 'Home',
      title: 'Home Movers in Bozeman, MT | Montana Movers',
      description: 'Home movers in Bozeman, MT. Montana Movers handles residential moves in Bozeman and nearby towns. Get a free estimate or call 406-589-3946.',
      h1: 'Home Movers in Bozeman, MT',
      lead: 'A house full of boxes is a home move. Tell us where you are going and when. We will send a free estimate.',
      kicker: 'Residential moving',
    },
    {
      id: 'apartment',
      status: 'STATED',
      slug: 'apartment-moving',
      name: 'Apartment moves',
      short: 'Apartment moves',
      nav: 'Apartment',
      title: 'Apartment Movers in Bozeman, MT | Montana Movers',
      description: 'Apartment movers in Bozeman, MT. Stairs, tight halls, a new lease date. Get a free estimate from Montana Movers or call 406-589-3946.',
      h1: 'Apartment Movers in Bozeman, MT',
      lead: 'Stairs, tight halls, and a date on the lease. Tell us the building and the day. We will send a free estimate.',
      kicker: 'Apartment moving',
    },
    {
      id: 'office',
      status: 'STATED',
      slug: 'office-moving',
      name: 'Office moves',
      short: 'Office moves',
      nav: 'Office',
      title: 'Office Movers in Bozeman, MT | Montana Movers',
      description: 'Office and commercial movers in Bozeman, MT. Desks, files, and a work week that cannot wait. Get a free estimate or call 406-589-3946.',
      h1: 'Office Movers in Bozeman, MT',
      lead: 'Desks, files, and a work week that has to keep moving. Tell us the offices and the day. We will send a free estimate.',
      kicker: 'Office and commercial',
    },
    {
      id: 'long-distance',
      status: 'STATED',
      slug: 'long-distance-moving',
      name: 'Long-distance moves',
      short: 'Long-distance moves',
      nav: 'Long distance',
      title: 'Long-Distance Moves from Bozeman | Montana Movers',
      description: 'Long-distance moves from Bozeman to anywhere in Montana. Montana Movers. Get a free estimate or call 406-589-3946 to talk through the trip.',
      h1: 'Long-Distance Moves from Bozeman',
      lead: 'A move from Bozeman to another town in Montana. Tell us both ends and the day. We will send a free estimate.',
      kicker: 'Across Montana',
    },
    { id: 'packing', status: 'UNCONFIRMED', slug: 'packing', name: 'Packing' },
    { id: 'storage', status: 'UNCONFIRMED', slug: 'storage', name: 'Storage' },
    { id: 'labor', status: 'UNCONFIRMED', slug: 'labor-only', name: 'Labor only' },
  ],
};

export const LIVE_STATUSES = new Set(['PUBLIC', 'STATED']);

export function liveServices(site = SITE) {
  return site.services.filter((s) => LIVE_STATUSES.has(s.status) && s.slug && s.title);
}

export function serviceLine(site = SITE) {
  return liveServices(site).map((s) => s.short).join(' · ');
}
