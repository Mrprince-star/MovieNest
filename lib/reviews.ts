// Original written content for public-domain catalog titles.
// Keyed by TMDB movie ID (matches entries in lib/catalog.ts).
// This is genuine site-original analysis + FAQ content, distinct from
// TMDB's synopsis. The goal is unique, citable content search engines
// and AI answer engines can actually surface, rather than duplicated
// third-party metadata.

export type ReviewEntry = {
  sources: { title: string; url: string }[];
  review: string[]; // paragraphs
  faqs: { question: string; answer: string }[];
};

export const REVIEWS: Record<number, ReviewEntry> = {
  // Nosferatu (1922)
  426: {
    sources: [{"title":"Florence Stoker and Nosferatu, Bram Stoker Estate","url":"https://www.bramstokerestate.com/resources/discoveries/nosferatu-case"},{"title":"Copyright Horror Stories, Library of Congress","url":"https://blogs.loc.gov/copyright/2020/10/copyright-horror-stories/"}],
    review: [
      "Nosferatu has an unusual legal history that is almost as interesting as the film itself. German studio Prana Film adapted Bram Stoker's Dracula without securing the rights, renaming the count \"Orlok\" and shifting a few plot details in a doomed attempt to dodge a lawsuit. Stoker's widow sued anyway, won, and a court ordered every copy destroyed. At least one copy survived and later resurfaced in the United States. The original 1922 film is generally treated as public domain in the United States, although that does not mean every restoration or added soundtrack is free of separate rights. Its survival after the German court's destruction order is part of the film's unusual history.",
      "Visually, it's still startling more than a century later. Director F.W. Murnau leaned on expressionist shadow-play rather than makeup or special effects. Count Orlok's silhouette climbing a staircase is one of the most copied images in horror cinema, referenced everywhere from Salem's Lot to SpongeBob. If you've only seen modern vampire films, this is the blueprint they're all quietly borrowing from.",
    ],
    faqs: [
      {
        question: "Is Nosferatu (1922) really public domain and legal to download?",
        answer:
          "The original 1922 film is generally treated as public domain in the United States, but its legal history is unusual. The Library of Congress explains that Dracula itself was public domain in the United States because required copies had not been deposited with the Copyright Office, which shaped the US legal context around the film. This does not clear later restorations, soundtracks, intertitles or every archive upload, and it does not establish the law in Nigeria. Check the exact file and applicable law before downloading or reusing it.",
      },
      {
        question: "Is Nosferatu the same story as Dracula?",
        answer:
          "It's an unauthorized adaptation of Stoker's Dracula with the character names and some plot points changed. Count Dracula becomes Count Orlok, for example, after the studio failed to secure the rights.",
      },
      {
        question: "Why did the film almost get completely destroyed?",
        answer:
          "A court ordered all prints destroyed after Bram Stoker's widow successfully sued for copyright infringement. Only a small number of copies that had already been distributed abroad survived.",
      },
    ],
  },

  // Metropolis (1927)
  738: {
    sources: [{"title":"Metropolis restoration, Berlinale","url":"https://www.berlinale.de/en/2010/programme/20105927.html"},{"title":"Notices of Restored Copyrights, U.S. Copyright Office","url":"https://www.copyright.gov/gatt.html"}],
    review: [
      "Metropolis is where modern science fiction cinema really begins. Fritz Lang built an entire vertical city, with workers toiling underground and the wealthy living in towers above. He used it to argue about industrialization and class inequality nearly a century before those became blockbuster themes. The robot Maria, gleaming and unsettling, remains one of the most imitated designs in film; you can trace a direct line from her to C-3PO and beyond.",
      "The version you'll find today usually isn't the original cut. Metropolis was heavily trimmed after its 1927 premiere, and large chunks were considered lost for decades. That changed when a damaged print turned up in a museum in Buenos Aires in 2008, restoring about 25 minutes previously thought gone forever. So depending on which restoration you watch, the runtime and some scenes will differ; that's not an error, it's film history still being pieced back together.",
    ],
    faqs: [
      {
        question: "Is Metropolis actually free and legal to watch or download?",
        answer:
          "The Library of Congress explains that Metropolis' US copyright was restored in 1996 under the Uruguay Round Agreements Act after an earlier lapse. The original 1927 film entered the public domain again in the United States on January 1, 2023, when its 95-year term expired. New material in later editions, including some intertitles or music, can have separate rights. This US status does not establish the position in Nigeria or clear a particular archive file for reuse.",
      },
      {
        question: "Why do different versions of Metropolis have different lengths?",
        answer:
          "The film was cut down after its original release and large sections were lost for decades. A near-complete print discovered in Argentina in 2008 restored about 25 minutes, so restorations released before and after that discovery vary in length.",
      },
      {
        question: "Why is Metropolis considered important today?",
        answer:
          "It's widely credited as one of the first major science-fiction films and a huge influence on the visual language of the genre. Its city design and robot character have been referenced in countless later films.",
      },
    ],
  },

  // Night of the Living Dead (1968)
  963: {
    sources: [{"title":"Night of the Living Dead, Library of Congress item record","url":"https://www.loc.gov/item/91783945/night-of-the-living-dead-1968/"},{"title":"Night of the Living Dead, National Film Registry essay","url":"https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/"}],
    review: [
      "Night of the Living Dead has an unusual US copyright history. The Library of Congress records that the original black-and-white version's copyright registration was cancelled because it was published before 1978 without a copyright notice. That explains why the original is generally treated as public domain in the United States. Later colorized versions have separate registrations, so the distinction matters when identifying a specific copy.",
      "The film helped establish the modern zombie movie as audiences now recognise it. Its combination of a besieged group, escalating distrust and relentless undead attackers became a template that later horror filmmakers repeatedly revisited. Made on a shoestring budget in black and white, it has also been read by critics as commentary on the social tensions of its era, though Romero was cautious about confirming intentional messaging. Watch it for grainy, low-budget dread rather than gore. Its power lies in atmosphere and pacing, not spectacle.",
    ],
    faqs: [
      {
        question: "Why is Night of the Living Dead public domain?",
        answer:
          "The Library of Congress records that the original black-and-white film's US copyright registration was cancelled because it was published before 1978 without a copyright notice. The same record identifies later colorized versions with separate registrations. This is a US-specific history, not a clearance of every version or every country.",
      },
      {
        question: "Is it really free and legal to watch or download?",
        answer:
          "The original black-and-white film is treated as public domain in the United States following the notice issue recorded by the Library of Congress. Later colorized versions have separate registrations. This does not establish rights in Nigeria or confirm that every online copy can be downloaded, redistributed or reused.",
      },
      {
        question: "Did this movie invent the modern zombie genre?",
        answer:
          "It's widely credited as the film that established the modern conventions of zombie horror, with slow-moving, flesh-eating undead that most zombie media since has built on.",
      },
    ],
  },

  // His Girl Friday (1940)
  3085: {
    sources: [{"title":"His Girl Friday, Turner Classic Movies","url":"https://www.tcm.com/articles/88198/his-girl-friday"},{"title":"Copyright and the public domain, scholarly essay","url":"https://atrip.org/wp-content/uploads/2020/09/ATRIP-essay-3rd-copyright.pdf#page=11"}],
    review: [
      "His Girl Friday moves faster than almost any comedy made before or since. Director Howard Hawks had his actors overlap their dialogue on purpose, cutting people off mid sentence the way real conversations actually work, and the effect is still startling nearly ninety years later. The film reworks the play The Front Page by turning the lead reporter character into a woman, Hildy Johnson, which sharpens every scene into a tug of war between her ex husband editor and her new fiance.",
      "It also happens to be public domain for a fairly mundane reason. Studios at the time had to actively file paperwork to renew a film's copyright after a set number of years, and this one simply was not renewed, sending a genuine A list studio comedy into the public domain decades before most people expect that to happen.",
    ],
    faqs: [
      {
        question: "Is His Girl Friday really public domain and free to watch?",
        answer:
          "Historical US public-domain references commonly describe the original film as having lost protection after its copyright was not renewed under the law then in force. That does not establish the status of every restoration, soundtrack or upload, or the law in Nigeria. Check the exact copy and applicable law before downloading or reusing it.",
      },
      {
        question: "Why does everyone talk so fast in this movie?",
        answer:
          "Director Howard Hawks deliberately had actors overlap and talk over each other to make the dialogue feel more natural and rapid, a technique that became one of the film's most famous trademarks.",
      },
      {
        question: "Is His Girl Friday based on a real play?",
        answer:
          "Yes, it's adapted from the 1928 stage play The Front Page, with the major change of turning the lead reporter role into a woman for this version.",
      },
    ],
  },

  // Charade (1963)
  4808: {
    sources: [{"title":"Charade, National Film Registry essay","url":"https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/"},{"title":"The Greatest Films Never Seen, copyright discussion of Charade","url":"https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/42/64/85/2020426485/2020426485.pdf#page=109"}],
    review: [
      "Charade is often called the best Hitchcock movie Alfred Hitchcock never actually made. It stars Cary Grant and Audrey Hepburn in a Paris set story that slides between comedy, romance, and genuine thriller tension, with a plot involving stolen money and a rotating cast of suspicious characters that keeps you guessing who to trust until the end.",
      "What makes its public domain status notable is that this is a much glossier, later studio film than most public domain titles. Its original US copyright notice omitted the required word or symbol, a defect that caused the original film to enter the public domain in the United States. That conclusion does not automatically clear later editions, sound recordings or rights in other countries.",
    ],
    faqs: [
      {
        question: "Is Charade really public domain and legal to download?",
        answer:
          "Research on the film's original US release documents a defective copyright notice, which resulted in the original film entering the public domain in the United States. That does not automatically clear later editions, sound recordings or every country's rights. Check the exact version before downloading or reusing it.",
      },
      {
        question: "Why did such a big studio film end up public domain?",
        answer:
          "A technical mistake in how the copyright notice was printed on early prints invalidated the copyright under the rules in place in 1963, something that would not happen under today's copyright law.",
      },
      {
        question: "Is Charade connected to Alfred Hitchcock?",
        answer:
          "Not officially. It was directed by Stanley Donen, but its blend of romance, comedy, and suspense is so similar to Hitchcock's style that critics have nicknamed it his best uncredited film.",
      },
    ],
  },

  // The General (1926)
  961: {
    sources: [{"title":"The General, Library of Congress item record","url":"https://www.loc.gov/item/90716884/"},{"title":"The General, National Film Registry essay","url":"https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/"}],
    review: [
      "The General is widely considered Buster Keaton's masterpiece, and by many critics one of the greatest films ever made, full stop. Keaton performed his own stunts, including sequences involving a full sized moving train, with no special effects trickery, which is part of why the physical comedy still holds up as genuinely impressive rather than dated.",
      "It's loosely based on a real Civil War era locomotive chase, and while it did not do well on its initial release, its reputation has only grown over the decades. The original film is commonly listed as public domain in US references. That status should not be assumed for every later edition or for every country.",
    ],
    faqs: [
      {
        question: "Is The General really public domain?",
        answer:
          "The original film is commonly listed as public domain in US film references, but MovieNest has not independently verified the rights in the specific Internet Archive upload linked here. Rights can differ by country and edition. Check the exact copy and applicable law before downloading, sharing or reusing it.",
      },
      {
        question: "Did Buster Keaton really do his own stunts?",
        answer:
          "Yes, including dangerous sequences involving a full sized train, without stunt doubles or the special effects techniques available to filmmakers today.",
      },
      {
        question: "Is The General based on a true story?",
        answer:
          "It's loosely inspired by a real Civil War era train chase known as the Great Locomotive Chase, though the film takes significant creative liberties with the actual events.",
      },
    ],
  },

  // Detour (1945)
  20367: {
    sources: [{"title":"Detour, National Film Registry essay","url":"https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/"},{"title":"Detour, Library of Congress National Film Registry listing","url":"https://www.loc.gov/programs/national-film-preservation-board/film-registry/complete-national-film-registry-listing/"}],
    review: [
      "Detour is proof that a great film does not need a real budget. Shot in about six days on threadbare sets, it tells a bleak, paranoid story of a hitchhiker whose road trip spirals into a nightmare of bad luck and worse decisions. Critic Roger Ebert included it in his Great Movies collection specifically because of how much genuine dread it manages to create despite its obvious limitations.",
      "Ann Savage's performance as Vera is the film's most talked about element, a genuinely unsettling presence that elevates the material well beyond its budget. Like many films from this era, its copyright was not properly renewed, which is why US copyright references commonly identify the original film as public domain. Later editions and other countries can raise separate rights questions.",
    ],
    faqs: [
      {
        question: "Is Detour public domain and free to watch?",
        answer:
          "The original film is commonly listed as public domain in US film references, but MovieNest has not independently verified the rights in the specific Internet Archive upload linked here. Rights can differ by country and edition. Check the exact copy and applicable law before downloading, sharing or reusing it.",
      },
      {
        question: "Why does this film look so rough technically?",
        answer:
          "It was made on an extremely small budget in about six days, with sparse sets and limited production value, which was typical for low budget films of this era known as B pictures.",
      },
      {
        question: "Is Detour worth watching despite its low budget?",
        answer:
          "Many film critics and historians consider it one of the best examples of film noir precisely because of how much tension it creates despite its limitations, and it has been preserved in the US National Film Registry.",
      },
    ],
  },

  // A Trip to the Moon (1902)
  775: {
    sources: [{"title":"A Trip to the Moon, Museum of Modern Art","url":"https://www.moma.org/collection/works/302639"},{"title":"A Trip to the Moon restoration history, Festival de Cannes","url":"https://www.festival-cannes.com/en/2011/a-trip-to-the-moon-a-return-journey/"}],
    review: [
      "A Trip to the Moon is where science fiction cinema effectively begins. Made by French filmmaker Georges Melies in 1902, its image of a rocket landing in the eye of a very unhappy looking moon face is one of the most reproduced images in all of film history, recognizable even to people who have never seen the actual film.",
      "At around 13 to 16 minutes depending on the print, it is a quick watch, but a genuinely important one. Melies pioneered many of the special effects techniques, like stop motion substitution and hand painted color, that filmmakers would build on for decades. Its public domain status comes simply from its age, films from this era predate modern copyright terms entirely.",
    ],
    faqs: [
      {
        question: "Is A Trip to the Moon public domain?",
        answer:
          "The 1902 original is in the public domain in the United States due to its age. That statement does not automatically clear later restorations, hand-coloured versions, soundtracks or other additions, and it does not settle the law in every country. Check the exact version before downloading or reusing it.",
      },
      {
        question: "How long is A Trip to the Moon?",
        answer:
          "It runs approximately 13 to 16 minutes depending on the specific print and frame rate used, making it a quick watch compared to feature length films.",
      },
      {
        question: "Why is this film historically important?",
        answer:
          "It's widely regarded as one of the first true science fiction films and pioneered special effects techniques, like stop motion substitution, that influenced decades of filmmaking after it.",
      },
    ],
  },

  // The Phantom of the Opera (1925)
  964: {
    sources: [{"title":"The Phantom of the Opera, National Film Registry essay","url":"https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/"},{"title":"The Phantom of the Opera, Library of Congress item record","url":"https://www.loc.gov/item/91732008/"}],
    review: [
      "The 1925 Phantom of the Opera is best remembered today for one thing above all else, Lon Chaney's makeup. Chaney designed and applied his own ghoulish transformation and kept it a closely guarded secret, reportedly even from the studio, so that the film's unmasking scene genuinely shocked audiences at its premiere in a way that's hard to recreate now that the image is so widely known.",
      "Based on Gaston Leroux's novel, it predates the famous stage musical by decades and tells a considerably darker, more horror focused version of the story. The original 1925 film is in the public domain in the United States after its original US copyright term expired. Later versions with added material, including new scores or edits, can have separate rights. This does not establish the position in Nigeria or clear a particular archive file for reuse.",
    ],
    faqs: [
      {
        question: "Is this Phantom of the Opera public domain?",
        answer:
          "The original 1925 film is in the public domain in the United States after its original US copyright term expired. Later versions with added material, including new scores or edits, can have separate rights. This does not establish the position in Nigeria or clear a particular archive file for reuse.",
      },
      {
        question: "Is this the same story as the famous musical?",
        answer:
          "It's based on the same original novel by Gaston Leroux, but this 1925 silent film predates Andrew Lloyd Webber's musical by decades and takes a darker, more straightforwardly horror focused approach to the story.",
      },
      {
        question: "Why is Lon Chaney's makeup in this film so famous?",
        answer:
          "Chaney designed and applied the makeup himself and kept the full look secret before release, so the reveal genuinely shocked 1925 audiences and became one of the most iconic moments in silent horror cinema.",
      },
    ],
  },
};

export function getReview(tmdbId: number): ReviewEntry | null {
  return REVIEWS[tmdbId] ?? null;
}
