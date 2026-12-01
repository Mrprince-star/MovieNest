// Blog post content lives here as plain data. No CMS needed for this scale.
// Each post is genuinely written for a specific search intent, not filler.
//
// IMPORTANT: if a paragraph string contains double quotes (e.g. HTML like
// class="foo"), wrap that string in backticks, not double quotes, or the
// build will break on the first embedded quote mark.

export type ArticleImage = {
  /** Local /public path or an approved remote image URL. */
  src: string;
  /** Describe the visible image; do not use the caption as alt text. */
  alt: string;
  caption?: string;
  creator?: string;
  sourceUrl?: string;
  licenseName?: string;
  licenseUrl?: string;
};

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  /** Optional editorial images displayed after this section's text. */
  images?: ArticleImage[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedDate: string; // ISO format
  updatedDate?: string; // ISO format; set only after a substantive editorial update
  /** Primary archive category. Tags remain available for related-article matching. */
  category?: string;
  tags: string[];
  sources?: { title: string; url: string }[];
  /** Preferred editorial cover image; TMDB remains a legacy fallback during migration. */
  coverImage?: ArticleImage;
  featureMovieId?: number;
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "michael-jackson-biopic-starz-streaming-date-billion-dollar-record",
    title: "Michael: Where to Stream the Biopic and How It Became a Billion-Dollar Hit",
    description: "Where to watch Michael (2026), what its box-office figures show, and why its record-breaking run matters.",
    publishedDate: "2026-08-04",
    updatedDate: "2026-12-01",
    category: "Film & Box Office",
    tags: ["where to watch", "biopic", "box office"],
    featureMovieId: 936075,
    sources: [
      { title: "STARZ — Michael", url: "https://www.starz.com/us/en/movies/michael-67321" },
      { title: "Box Office Mojo — Michael (2026) box office", url: "https://www.boxofficemojo.com/title/tt11378946/" },
      { title: "Box Office Mojo — Bohemian Rhapsody box office", url: "https://www.boxofficemojo.com/title/tt1727824/" },
      { title: "The Numbers — Michael (2026) box-office and home-entertainment data", url: "https://www.the-numbers.com/movie/Michael-%282026%29" },
      { title: "Tom's Guide — Michael's Starz streaming debut", url: "https://www.tomsguide.com/entertainment/movies/michael-makes-its-exclusive-streaming-debut-on-starz-today-heres-how-to-watch-it" }
    ],
    sections: [
      { paragraphs: [
        "Michael, Antoine Fuqua's biographical drama starring Jaafar Jackson as his uncle, moved from cinemas to home viewing in 2026. Its release story is now easier to explain because the theatrical, digital-rental and subscription-streaming stages have all begun. This guide separates those release windows from the film's box-office achievement."
      ] },
      { heading: "Where to watch Michael", paragraphs: [
        "In the United States, Michael made its subscription-streaming debut on STARZ on August 10, 2026. STARZ currently lists the film in its catalogue. The film was also released for digital purchase and rental on June 9, 2026, before its STARZ subscription debut.",
        "Those are US release details, not a promise that the same services or dates apply in Nigeria. Streaming rights are licensed territory by territory, and a title appearing on a US service page does not establish that it is available in another country. Check the catalogue and storefront shown in your own region before subscribing or paying to rent."
      ] },
      { heading: "How big was its box-office run?", paragraphs: [
        "As checked on December 1, 2026, Box Office Mojo lists Michael at $1,028,703,388 worldwide, including $372,303,388 in the United States and Canada and $656,400,000 internationally; its domestic opening was $97,206,874. The Numbers reports a lower worldwide total of $1,021,426,595, illustrating why a box-office figure should always be tied to its tracker and check date. For a like-for-like comparison within Box Office Mojo, Bohemian Rhapsody is listed at approximately $911.1 million worldwide. These are database estimates and reported grosses, not audited studio accounts.",
        "The distinction matters: the film's achievement is not simply that it earned a billion dollars. It converted a story centred on one globally recognised performer and an exceptionally familiar catalogue of songs into a major theatrical event across many markets. The international share of its reported gross is also substantial, showing that its audience was not confined to North America."
      ] },
      { heading: "A box-office record is not the same as a critical consensus", paragraphs: [
        "Commercial performance tells us how many people bought tickets; it does not settle questions about the film's historical accuracy, creative choices or treatment of the people around Michael Jackson. Audience scores and critic scores can also change as more ratings are submitted, so they should be dated whenever quoted. A useful discussion of Michael should keep those questions separate instead of treating its box-office success as proof that every creative decision was accepted."
      ] },
      { heading: "What to check before watching", paragraphs: [
        "If you are looking for the film at home, first decide whether you want a one-off digital rental or purchase, or a subscription service. Then confirm the exact title, price and territory on the retailer's own page. Our <a href='/movies/936075' class='text-gold hover:text-gold-light'>Michael movie page</a> brings together its cast and trailer information; it is not a substitute for checking a local licensed viewing service."
      ] }
    ]
  },
  {
    slug: "spider-man-brand-new-day-box-office-record-avengers-endgame",
    title: "Spider-Man: Brand New Day Beat Avengers: Endgame's Domestic Opening Record",
    description: "Sony reported a $360 million North American opening for Spider-Man: Brand New Day, narrowly passing Avengers: Endgame. Here is what the record does—and does not—mean.",
    publishedDate: "2026-08-04",
    updatedDate: "2026-12-01",
    category: "Film & Box Office",
    tags: ["box office", "spider-man", "news"],
    featureMovieId: 969681,
    sources: [
      { title: "Reuters — Spider-Man: Brand New Day domestic opening record", url: "https://www.reuters.com/lifestyle/spider-man-brand-new-day-opens-355-million-us-canada-2026-08-02/" },
      { title: "Sony Group — Spider-Man: Brand New Day box-office announcement", url: "https://www.sony.com/en/SonyInfo/blog/2026/08/04/" },
      { title: "Associated Press — final North American opening-weekend report", url: "https://apnews.com/article/40c065a34256c04f9b977eba64ad6d50" },
      { title: "Box Office Mojo — Avengers: Endgame", url: "https://www.boxofficemojo.com/title/tt4154796/" },
      { title: "Sony Pictures — Spider-Man: Brand New Day", url: "https://www.sonypictures.com/movies/spidermanbrandnewday" }
    ],
    sections: [
      { paragraphs: [
        "Spider-Man: Brand New Day did something no film had managed since Avengers: Endgame: it took the top spot for the biggest domestic opening weekend in the United States and Canada. Sony's August 4, 2026 corporate update reported a $360 million North American debut and $932 million worldwide opening. The important detail is the word domestic: this was not a claim that Spider-Man had beaten Endgame's global opening record."
      ] },
      { heading: "The record, with the estimates kept in context", paragraphs: [
        "The Associated Press initially reported Sony's estimate of roughly $355 million in North America and $927 million worldwide. After stronger Sunday sales, Sony's later announcement put the domestic opening at $360 million and the worldwide opening at $932 million. Endgame's domestic opening was $357,115,007, according to Box Office Mojo. On the studio's later figures, Brand New Day passed that benchmark by only a few million dollars.",
        "That small margin is why it is worth keeping the source and reporting date beside a box-office number. Weekend estimates are revised as cinemas report final ticket sales. Repeating an early estimate as if it were the final figure can make an otherwise accurate article misleading."
      ] },
      { heading: "It did not beat Endgame's global opening", paragraphs: [
        "Sony's reported $932 million worldwide opening was enormous, but Endgame's worldwide opening remained higher. The domestic record and the global record are different rankings, measured across different markets and release schedules. A headline that says Spider-Man beat Endgame without naming the category leaves readers with the wrong impression.",
        "The result is still a significant milestone for Sony and the Spider-Man franchise. It shows the continued ability of a familiar character, a large-scale theatrical release and a coordinated international launch to draw audiences at the same time. It does not, by itself, prove that every superhero film will perform similarly or that the wider cinema market has permanently recovered."
      ] },
      { heading: "Where to watch it at home", paragraphs: [
        "Sony's official film page now lists Spider-Man: Brand New Day as available to watch at home through digital retailers, including Apple TV, Prime Video, Fandango and Sony Pictures Core. Sony announced October 6, 2026 as its digital home-entertainment date. Storefronts and prices vary by country, so check the retailer in your region rather than assuming a US listing is available in Nigeria.",
        "For cast, synopsis and trailer details, visit our <a href='/movies/969681' class='text-gold hover:text-gold-light'>Spider-Man: Brand New Day movie page</a>. For the separate home-viewing guide, see <a href='/blog/where-to-watch-spider-man-brand-new-day-supergirl-2026' class='text-gold hover:text-gold-light'>where to watch Spider-Man: Brand New Day and Supergirl</a>."
      ] }
    ]
  },
  {
    slug: "where-to-watch-the-odyssey-obsession-avatar-aang-devils-mouth-2026",
    title: "Where to Watch The Odyssey, Obsession, Avatar Aang and The Devil's Mouth",
    description: "A refreshed guide to the official home-viewing options for four 2026 releases, with a reminder that streaming catalogues differ by country.",
    publishedDate: "2026-08-03",
    updatedDate: "2026-12-01",
    category: "Streaming Guides",
    tags: ["where to watch", "2026 movies", "streaming guide"],
    featureMovieId: 1368337,
    sources: [
      { title: "Universal Pictures Home Entertainment — The Odyssey release announcement", url: "https://www.universalpicturesathome.com/press-release/the-odyssey-press-release" },
      { title: "Amazon — The Odyssey on Prime Video", url: "https://www.aboutamazon.com/news/entertainment/the-odyssey-christopher-nolan-prime-video" },
      { title: "Peacock — Obsession", url: "https://www.peacocktv.com/stream-movies/obsession" },
      { title: "What's on Netflix — Obsession US streaming date", url: "https://www.whats-on-netflix.com/news/obsession-netflix-release-date/" },
      { title: "Paramount Press Express — Avatar Aang release announcement", url: "https://www.paramountpressexpress.com/paramount-plus/shows/avatar-aang-the-last-airbender/releases/?view=113032-yip-yip-avatar-aang-the-last-airbender-premieres-july-25-globally-on-paramount" },
      { title: "Prime Video — The Devil's Mouth", url: "https://www.primevideo.com/detail/0STZE8PTP4X3KY6LTBU93B8OE1" }
    ],
    sections: [
      { paragraphs: [
        "The home-viewing picture for these four films has changed since this guide was first published in August. The Odyssey has moved to digital purchase, while Obsession and Avatar Aang have official streaming listings and The Devil's Mouth has a Prime Video listing. The services named below are based on the distributors' or platforms' current US-facing information unless a different territory is stated."
      ] },
      { heading: "The Odyssey", paragraphs: [
        "Universal announced that Christopher Nolan's The Odyssey became available to buy on digital platforms on November 17, 2026, with 4K Ultra HD and Blu-ray arriving on the same date. Amazon also announced a November 17 Prime Video purchase release. This is a digital purchase window, not confirmation that the film is included with a standard Prime subscription.",
        "Universal's announcement said the digital release would arrive months before subscription streaming services. It did not give a subscription-streaming date. Treat claims about a future subscription debut as estimates until Universal or the relevant service announces one."
      ] },
      { heading: "Obsession", paragraphs: [
        "Peacock currently lists Curry Barker's Obsession as streaming on its service. The film's US theatrical release was May 15, 2026. What's on Netflix reported that Netflix announced a US streaming debut for November 17, 2026; that Netflix window is territory-specific and should not be assumed to apply in Nigeria or elsewhere.",
        "If you are outside the United States, check your local Netflix and other licensed services. A US release announcement does not establish the rights holder's plans for every country."
      ] },
      { heading: "Avatar Aang: The Last Airbender", paragraphs: [
        "Paramount announced that Avatar Aang: The Last Airbender premiered globally on Paramount+ on July 25, 2026. Paramount's own streaming guide confirms that the animated film is available to Paramount+ subscribers. Availability still depends on the service operating in your country and the catalogue offered there."
      ] },
      { heading: "The Devil's Mouth", paragraphs: [
        "Prime Video currently has a listing for The Devil's Mouth, the 2026 survival-horror film about a group exploring a cave system in Thailand. The listing confirms the title and its film details, but the viewing options shown can vary by location and account. Open the Prime Video page while signed in from your region to see whether it is included with a subscription, available to rent, or available to buy."
      ] },
      { heading: "A quick way to avoid misleading streaming information", paragraphs: [
        "Before publishing or relying on a streaming date, check three things: whether the announcement is for digital purchase or subscription streaming, which country it covers, and whether the platform currently lists the film in that country. These are separate questions. A title can be available to buy without being included in a subscription, and a US streaming date may not match the Nigerian release window.",
        "You can find cast and trailer information on our <a href='/movies/1368337' class='text-gold hover:text-gold-light'>The Odyssey page</a> and browse more titles through our <a href='/genres/27' class='text-gold hover:text-gold-light'>horror collection</a>."
      ] }
    ]
  },
  {
    slug: "where-to-watch-spider-man-brand-new-day-supergirl-2026",
    title: "Where to Watch Spider-Man: Brand New Day and Supergirl at Home",
    description: "Both 2026 superhero films have moved beyond their opening theatrical windows. Here are the officially announced digital options and the regional availability caveats.",
    publishedDate: "2026-08-03",
    updatedDate: "2026-12-01",
    category: "Streaming Guides",
    tags: ["where to watch", "2026 movies", "streaming guide"],
    featureMovieId: 969681,
    sources: [
      { title: "Sony Pictures — Spider-Man: Brand New Day", url: "https://www.sonypictures.com/movies/spidermanbrandnewday" },
      { title: "Sony Pictures CEEMA — regional digital retailers", url: "https://ceema.sonypictures.com/mena/movies/spider-man-brand-new-day" },
      { title: "Supergirl — official movie site", url: "https://www.supergirlmovie.com/" },
      { title: "Warner Bros. Entertainment — Supergirl available on digital (July 28, 2026)", url: "https://www.youtube.com/watch?v=KWhznSyr5zo" }
    ],
    sections: [
      { paragraphs: [
        "Spider-Man: Brand New Day and Supergirl have both moved beyond their initial cinema-only windows. As of December 1, 2026, official studio pages list both films for home viewing through digital retailers. This guide focuses on confirmed digital availability rather than guessing at subscription-streaming dates."
      ] },
      { heading: "Spider-Man: Brand New Day", paragraphs: [
        "Sony announced October 6, 2026 as the digital home-entertainment date for Spider-Man: Brand New Day. Sony's current US film page lists Apple TV, Prime Video, Fandango and Sony Pictures Core among the digital retailers. Sony's CEEMA page also lists regional services for parts of the Middle East and Africa, including Starzplay and other local providers.",
        "The retailer list is not identical in every country. In Nigeria, open the relevant storefront and confirm the title is available in your account region before paying. The existence of a US listing does not guarantee the same catalogue or price in Nigeria.",
        "For the film's cast and trailer, see our <a href='/movies/969681' class='text-gold hover:text-gold-light'>Spider-Man: Brand New Day movie page</a>. You can also read our <a href='/blog/spider-man-brand-new-day-box-office-record-avengers-endgame' class='text-gold hover:text-gold-light'>report on its domestic opening-weekend record</a>."
      ] },
      { heading: "Supergirl (2026)", paragraphs: [
        "Supergirl, directed by Craig Gillespie and starring Milly Alcock, opened in North American cinemas on June 26, 2026. Warner Bros. announced a North American digital release for July 28, followed by 4K UHD, Blu-ray and DVD on September 8. The official Supergirl movie site now labels the film as available on digital.",
        "That confirms a digital home-viewing window; it does not mean the film is included with a subscription to HBO Max or another service in every territory. The official movie site does not provide a universal subscription-streaming date. Check the digital retailers available in your country for current purchase or rental options.",
        "You can also visit our <a href='/movies/1081003' class='text-gold hover:text-gold-light'>Supergirl movie page</a> for cast and trailer information."
      ] },
      { heading: "Digital release is not the same as subscription streaming", paragraphs: [
        "A digital release usually means a customer can rent or buy a title from a participating store. Subscription streaming means the film is included in a service's catalogue for eligible subscribers. Studios often announce those windows separately, and international licensing can create different dates in different markets.",
        "For that reason, we avoid publishing an unconfirmed Netflix or HBO Max date as fact. If a studio or service announces a confirmed subscription date for your region, the guide can be updated with that specific information."
      ] }
    ]
  },
  {
    slug: "best-public-domain-horror-movies-free-legal",
    title: "3 Horror Classics with Documented Public-Domain Histories in the US",
    description: "A careful guide to three classic horror films with documented US public-domain histories, and why the exact version and country still matter.",
    publishedDate: "2026-08-03",
    updatedDate: "2026-12-01",
    category: "Film History",
    tags: ["public domain", "horror", "classic movies"],
    featureMovieId: 963,
    sources: [
      { title: "Library of Congress — Copyright Horror Stories (Night of the Living Dead)", url: "https://blogs.loc.gov/copyright/2020/10/copyright-horror-stories/" },
      { title: "Library of Congress — Night of the Living Dead copyright record", url: "https://www.loc.gov/item/91783945/" },
      { title: "Maryland State Library Resource Center — Public-domain movies and copyright basics", url: "https://www.slrc.info/research/guides/movie-public-performance-rights/public-domain-movies" },
      { title: "Library of Congress — The Phantom of the Opera (1925) record", url: "https://www.loc.gov/item/91732008/" },
      { title: "AFI Catalog — The Phantom of the Opera", url: "https://catalog.afi.com/Film/11345-THE-PHANTOM-OF-THE-OPERA?cxt=ymal" },
      { title: "US Copyright Office — How to Investigate the Copyright Status of a Work", url: "https://www.copyright.gov/circs/circ22.pdf" },
      { title: "Library of Congress — public-domain film guidance", url: "https://ask.loc.gov/film-tv-video/faq/302791" }
    ],
    sections: [
      { paragraphs: [
        "Old horror films are often described online as free to download, but that phrase can hide several different legal questions. This guide focuses on three films with documented public-domain histories under United States copyright law. It is not legal clearance for MovieNest to host or distribute a particular file, and a US conclusion does not automatically settle the law in Nigeria or any other country.",
        "A film can also contain several rights layers. The original picture, a newly recorded soundtrack, translated intertitles, colourisation, commentary and a modern restoration may not all have the same status. An archive's public-domain label is a useful lead to investigate, not a court ruling or a substitute for checking the exact copy."
      ] },
      { heading: "1. Night of the Living Dead (1968)", paragraphs: [
        "The Library of Congress explains that a production error left the film's new title card without the copyright notice required under the US law in force at the time. The Copyright Office's record for the original black-and-white film notes that its registration was cancelled because it had been published before 1978 without a notice. This is a documented reason for the original version's US public-domain status.",
        "Do not assume every version is free to reuse. The Library of Congress record separately identifies later colourised versions with their own copyright registrations. If you are assessing a copy, make sure it is the original black-and-white film and not a later altered edition. See our <a href='/movies/963' class='text-gold hover:text-gold-light'>Night of the Living Dead page</a> for the film overview."
      ] },
      { heading: "2. Carnival of Souls (1962)", paragraphs: [
        "The Maryland State Library Resource Center identifies Carnival of Souls as a US public-domain film and explains that it was released without a valid copyright notice. That is a different route from the expiry of an old copyright term: under the law then in force, a missing or defective notice could cause a published film to lose protection. The film is best known for its eerie atmosphere, sparse dialogue and ghostly imagery.",
        "This conclusion concerns the original film's US status. A later release may contain a new score, restoration work, subtitles or other additions that have separate rights. Check the edition rather than relying on the title alone."
      ] },
      { heading: "3. The Phantom of the Opera (1925)", paragraphs: [
        "The Library of Congress records the 1925 Lon Chaney film as a United States production distributed by Universal Pictures. Its original 1925 film copyright term has now expired under the US term rules for older published works. The AFI Catalog records the original 1925 release and distinguishes it from the later 1929 re-edited version.",
        "The version matters here too. The Library of Congress record identifies a 1984 revised edition with a newly added musical score and its own registration. A public-domain conclusion about the original silent film should not be treated as permission to copy every later presentation or soundtrack."
      ] },
      { heading: "Why the country and the exact copy matter", paragraphs: [
        "The US Copyright Office explains that copyright status depends on publication history, authorship, notice and other facts. The Library of Congress says it does not maintain a definitive list of public-domain films and recommends checking Copyright Office records when a particular title's status matters. Historic rules about missing notices and renewal deadlines apply only in the circumstances specified by the law; they should not be applied automatically to every old film.",
        "MovieNest is operated from Nigeria, so a US-only conclusion is not enough to establish that a file can safely be hosted or distributed from our site. Before adding a downloadable copy, the exact film version, soundtrack, restoration, source licence and applicable Nigerian rights position need to be checked. We do not promise that every copy labelled public domain online is safe to download, redistribute or monetise.",
        "For more recent horror releases, browse our <a href='/genres/27' class='text-gold hover:text-gold-light'>horror genre page</a>."
      ] }
    ]
  }
];

export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) =>
      new Date(b.publishedDate).getTime() -
      new Date(a.publishedDate).getTime()
  );
}

export function getRelatedPosts(currentSlug: string, limit = 6): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return [];

  return getAllPosts()
    .filter((post) => post.slug !== currentSlug)
    .map((post) => ({
      post,
      relevance: post.tags.reduce(
        (score, tag) => score + (current.tags.includes(tag) ? 1 : 0),
        0
      ),
    }))
    .filter(({ relevance }) => relevance > 0)
    .sort(
      (a, b) =>
        b.relevance - a.relevance ||
        new Date(b.post.publishedDate).getTime() - new Date(a.post.publishedDate).getTime()
    )
    .slice(0, limit)
    .map(({ post }) => post);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
