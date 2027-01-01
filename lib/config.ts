export const SITE = {
  name: 'MovieNest',
  tagline: 'Discover Movies, TV Shows & Entertainment',
  brandTagline: 'Your Nest for Movies & TV Series',
  description:
    'Discover movies and television series on MovieNest. Explore entertainment news, original reviews, viewing guides, cast information and recommendations.',
  telegramUrl: 'https://t.me/MovieNest_Tv',
  contactEmail: 'faithfulbizteam@gmail.com',
  // Sign up free at https://formspree.io, create a form, and paste its endpoint URL here.
  // It will look like: https://formspree.io/f/xxxxxxxx
  formspreeEndpoint: 'https://formspree.io/f/xnjeeqbk',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://movienest.faithfulbiz.com.ng').replace(/\/+$/, ''),
  gaMeasurementId: 'G-63MN4270TB',
};
