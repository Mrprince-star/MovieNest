// Article metadata is kept separate from the MDX body files in /content.
// Add a new article by creating a matching .mdx file and registering its metadata here.

export type ArticleImage = {
  src: string;
  fallbackSrc?: string;
  alt: string;
  caption?: string;
  creator?: string;
  sourceUrl?: string;
  licenseName?: string;
  licenseUrl?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  updatedDate?: string;
  category?: string;
  tags: string[];
  sources?: { title: string; url: string }[];
  coverImage?: ArticleImage;
  tmdbArtwork?: { title: string; year: number; movieId?: number };
  /** Legacy TMDB image fallback; remove after editorial cover art is supplied. */
  featureMovieId?: number;
  relatedMovieIds?: number[];
};

// Keep thin category/tag archives out of search results until they offer enough choice.
export const BLOG_PAGE_SIZE = 12;

export const MIN_INDEXABLE_ARCHIVE_POSTS = 3;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "avengers-doomsday-ending-explained-secret-wars",
    title: "Avengers: Doomsday Ending Explained: How It Sets Up Avengers: Secret Wars",
    description: "Understand the Doomsday ending, Battleworld, Nomad, the alternate Tony Stark and the unanswered questions shaping Avengers: Secret Wars.",
    publishedDate: "2027-01-01",
    category: "Film & Entertainment",
    tags: ["avengers", "marvel", "avengers doomsday", "secret wars", "battleworld", "film analysis"],
    relatedMovieIds: [1003596],
    tmdbArtwork: { title: "Avengers: Doomsday", year: 2026, movieId: 1003596 },
    coverImage: {
      src: 'https://image.tmdb.org/t/p/w1280/6KDDoTq8Vq3HuQHULzuvPiCJbMI.jpg',
      alt: 'Avengers: Doomsday film backdrop',
      caption: 'Film artwork via TMDB.',
      sourceUrl: 'https://www.themoviedb.org/movie/1003596',
    },
    sources: [
      { title: "TheWrap: Avengers: Doomsday ending and Secret Wars", url: "https://www.thewrap.com/creative-content/movies/avengers-doomsday-ending-explained-secret-wars/" },
      { title: "Entertainment Weekly: Doomsday ending and credits explained", url: "https://ew.com/avengers-doomsday-ending-explained-12386899" },
      { title: "Radio Times: Doomsday ending explained", url: "https://www.radiotimes.com/movies/scifi/avengers-doomsday-ending-explained-spoilers/" },
      { title: "SYFY: What Doomsday's ending means for Secret Wars", url: "https://www.syfy.com/syfy-wire/what-avengers-doomsdays-ending-means-ahead-of-avengers-secret-wars" },
      { title: "Marvel Comics: Secret Wars (2015) official reading list", url: "https://share.marvel.com/comics/discover/508/secret-wars" },
      { title: "GamesRadar+: Disney's Secret Wars release schedule", url: "https://www.gamesradar.com/entertainment/marvel-movies/after-rumors-of-a-delay-disney-confirms-avengers-secret-wars-release-date/" },
      { title: "Tom's Guide: Ending, credits and sequel release date", url: "https://www.tomsguide.com/entertainment/movies/avengers-doomsday-ending-and-post-credits-scene-explained-what-it-means-for-secret-wars" },
      { title: "TheWrap: Disney's revised 2026 and 2027 Avengers schedule", url: "https://www.thewrap.com/marvel-pushes-avengers-doomsday-secret-wars-to-winter-2026-27/" }
    ],
  },
  {
    slug: "doctor-doom-avengers-doomsday-motives-powers-plan",
    title: "Doctor Doom in Avengers: Doomsday Explained: His Motives, Powers and Real Plan",
    description: "Why does Doctor Doom blame Steve Rogers? Explore Victor von Doom's motives, powers, plan and the unanswered questions behind his rise to authority.",
    publishedDate: "2027-01-01",
    category: "Film & Entertainment",
    tags: ["avengers", "marvel", "avengers doomsday", "doctor doom", "film analysis"],
    relatedMovieIds: [1003596],
    tmdbArtwork: { title: "Avengers: Doomsday", year: 2026, movieId: 1003596 },
    coverImage: {
      src: 'https://image.tmdb.org/t/p/w1280/6KDDoTq8Vq3HuQHULzuvPiCJbMI.jpg',
      alt: 'Avengers: Doomsday film backdrop',
      caption: 'Film artwork via TMDB.',
      sourceUrl: 'https://www.themoviedb.org/movie/1003596',
    },
    sources: [
      { title: "Disney: Avengers: Doomsday official film information", url: "https://movies.disney.com/avengers-doomsday/" },
      { title: "SlashFilm: Russo brothers discuss Doctor Doom and Steve Rogers theory", url: "https://www.slashfilm.com/2355754/avengers-doomsday-directors-doctor-doom-steve-rogers-theory/" },
      { title: "GamesRadar+: Joe Russo discusses Doom's responsibility for the accident", url: "https://www.gamesradar.com/entertainment/marvel-movies/joe-russo-all-but-confirms-that-doctor-doom-is-to-blame-for-the-death-of-his-family-and-not-steve-rogers/" },
      { title: "The Ringer: Robert Downey Jr. and Doctor Doom's comic-book history", url: "https://www.theringer.com/2026/12/21/marvel/avengers-doomsday-doctor-doom-robert-downey-jr-mcu" },
      { title: "TheWrap: Avengers: Doomsday ending and Battleworld", url: "https://www.thewrap.com/creative-content/movies/avengers-doomsday-ending-explained-secret-wars/" },
      { title: "Entertainment Weekly: Avengers: Doomsday ending explained", url: "https://ew.com/avengers-doomsday-ending-explained-12386899" },
      { title: "Entertainment Weekly: Russo brothers discuss Doom's acquired power", url: "https://ew.com/avengers-doomsday-thor-ant-man-deaths-explained-russos-12393127" },
      { title: "The Playlist: Empire interview coverage on Doctor Doom's motivations", url: "https://theplaylist.net/avengers-doomsday-robert-downey-jr-doctor-doom-scary-russos-20261112/" },
      { title: "TheWrap: Russo brothers discuss unanswered questions", url: "https://www.thewrap.com/creative-content/movies/avengers-doomsday-russo-brothers-answer-questions/" },
      { title: "ComicBookMovie: Directors discuss Doom and Iron Man's connection", url: "https://comicbookmovie.com/avengers/avengers-doomsday/avengers-doomsday-directors-on-stark-solutions-and-whether-doctor-doom-is-an-iron-man-variant-spoilers-a231675" }
    ],
  },
  {
    slug: "why-captain-america-cant-lift-mjolnir-doomsday",
    title: "Why Can't Captain America Lift Mjolnir in Avengers: Doomsday?",
    description: "Did Steve Rogers lose his worthiness, or does he only believe he is unworthy? Explore Odin's enchantment, Thor's death and our MCU theory.",
    publishedDate: "2027-01-01",
    category: "Film & Entertainment",
    tags: ["avengers", "marvel", "avengers doomsday", "captain america", "mjolnir", "fan theory", "film analysis"],
    relatedMovieIds: [1003596],
    tmdbArtwork: { title: "Avengers: Doomsday", year: 2026, movieId: 1003596 },
    coverImage: {
      src: 'https://image.tmdb.org/t/p/w1280/6KDDoTq8Vq3HuQHULzuvPiCJbMI.jpg',
      alt: 'Avengers: Doomsday film backdrop',
      caption: 'Film artwork via TMDB.',
      sourceUrl: 'https://www.themoviedb.org/movie/1003596',
    },
    sources: [
      { title: "Disney: Avengers: Doomsday official movie information", url: "https://movies.disney.com/avengers-doomsday" },
      { title: "SlashFilm: Joe Russo on Steve Rogers and Mjolnir, December 26, 2026", url: "https://www.slashfilm.com/2356556/what-happened-steve-rogers-mjolnir-avengers-doomsday-ending/" },
      { title: "TheWrap: Russo brothers discuss Doomsday and Secret Wars", url: "https://www.thewrap.com/creative-content/movies/avengers-doomsday-russo-brothers-answer-questions/" },
      { title: "Radio Times: Avengers: Doomsday ending explained", url: "https://www.radiotimes.com/movies/scifi/avengers-doomsday-ending-explained-spoilers" },
      { title: "Den of Geek: The MCU history of Mjolnir", url: "https://www.denofgeek.com/movies/avengers-doomsday-what-happened-to-mjolnir/" },
      { title: "Inverse: Thor's powers and Mjolnir in Ragnarok", url: "https://www.inverse.com/article/35945-thor-ragnarok-mjolnir-destroyed-hela-powers-lightning-thunder" },
      { title: "SlashFilm: Avengers: Endgame final battle oral history", url: "https://www.slashfilm.com/570137/avengers-endgame-final-battle-oral-history/" }
    ],
  },
  {
    slug: "clayface-2026-where-to-watch-body-horror",
    title: "Clayface (2026): Where to Watch, Critical Reception and Why DC Turned a Batman Villain Into Body Horror",
    description: "Explore Clayface's December digital release, its body-horror premise, James Watkins' creative approach and contrasting critical responses, with regional viewing guidance.",
    publishedDate: "2026-12-12",
    category: "Film & Entertainment",
    tags: ["dc", "horror", "film analysis", "where to watch", "2026 movies"],
    tmdbArtwork: { title: "Clayface", year: 2026 },
    sources: [
      { title: "Warner Bros.: Clayface official synopsis and credits", url: "https://www.clayfacemovie.com/synopsis/" },
      { title: "Skydance: Interview with James Watkins, Tom Rhys Harries and Jim Lee", url: "https://cms-corp.paramount.com/news/the-gnarly-new-face-of-dc-super-villains" },
      { title: "UPI: Clayface home video release announcement", url: "https://www.upi.com/Entertainment_News/Movies/2026/12/01/Clayface-digital-DVD-Blu-ray-4K/9521796150611/" },
      { title: "When To Stream: Warner Bros. digital release announcement", url: "https://whentostream.com/warner-bros-confirms-digital-streaming-release-date-for-clayface-sets-4k-blu-ray-dvd-launch/" },
      { title: "Apple TV: Clayface US title listing", url: "https://tv.apple.com/us/movie/clayface/umc.cmc.56mz6mpp2rr4knrdvkv2xinxh" },
      { title: "Rotten Tomatoes: Clayface first reviews", url: "https://editorial.rottentomatoes.com/article/clayface-first-reviews/" },
      { title: "RogerEbert.com: Clayface critical review", url: "https://www.rogerebert.com/reviews/clayface-dc-movie-review-2026" },
      { title: "Decider: Clayface digital release and viewing options", url: "https://decider.com/2026/12/07/clayface-movie-streaming-release-date-hbo-max-watch-clayface-at-home/" },
      { title: "Decider: Clayface critical review", url: "https://decider.com/2026/12/08/clayface-streaming-prime-video-review/" }
    ],
  },
  {
    slug: "dune-part-three-release-date-cast-dune-messiah",
    title: "Dune: Part Three: Release Date, Cast, Dune Messiah and the Cost of Paul's Victory",
    description: "A spoiler-conscious preview of Dune: Part Three, its December 2026 release, returning cast, Nigerian cinema availability and the consequences of Paul Atreides' rise to power.",
    publishedDate: "2026-12-12",
    category: "Film & Entertainment",
    tags: ["dune", "science fiction", "film analysis", "film adaptation", "2026 movies"],
    relatedMovieIds: [1170608],
    tmdbArtwork: { title: "Dune: Part Three", year: 2026, movieId: 1170608 },
    sources: [
      { title: "Warner Bros. and Legendary: Dune: Part Three official synopsis, cast and release", url: "https://www.dunemovie.com/" },
      { title: "Warner Bros.: Official trailer", url: "https://www.dunemovie.com/trailer/" },
      { title: "Hachette: Dune Messiah by Frank Herbert", url: "https://www.johnmurraygroup.co.uk/titles/frank-herbert-2/dune-messiah/9781399764933/" },
      { title: "Oxford Academic: Frank Herbert, Dune (1965)", url: "https://academic.oup.com/book/56332/chapter-abstract/445459308" },
      { title: "Image Nation Studios: Dune: Part Three production and Abu Dhabi filming", url: "https://imagenationstudios.ae/en/media-center/unveiling-dune%3A-part-three-trailer-and-behind-the-scenes-images-showcasing-abu-dhabi-as-arrakis/" },
      { title: "Starlight Cinemas Nigeria: Dune: Part Three listing", url: "https://starlightcinemas.ng/movies/dune-part-three-1794078820" },
      { title: "Disney: Avengers: Doomsday official film information", url: "https://movies.disney.com/avengers-doomsday" }
    ],
  },
  {
    slug: "history-of-nollywood-from-video-to-streaming",
    title: "The History of Nollywood: From Travelling Theatre and Home Video to Modern Cinema",
    description: "Explore Nigerian cinema's roots, the significance of Living in Bondage, regional film traditions and the evolution of home video, cinema and digital viewing.",
    publishedDate: "2026-12-04",
    category: "Film History",
    tags: ["nollywood", "film history", "classic movies", "film industry"],
    coverImage: {
      src: '/artwork/nollywood-history.svg',
      alt: 'Illustration of a film camera, VHS cassette and digital screen representing the evolution of Nigerian cinema.',
      caption: 'Original editorial illustration by MovieNest.',
      sourceUrl: '/artwork/nollywood-history.svg',
    },
    sources: [
      { title: "Journal of African Cultural Studies: Nollywood Cinema's Character of Recurrence", url: "https://www.tandfonline.com/doi/full/10.1080/13696815.2020.1780905" },
      { title: "University of Kansas: Digital Nollywood project", url: "https://digitalnollywood.ku.edu/about" },
      { title: "MUBI Notebook: Nollywood Unlimited and Living in Bondage", url: "https://mubi.com/en/notebook/posts/mubi-podcast-expanded-nollywood-unlimited-and-living-in-bondage" },
      { title: "Jonathan Haynes: Living in Bondage: Money and Values", url: "https://academic.oup.com/chicago-scholarship-online/book/18664/chapter-abstract/176869060" },
      { title: "Open University: Nollywood project outline", url: "https://university.open.ac.uk/arts/research/ferguson-centre/research-projects/completed-research-projects/nollywood-film-industry-and-african-diaspora-uk-3" },
      { title: "SAGE Open: From Living in Bondage to Queen Amina", url: "https://journals.sagepub.com/doi/full/10.1177/21582440211032620" }
    ],
  },
  {
    slug: "nollywood-box-office-revenue-vs-profit",
    title: "Understanding Nollywood Box Office: Why Cinema Revenue Is Not the Same as Profit",
    description: "Learn how Nigerian cinema ticket sales, admissions, distribution costs and film budgets relate to profit, with a worked example in naira.",
    publishedDate: "2026-12-04",
    category: "Film & Box Office",
    tags: ["nollywood", "box office", "film industry"],
    coverImage: {
      src: '/artwork/nollywood-box-office.svg',
      alt: 'Illustration of a cinema ticket, naira symbol and conceptual revenue bars.',
      caption: 'Original editorial illustration by MovieNest.',
      sourceUrl: '/artwork/nollywood-box-office.svg',
    },
    sources: [
      { title: "FilmOne: 2025 Nigeria Box Office Yearbook", url: "https://fliphtml5.com/ogfbg/abpz/" },
      { title: "The Open University: The business of film", url: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=101323&section=_unit3.3.2" },
      { title: "UK Parliament: Film distribution industry written evidence", url: "https://committees.parliament.uk/writtenevidence/125245/html/" }
    ],
  },
  {
    slug: "michael-jackson-biopic-starz-streaming-date-billion-dollar-record",
    relatedMovieIds: [936075],
    title: "Michael: Where to Stream the Biopic and How It Became a Billion-Dollar Hit",
    description: "Where to watch Michael (2026), how its box-office totals compare across trackers, and what its commercial success and critical debate reveal.",
    publishedDate: "2026-08-04",
    updatedDate: "2026-12-03",
    category: "Film & Box Office",
    tags: ["where to watch", "biopic", "box office"],
    tmdbArtwork: { title: "Michael", year: 2026, movieId: 936075 },
    coverImage: {
      src: 'https://image.tmdb.org/t/p/w1280/ufSwlnECLoUbBjPrFqEQcWBzHwc.jpg',
      alt: 'Michael (2026) film backdrop featuring Jaafar Jackson as Michael Jackson',
      caption: 'Film artwork via TMDB.',
      sourceUrl: 'https://www.themoviedb.org/movie/936075-michael',
    },
    sources: [
      { title: "STARZ: Michael", url: "https://www.starz.com/us/en/movies/michael-67321" },
      { title: "Tom's Guide: Michael's STARZ streaming debut", url: "https://www.tomsguide.com/entertainment/movies/michael-makes-its-exclusive-streaming-debut-on-starz-today-heres-how-to-watch-it" },
      { title: "Box Office Mojo: Michael (2026) box office", url: "https://www.boxofficemojo.com/title/tt11378946/" },
      { title: "The Numbers: Michael (2026) box-office and home-entertainment data", url: "https://www.the-numbers.com/movie/Michael-%282026%29" },
      { title: "Box Office Mojo: Bohemian Rhapsody box office", url: "https://www.boxofficemojo.com/title/tt1727824/" },
      { title: "Associated Press: Review of Michael", url: "https://apnews.com/article/c1c8ba4f0a10421e507934b2d6c92358" },
      { title: "RogerEbert.com: Michael review", url: "https://www.rogerebert.com/reviews/michael-jackson-biopic-film-review-2026" },
      { title: "UPI: Michael Jackson biopic to start streaming Aug. 10 on STARZ", url: "https://www.upi.com/Entertainment_News/Movies/2026/07/27/Michael-Jackson-biopic-to-start-streaming-Aug-10-on-Starz/4941785176202/" }
    ],
  },
  {
    slug: "spider-man-brand-new-day-box-office-record-avengers-endgame",
    relatedMovieIds: [969681],
    title: "Spider-Man: Brand New Day Beat Avengers: Endgame's Domestic Opening Record",
    description: "How Spider-Man: Brand New Day passed Avengers: Endgame's unadjusted North American opening record, what its worldwide debut meant, and how its final box-office run compares.",
    publishedDate: "2026-08-04",
    updatedDate: "2026-12-03",
    category: "Film & Box Office",
    tags: ["box office", "spider-man", "news"],
    tmdbArtwork: { title: "Spider-Man: Brand New Day", year: 2026, movieId: 969681 },
    coverImage: {
      src: 'https://image.tmdb.org/t/p/w1280/jenQoCLJ4FEfFGZS13op91jlxjy.jpg',
      alt: 'Spider-Man in an action scene from Spider-Man: Brand New Day',
      caption: 'Film artwork via TMDB.',
      sourceUrl: 'https://www.themoviedb.org/movie/969681-spider-man-brand-new-day',
    },
    sources: [
      { title: "Sony Group: Spider-Man: Brand New Day box-office announcement", url: "https://www.sony.com/en/SonyInfo/blog/2026/08/04/" },
      { title: "Reuters: Spider-Man: Brand New Day domestic opening record", url: "https://www.reuters.com/lifestyle/spider-man-brand-new-day-opens-355-million-us-canada-2026-08-02/" },
      { title: "The Guardian: final opening-weekend figures and worldwide debut", url: "https://www.theguardian.com/film/2026/aug/03/spiderman-brand-new-day-global-box-office" },
      { title: "Box Office Mojo: Spider-Man: Brand New Day worldwide and domestic totals", url: "https://www.boxofficemojo.com/title/tt22084616/" },
      { title: "Box Office Mojo: Avengers: Endgame", url: "https://www.boxofficemojo.com/title/tt4154796/" },
      { title: "TheWrap: Spider-Man passes Endgame's domestic opening", url: "https://www.thewrap.com/creative-content/movies/spider-man-brand-new-day-opening-weekend-box-office-record/" },
      { title: "Sony Pictures: Spider-Man: Brand New Day", url: "https://www.sonypictures.com/movies/spidermanbrandnewday" },
      { title: "Associated Press: final North American opening-weekend report", url: "https://apnews.com/article/40c065a34256c04f9b977eba64ad6d50" }
    ],
  },
  {
    slug: "where-to-watch-six-2026-movies-at-home",
    relatedMovieIds: [1368337, 969681, 1081003],
    title: "Where to Watch Six Major 2026 Movies at Home",
    description: "Updated home-viewing guide for Spider-Man: Brand New Day, Supergirl, The Odyssey, Obsession, Avatar Aang and The Devil's Mouth, with confirmed release windows and regional cautions.",
    publishedDate: "2026-08-03",
    updatedDate: "2026-12-03",
    category: "Streaming Guides",
    tags: ["where to watch", "2026 movies", "streaming guide", "digital release"],
    tmdbArtwork: { title: "Supergirl", year: 2026, movieId: 1081003 },
    coverImage: {
      src: 'https://image.tmdb.org/t/p/w1280/54KIfdTEzOliHDKx0OkzYGqAICx.jpg',
      alt: 'Supergirl (2026) film artwork, one of the six releases covered in this guide',
      caption: 'Supergirl film artwork via TMDB.',
      sourceUrl: 'https://www.themoviedb.org/movie/1081003-supergirl',
    },
    sources: [
      { title: "Sony Pictures: Spider-Man: Brand New Day", url: "https://www.sonypictures.com/movies/spidermanbrandnewday" },
      { title: "Sony Pictures CEEMA: regional digital retailers", url: "https://ceema.sonypictures.com/mena/movies/spider-man-brand-new-day" },
      { title: "Warner Bros. Discovery: HBO Max media releases", url: "https://press.wbd.com/us/brands/hbo-max/media-releases" },
      { title: "HBO Max: Supergirl title page", url: "https://www.hbomax.com/movie/c9f565d4-be87-4f55-8a5d-6fa138b41c8f" },
      { title: "Supergirl: official movie site", url: "https://www.supergirlmovie.com/" },
      { title: "Warner Bros. Entertainment: Supergirl available on digital (July 28, 2026)", url: "https://www.youtube.com/watch?v=KWhznSyr5zo" },
      { title: "Universal Pictures Home Entertainment: The Odyssey release announcement", url: "https://www.universalpicturesathome.com/press-release/the-odyssey-press-release" },
      { title: "Amazon: The Odyssey on Prime Video", url: "https://www.aboutamazon.com/news/entertainment/the-odyssey-christopher-nolan-prime-video" },
      { title: "Peacock: Obsession streaming debut (July 17, 2026)", url: "https://www.peacocktv.com/blog/obsession-on-peacock-everything-to-know" },
      { title: "Peacock: Obsession title page", url: "https://www.peacocktv.com/stream-movies/obsession" },
      { title: "What's on Netflix: Obsession US streaming date", url: "https://www.whats-on-netflix.com/news/obsession-netflix-release-date/" },
      { title: "UPI: Obsession starts streaming on Netflix", url: "https://www.upi.com/Entertainment_News/Movies/2026/11/17/obsession-streaming-netflix/1971794933502/" },
      { title: "Paramount Press Express: Avatar Aang release announcement", url: "https://www.paramountpressexpress.com/paramount-plus/shows/avatar-aang-the-last-airbender/releases/?view=113032-yip-yip-avatar-aang-the-last-airbender-premieres-july-25-globally-on-paramount" },
      { title: "Paramount+: Avatar Aang streaming guide", url: "https://www.paramountplus.com/sneak-peak/the-legend-of-aang-the-last-airbender-everything-you-need-to-know/" },
      { title: "Prime Video: The Devil's Mouth", url: "https://www.primevideo.com/detail/0STZE8PTP4X3KY6LTBU93B8OE1" }
    ],
  },
  {
    slug: "best-public-domain-horror-movies-free-legal",
    relatedMovieIds: [963, 964, 16093],
    title: "3 Horror Classics with Documented Public-Domain Histories in the US",
    description: "A careful guide to three classic horror films with documented US public-domain histories, Nigeria's separate copyright framework, and why the exact version matters.",
    publishedDate: "2026-08-03",
    updatedDate: "2026-12-03",
    category: "Film History",
    tags: ["public domain", "horror", "classic movies"],
    coverImage: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/The_Phantom_of_the_Opera_%281925%29.jpg',
      alt: 'Original 1925 theatrical poster for The Phantom of the Opera',
      caption: '1925 film poster by Universal Pictures. Wikimedia Commons identifies this file as public domain in the United States.',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Phantom_of_the_Opera_(1925).jpg',
      licenseName: 'Public domain (US)',
      licenseUrl: 'https://commons.wikimedia.org/wiki/File:The_Phantom_of_the_Opera_(1925).jpg#Licensing',
    },
    sources: [
      { title: "Library of Congress: Copyright Horror Stories (Night of the Living Dead)", url: "https://blogs.loc.gov/copyright/2020/10/copyright-horror-stories/" },
      { title: "Library of Congress: Night of the Living Dead copyright record", url: "https://www.loc.gov/item/91783945/" },
      { title: "Maryland State Library Resource Center: Public-domain movies and copyright basics", url: "https://www.slrc.info/research/guides/movie-public-performance-rights/public-domain-movies" },
      { title: "Library of Congress: The Phantom of the Opera (1925) record", url: "https://www.loc.gov/item/91732008/" },
      { title: "AFI Catalog: The Phantom of the Opera", url: "https://catalog.afi.com/Film/11345-THE-PHANTOM-OF-THE-OPERA?cxt=ymal" },
      { title: "Nigerian Copyright Commission: Copyright Act 2022", url: "https://www.copyright.gov.ng/CopyrightAct/CopyrightAct2023FinalPublication1.pdf" },
      { title: "Nigerian Copyright Commission: copyright duration FAQ", url: "https://www.eregistration.copyright.gov.ng/ncc/faq" },
      { title: "US Copyright Office: How to Investigate the Copyright Status of a Work", url: "https://www.copyright.gov/circs/circ22.pdf" },
      { title: "Library of Congress: public-domain film guidance", url: "https://ask.loc.gov/film-tv-video/faq/302791" }
    ],
  },
  {
    slug: "avengers-doomsday-release-date-cast-story",
    title: "Avengers: Doomsday (2026): Cast, Story, Box Office and Where to Watch",
    description: "A spoiler-free Avengers: Doomsday guide covering the cast, story, box office, critical reception, Nigerian cinemas and Disney+ release updates.",
    publishedDate: "2026-12-02",
    updatedDate: "2027-01-01",
    category: "Film & Entertainment",
    tags: ["avengers", "marvel", "avengers doomsday", "doctor doom", "superhero movies", "film analysis"],
    featureMovieId: 1003596,
    relatedMovieIds: [1003596],
    tmdbArtwork: { title: "Avengers: Doomsday", year: 2026, movieId: 1003596 },
    coverImage: {
      src: 'https://image.tmdb.org/t/p/w1280/6KDDoTq8Vq3HuQHULzuvPiCJbMI.jpg',
      alt: 'Avengers: Doomsday film backdrop',
      caption: 'Film artwork via TMDB.',
      sourceUrl: 'https://www.themoviedb.org/movie/1003596',
    },
    sources: [
      { title: "Disney: Avengers: Doomsday official film information", url: "https://movies.disney.com/avengers-doomsday" },
      { title: "Box Office Mojo: Avengers: Doomsday daily and worldwide box office", url: "https://www.boxofficemojo.com/release/rl2479981313/?sort=grossToDate" },
      { title: "Boxoffice Pro: New Year weekend preview and second-weekend results", url: "https://www.boxofficepro.com/weekend-preview-doomsday-to-ring-in-the-new-year-on-top/" },
      { title: "Boxoffice Pro: Christmas weekend performance", url: "https://www.boxofficepro.com/weekend-box-office-doomsday-delivers-a-very-green-christmas/" },
      { title: "Associated Press: Avengers leads Christmas weekend box office", url: "https://apnews.com/article/7b9788518b04a9642e8fc959bfa364e9" },
      { title: "Rotten Tomatoes: Avengers: Doomsday first reviews", url: "https://editorial.rottentomatoes.com/article/avengers-doomsday-first-reviews/" },
      { title: "Silverbird Cinemas: Avengers: Doomsday", url: "https://silverbirdcinemas.com/movie/avengers-doomsday/" },
      { title: "Starlight Cinemas: Avengers: Doomsday", url: "https://starlightcinemas.ng/movies/avengers-doomsday-1781542834" },
      { title: "Nile Cinemas: Avengers: Doomsday", url: "https://nilecinemas.com/movies/dd391c0e-e371-4176-b017-2d2ae5c874c2" },
      { title: "Tom's Guide: Disney+ release estimates", url: "https://www.tomsguide.com/entertainment/disney-plus/when-is-avengers-doomsday-streaming-on-disney-heres-our-best-guess" },
      { title: "The Independent: Holiday box office and Russo comments on the sequel", url: "https://www.the-independent.com/arts-entertainment/films/news/avengers-doomsday-box-office-jumanji-b3108901.html" }
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );
}

