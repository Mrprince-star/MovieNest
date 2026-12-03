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
      "Nosferatu has an unusual legal history that is almost as interesting as the film itself. German studio Prana Film adapted Bram Stoker's Dracula without securing the rights, renaming the count \"Orlok\" and shifting a few plot details in a doomed attempt to avoid the rights dispute. Stoker's widow pursued legal action in Germany, and the court ordered the destruction of the infringing prints. Copies survived outside the reach of that order, allowing the film to circulate and eventually become a landmark of silent horror. The original 1922 film is generally treated as public domain in the United States, although that does not mean every restoration or added soundtrack is free of separate rights. Its survival after the court order is part of the film's unusual history.",
      "Visually, it remains startling more than a century later. Director F.W. Murnau uses distorted spaces, stark compositions and expressive shadows to make the landscape feel as threatening as the vampire. Max Schreck's Orlok is not a romantic outsider or a charming aristocrat. His rigid posture, elongated features and unsettling stillness make him seem closer to a disease spreading through the town than a conventional villain. The famous shadow moving up the staircase works because the film has already taught us to fear what is only partly visible. Its influence is easy to recognise, but the original is worth watching for its own visual rhythm rather than only as a collection of images later horror films borrowed.
      "\"The film's use of Ellen is also worth considering. She is not simply waiting to be rescued: the story gives her a decisive role in understanding the vampire's weakness and choosing how to confront him. The ending turns the familiar vampire narrative into a story about sacrifice and the vulnerability of a community. Modern viewers may find some of the acting and intertitle conventions distant, but the images communicate mood with remarkable economy. The film's strongest sequences often depend on composition and movement rather than dialogue.\"",
      "\"For a first viewing, pay attention to the contrast between Orlok's rigid movements and the ordinary rhythms of the town. The vampire seems to bring a different visual world into every room he enters. That contrast is part of why the film still feels disturbing even when its effects are visibly from the silent era. It is a more expressionist, fatalistic vampire story than many later adaptations, and its influence should not obscure its distinctive identity.\"",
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
      "Metropolis is one of the foundational works of cinematic science fiction. Fritz Lang builds a vertical city in which workers toil underground while the wealthy enjoy the towers above. The architecture is not merely spectacle: it turns class division into something the audience can see in every frame. The film's machines, crowds and monumental buildings give the city a scale that still feels ambitious. Its treatment of social conflict can be criticised for resolving complex political tensions through a simplified moral idea, but that tension is part of what makes the film interesting to discuss rather than simply admire.",
      "The version available today is not always identical to the 1927 premiere cut. Metropolis was shortened after its initial release, and substantial footage was considered lost for decades. A damaged 16mm reduction print discovered in Buenos Aires in 2008 restored much of the missing material, although the recovered footage was visibly damaged and required careful reconstruction. This history explains why editions differ in running time, image quality and musical accompaniment. It is worth checking which restoration a platform is showing, because the edition affects how clearly the story's parallel plotlines and character motivations can be followed.
      "\"The film's central idea is expressed through its famous mediator message, but the simplicity of that conclusion can feel less persuasive than the complexity of the world Lang has created. The workers' suffering is shown with extraordinary visual force, while the proposed reconciliation does not fully explore the structural causes of their exploitation. This makes Metropolis especially rewarding to discuss: its images remain powerful even when a modern viewer questions the politics of its resolution.\"",
      "\"The performances are deliberately stylised, which is part of the film's theatrical language. Brigitte Helm's double role as Maria and the machine-persona gives the story a visual centre, while the workers' synchronised movements make labour appear mechanical. A restored version with a fuller reconstruction can make the narrative easier to follow, but no edition can completely erase the gaps left by the film's complicated survival history.\"",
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
      "Night of the Living Dead has an unusual US copyright history. The Library of Congress records that the original black-and-white version's copyright registration was cancelled because it was published before 1978 without a copyright notice. That explains why the original is generally treated as public domain in the United States. Later colourised versions and newly prepared editions can contain separately protected material, so the distinction matters when identifying a specific copy. The legal history is unusual, but it should not distract from the film itself or be mistaken for a worldwide licence.",
      "The film helped establish the modern zombie movie as audiences now recognise it. Its besieged setting turns survival into a social experiment: the danger outside the farmhouse is matched by the inability of the people inside to agree on leadership, risk and responsibility. The cramped rooms and increasingly strained conversations make the group dynamic as important as the attacks. The black-and-white photography and modest production scale contribute to its documentary-like urgency. Viewers may find the performances and pacing different from contemporary horror, but the film's tension comes from uncertainty and human conflict as much as from the undead.
      "\"Ben's role is especially important to the film's tension. He is practical and decisive, but his attempts to organise the group repeatedly collide with fear, prejudice and competing ideas of authority. The film does not present the farmhouse as a simple safe haven. It becomes a place where social divisions and personal grievances intensify under pressure. That focus on group behaviour is one reason the film has remained relevant to later filmmakers working in horror and survival stories.\"",
      "\"The film's ending is bleak, and its final images gained additional resonance because of the social climate in which audiences first encountered it. It is reasonable to discuss those images in relation to race and civil unrest in the United States, but responsible criticism should distinguish interpretation from a claim about the director's stated intention. The film remains powerful because it allows its atmosphere, performances and final turn to carry meaning without reducing every scene to a single message.\"",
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
      "His Girl Friday moves with a speed that still feels unusual. Director Howard Hawks encouraged overlapping dialogue, interruptions and rapid exchanges, giving the newsroom the sound of a place where everyone is competing to control the story. The film adapts the stage play The Front Page by changing reporter Hildy Johnson from a man into a woman. That decision transforms the central conflict into more than a professional rivalry: Hildy must decide whether to return to a demanding newspaper career and a complicated relationship with editor Walter Burns, or pursue the quieter future represented by her fiancé. The comedy depends on the tension between those choices, not simply on how quickly the characters speak.",
      "Its often-cited US public-domain status is a separate matter from its artistic reputation. Historical US copyright rules required renewal formalities for works published in that period, and the film's original copyright was not renewed. That history helps explain why copies are widely circulated, but it does not mean every modern scan, restoration or soundtrack is free of separate rights. For viewers, the more useful point is that the film's fast dialogue and gender-swapped adaptation remain lively subjects for discussion even without relying on its copyright story as the main attraction.
      "\"Rosalind Russell's Hildy is central to the film's success. She is quick enough to match Walter's schemes, but she is not merely a female version of a male reporter. Her professional skill, impatience with being underestimated and uncertainty about the life she wants give the comedy an emotional centre. Cary Grant's Walter is charming, manipulative and often selfish, so the film's romantic ending can be read as playful fantasy as well as a deliberately messy compromise.\"",
      "\"The newsroom setting gives the film a second layer beyond its romance. The reporters chase a story while the authorities try to control the public narrative, and the comedy repeatedly exposes the tension between journalism as public service and journalism as a competitive business. Some of the period's humour and newsroom ethics will feel dated, but the film's energy and its awareness of the press as a source of power remain engaging. It is best approached as a fast screwball comedy with a sharp, sometimes cynical view of newspaper culture.\"",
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
      "Charade is often described as a Hitchcock-style thriller, although it was directed by Stanley Donen rather than Alfred Hitchcock. Cary Grant and Audrey Hepburn lead a story that moves between romance, comedy and suspense as Regina Lampert discovers that her murdered husband had been involved in a scheme involving stolen money. The plot keeps changing the audience's understanding of the people around her, and the film's light tone makes its moments of danger more surprising. Grant's age difference with Hepburn is also acknowledged in the dialogue, an unusual bit of self-awareness that helps the romantic comedy feel less oblivious to its own casting.",
      "Its often-discussed US public-domain status is notable because Charade looks like a polished major-studio release rather than the kind of obscure early film people commonly associate with public-domain collections. The original US release had a defective copyright notice under the law then in force, a technical error that affected its protection. That conclusion concerns the original film and US law. Later editions, replacement soundtracks and rights in other countries need separate consideration, so the status of a particular online copy should never be assumed from the title alone.",
      "\"The film's structure is designed to make uncertainty entertaining. Regina is learning about her husband's past at the same time as the audience, so each new explanation can change the meaning of an earlier scene. The supporting characters are introduced as possible allies or threats, and the story plays with the gap between a person's manners and their intentions. That is where the film's suspense comes from, rather than from constant action.\"",
      "\"The Paris locations and Henry Mancini's score help give Charade a polished, playful surface. Donen moves comfortably between elegant comedy and genuine danger, while Hepburn's performance keeps Regina curious and resourceful rather than turning her into a passive mystery-solving device. The film's tone is one of its pleasures: it knows the plot is elaborate and invites the audience to enjoy the twists without demanding that every coincidence be treated as realism.\"",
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
      "The General is widely regarded as one of Buster Keaton's major achievements. Keaton's performance is built around precision: a glance, a pause or a small change in posture can carry the joke before a dangerous physical sequence takes over. The train setting gives the film a clear visual geography, allowing the audience to understand where the characters are and why each movement matters. Keaton's carefully staged locomotive action remains impressive, but the comedy is not only about risk. It also comes from the contrast between the scale of the machinery and the stubborn determination of a young man who refuses to give up.",
      "The story is loosely based on the Great Locomotive Chase during the American Civil War, but Keaton reshapes the historical event into a comedy told largely from the perspective of a Confederate locomotive engineer. That perspective is part of the film's historical limitation: its romanticised adventure framework does not offer a balanced account of the war or the people affected by it. The film's reputation has grown substantially since its initial commercial disappointment, and modern viewers can appreciate its craft while recognising the narrow viewpoint through which its story is told.
      "\"The film is also notable for the way it balances comic invention with clear geography. The audience can follow the locomotive, the tracks and the characters' changing positions, which makes the physical comedy legible even when the action becomes elaborate. Keaton's deadpan expression is not an absence of emotion; it gives the audience room to recognise the absurdity of the situation while taking his character's determination seriously.\"",
      "\"Some modern viewers may be surprised by the film's sympathetic Confederate setting. It is a comedy built around a Southern protagonist during the Civil War, and it does not offer a broad or balanced account of slavery, emancipation or the war's human consequences. That limitation should be acknowledged alongside its technical achievement. A critical appreciation can recognise Keaton's extraordinary filmmaking while remaining clear about the narrow historical perspective the story adopts.\"",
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
      "Detour shows how a severe production limitation can become part of a film's expressive style. Its short schedule, sparse locations and economical staging create a world that feels closed in and unforgiving. The story follows Al Roberts, a pianist hitchhiking across the country to reunite with his girlfriend, whose journey becomes entangled with a death and a series of increasingly desperate choices. The narration asks viewers to accept Al's version of events while also giving them reasons to question his reliability. That uncertainty is central to the film's bleak noir atmosphere.",
      "Ann Savage's performance as Vera gives the film much of its volatile energy. She is sharp, confrontational and difficult to predict, turning each exchange with Al into a struggle over who controls the situation. The film's low-budget look may initially seem rough, but its stark photography and compressed storytelling suit the characters' lack of options. The original film is commonly listed as public domain in US references, although the exact status of later editions and copies in other countries must be checked separately.
      "\"Al's narration is a key part of the experience. He presents himself as trapped by circumstances, but the details he shares do not always make him seem innocent. The viewer is left to decide how much of his story is bad luck and how much is self-deception. This unreliable point of view gives the film a psychological dimension that is more interesting than a straightforward crime plot.\"",
      "\"Detour is not polished in the way a major studio noir might be, and some scenes reveal the limits of its production. Yet the roughness contributes to its atmosphere: the characters seem stranded in cheap rooms, roadside spaces and temporary encounters. It is a strong choice for viewers interested in the darker side of classic Hollywood, especially those who enjoy stories where guilt, chance and personal weakness become difficult to separate.\"",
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
      "A Trip to the Moon is one of the earliest internationally recognised works of cinematic science fiction. Georges Méliès combines theatrical staging, painted scenery, substitution edits and carefully composed tableaux to turn a short fantasy into a sequence of memorable visual discoveries. The image of the capsule striking the Moon's eye has become an emblem of early cinema, but the film's importance is broader than that single frame. Méliès treats the camera as a tool for transformation, allowing a stage-like performance to shift suddenly into impossible places and events.",
      "Running time varies by version and projection speed, and some surviving editions include hand-coloured imagery or later restoration work. Méliès helped develop in-camera substitution effects and other early film tricks, while the hand-coloured versions demonstrate how presentation could be a creative process in its own right. The original 1902 work is public domain in many jurisdictions because of its age, but a modern restoration, new score or newly prepared edition can contain separate contributions. Viewers should therefore distinguish the historic film from the particular digital copy they encounter online.
      "\"The film is also a useful reminder that early cinema was not simply a primitive version of modern realism. Méliès came from theatrical entertainment, and he used the camera to create visual tricks that a stage performance could not reproduce in the same way. Painted backdrops, carefully timed cuts and choreographed movement create a playful sense of scale. The result feels closer to a moving illustrated fantasy than to a modern science-fiction adventure, and that difference is part of its charm.\"",
      "\"The hand-coloured versions deserve particular attention because colour was applied frame by frame, making some surviving prints rare examples of early film craft. The best way to watch the film is to treat it as a short sequence of visual inventions rather than expect contemporary character development or scientific plausibility. Its influence is historical and artistic: it helped demonstrate that cinema could show impossible worlds, not merely record events that happened in front of a camera.\"",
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
      "The 1925 Phantom of the Opera is best remembered for Lon Chaney's transformation into the Phantom. Chaney's makeup design was central to the film's marketing and to the impact of the unmasking scene, which was staged to make the audience share Christine's shock. The performance is more than a famous face reveal: Chaney uses posture, gesture and physical tension to make the Phantom seem both theatrical and threatening. The film's visual style also benefits from its elaborate sets, especially the underground spaces beneath the opera house.",
      "Based on Gaston Leroux's novel, the film predates the famous stage musical by decades and places more emphasis on gothic horror, melodrama and the Phantom's physical presence. Different releases and restorations have presented the film with altered edits or newly composed music, so the version matters when discussing both its viewing experience and rights. The original 1925 film is generally treated as public domain in the United States after its original US copyright term expired. Later versions with added material can have separate rights, and the US position does not establish the position in Nigeria or clear a particular archive file for reuse.
      "\"Mary Philbin's Christine is more than the object of the Phantom's obsession. Her choices and fear shape the emotional movement of the story, even though the film's perspective remains tied closely to the Phantom's fixation. The opera-house setting gives the story a strong sense of place, with public spectacle above and hidden passages below. That contrast between performance and secrecy is one of the film's most enduring gothic ideas.\"",
      "\"The film's history is complicated by its multiple cuts and later presentations. A 1929 reissue included changes, and a 1984 edition registered a new musical score, as the Library of Congress catalogue records. Those details matter to viewers choosing a version as well as anyone assessing rights. The original silent feature, a later edit and a modern restoration should not automatically be treated as one identical edition.\"",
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
