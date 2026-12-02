// Reference external archive item pages for selected classic films.
// An archive listing is not proof that a specific file is public domain or
// cleared for download, redistribution or commercial use in every country.
// Verify the exact version and applicable rights before making stronger claims.
//
// tmdbId: the TMDB id for the movie (visible in its TMDB URL)
// archiveUrl: external Internet Archive item page, not a direct file download

export type CatalogEntry = {
  tmdbId: number;
  mediaType: 'movie' | 'tv';
  archiveUrl: string;
  sourceLabel: string;
};

export const ARCHIVE_REFERENCE_CATALOG: CatalogEntry[] = [
  {
    tmdbId: 426, // Nosferatu (1922)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/Nosferatu1922',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 738, // Metropolis (1927)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/Metropolis1927restored',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 963, // Night of the Living Dead (1968)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/night_of_the_living_dead',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 3085, // His Girl Friday (1940)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/HisGirlFriday1940_201505',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 4808, // Charade (1963)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/1963-charade',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 961, // The General (1926)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/TheGeneral_201312',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 20367, // Detour (1945)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/detour1945HD',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 775, // A Trip to the Moon (1902)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/ATripToTheMoonGeorgeMelies',
    sourceLabel: 'Internet Archive item page',
  },
  {
    tmdbId: 964, // The Phantom of the Opera (1925)
    mediaType: 'movie',
    archiveUrl: 'https://archive.org/details/ThePhantomOfTheOpera_201612',
    sourceLabel: 'Internet Archive item page',
  },
];

export function findCatalogEntry(mediaType: 'movie' | 'tv', tmdbId: number) {
  return ARCHIVE_REFERENCE_CATALOG.find(
    (e) => e.mediaType === mediaType && e.tmdbId === tmdbId
  );
}