export function getRelatedPosts(currentSlug: string, limit = 6): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return [];
  return getAllPosts()
    .filter((post) => post.slug !== currentSlug)
    .map((post) => ({
      post,
      relevance: post.tags.reduce((score, tag) => score + (current.tags.includes(tag) ? 1 : 0), 0),
    }))
    .filter(({ relevance }) => relevance > 0)
    .sort((a, b) => b.relevance - a.relevance || new Date(b.post.publishedDate).getTime() - new Date(a.post.publishedDate).getTime())
    .slice(0, limit)
    .map(({ post }) => post);
}

export function getPostsForMovie(tmdbId: number): BlogPost[] {
  return getAllPosts().filter((post) => post.relatedMovieIds?.includes(tmdbId));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function slugifyArchiveLabel(value: string): string {
  return value.toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getCategories() {
  const counts = new Map<string, number>();
  for (const post of BLOG_POSTS) {
    if (post.category) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }
  return [...counts.entries()].map(([name, count]) => ({ name, slug: slugifyArchiveLabel(name), count })).sort((a, b) => a.name.localeCompare(b.name));
}

export function getTags() {
  const counts = new Map<string, number>();
  for (const post of BLOG_POSTS) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts.entries()].map(([name, count]) => ({ name, slug: slugifyArchiveLabel(name), count })).sort((a, b) => a.name.localeCompare(b.name));
}

export function getArchives() {
  const counts = new Map<string, number>();
  for (const post of BLOG_POSTS) {
    const date = new Date(post.publishedDate);
    const key = `${date.getUTCFullYear()}/${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts.entries()].map(([key, count]) => {
    const [year, month] = key.split('/');
    return { year, month, count };
  }).sort((a, b) => b.year.localeCompare(a.year) || b.month.localeCompare(a.month));
}
