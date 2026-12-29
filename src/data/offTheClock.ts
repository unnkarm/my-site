/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Data file for the "OFF THE CLOCK" section.
 *
 * Update titles, notes, links, and `coverImage` paths under /public/images/off-the-clock
 * whenever your favourites change.
 */

export type OffTheClockId = "cinema" | "music" | "sports" | "books";

export interface OffTheClockItem {
  title: string;
  subtitle?: string;
  note?: string;
  tag?: string;
  /** Optional poster / album cover / book cover URL or path under /public */
  coverImage?: string;
  /** Optional external link (Letterboxd, Spotify, Goodreads, highlight clip, etc.) */
  link?: string;
}

export interface OffTheClockSectionGroup {
  heading: string;
  items: OffTheClockItem[];
}

export interface OffTheClockCategory {
  id: OffTheClockId;
  title: string;
  statusLabel: string;
  accent: "red" | "blue" | "slate" | "ink";
  cardSummary: string;
  spotlight: {
    /** Optional small uppercase label above the spotlight title (defaults to "Spotlight") */
    label?: string;
    title: string;
    subtitle: string;
    /** Optional poster, album art, match thumbnail, or book cover URL */
    coverImage?: string;
    /** Optional external link for the spotlight item */
    link?: string;
    /** Optional link label (defaults to "Open link") */
    linkLabel?: string;
    /** Optional direct audio preview URL for playable music spotlight */
    audioPreviewUrl?: string;
    aspect: "poster" | "square" | "wide" | "book";
  };
  /** Set to true while using mock placeholders */
  isPlaceholder: boolean;
  groups: OffTheClockSectionGroup[];
  externalLabel?: string;
  externalLink?: string;
}

export const offTheClockCategories: OffTheClockCategory[] = [
  {
    id: "cinema",
    title: "Movies & Cinema",
    statusLabel: "Last watched",
    accent: "red",
    cardSummary: "Favourite films, genres, watchlist & my last watch.",
    spotlight: {
      label: "Your last watch",
      title: "Avengers: Doomsday",
      subtitle: "Anthony & Joe Russo · 2026",
      coverImage: "/images/off-the-clock/avengers-doomsday.jpg",
      aspect: "poster",
    },
    isPlaceholder: false,
    groups: [
      {
        heading: "Favourite Films",
        items: [
          {
            title: "Spider-Man Franchise",
            subtitle: "Sam Raimi · Webb · MCU · Spider-Verse",
            coverImage: "/images/off-the-clock/spider-man.jpg",
            tag: "All-time",
          },
          {
            title: "Soul",
            subtitle: "Pete Docter · 2020",
            coverImage: "/images/off-the-clock/soul.jpg",
            tag: "All-time",
          },
          {
            title: "Creed",
            subtitle: "Ryan Coogler · 2015",
            coverImage: "/images/off-the-clock/creed.jpg",
            tag: "Rewatch",
          },
        ],
      },
      {
        heading: "Genres",
        items: [
          { title: "Feel-good" },
          { title: "Thriller" },
        ],
      },
      {
        heading: "Watchlist",
        items: [
          {
            title: "Nightcrawler",
            subtitle: "Dan Gilroy · 2014",
            coverImage: "/images/off-the-clock/nightcrawler.jpg",
            tag: "Queued",
          },
          {
            title: "The Place Beyond the Pines",
            subtitle: "Derek Cianfrance · 2012",
            coverImage: "/images/off-the-clock/place-beyond-the-pines.jpg",
            tag: "Queued",
          },
        ],
      },
    ],
  },
  {
    id: "music",
    title: "Music",
    statusLabel: "On repeat",
    accent: "blue",
    cardSummary: "Tracks on repeat, favourite album, artists & Spotify playlists.",
    spotlight: {
      label: "Track on repeat",
      title: "Great Expectation",
      subtitle: "Sienna Spiro · Visitor (2026)",
      coverImage: "/images/off-the-clock/great-expectation.jpg",
      audioPreviewUrl:
        "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b1/dd/1a/b1dd1afc-e1a9-2f39-6673-bcddd99bb716/mzaf_13587280435477128711.plus.aac.p.m4a",
      link: "https://open.spotify.com/artist/02gSuSAWEdWa5UOvqzjX6v",
      linkLabel: "Spotify",
      aspect: "square",
    },
    isPlaceholder: false,
    groups: [
      {
        heading: "Currently Listening",
        items: [
          {
            title: "Great Expectation",
            subtitle: "Sienna Spiro · Visitor",
            coverImage: "/images/off-the-clock/great-expectation.jpg",
            tag: "On repeat",
          },
        ],
      },
      {
        heading: "Favourite Album",
        items: [
          {
            title: "Fine Line",
            subtitle: "Harry Styles · 2019",
            coverImage: "/images/off-the-clock/fine-line.jpg",
            tag: "Album",
          },
        ],
      },
      {
        heading: "Favourite Artists",
        items: [
          { title: "Rihanna" },
          { title: "Harry Styles" },
          { title: "RAYE" },
          { title: "Anupam Roy" },
          { title: "Arijit Singh" },
        ],
      },
      {
        heading: "Playlists",
        items: [
          {
            title: "to feel",
            subtitle: "Spotify Playlist",
            coverImage:
              "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da845a2164269a578a814c9a7ed3",
            link: "https://open.spotify.com/playlist/5apQcUiFWDLBL7TINwfPXM?si=54b0590271b249b7",
            tag: "Spotify",
          },
          {
            title: "goat on the move-",
            subtitle: "Spotify Playlist",
            coverImage:
              "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84f8b745c5bfc065c06c13175c",
            link: "https://open.spotify.com/playlist/4dM4QuOh77B4HTDZUdIyZW?si=1dcc84fee191440f",
            tag: "Spotify",
          },
        ],
      },
    ],
  },
  {
    id: "sports",
    title: "Sports",
    statusLabel: "Following",
    accent: "ink",
    cardSummary: "Cricket, football, badminton, tennis, legends & OrvynX.",
    spotlight: {
      label: "Built for the love of the game",
      title: "OrvynX",
      subtitle: "Cricket talent, backed by evidence — pose checks, stats & discovery",
      coverImage: "/images/projects/orvynx-sketch.jpg",
      link: "https://orvyn-x.vercel.app",
      linkLabel: "Live app",
      aspect: "wide",
    },
    isPlaceholder: false,
    groups: [
      {
        heading: "Sports I Love",
        items: [
          {
            title: "Cricket",
            note: "Love ICT & KKR.",
            tag: "First love",
          },
          { title: "Football" },
          { title: "Badminton" },
          { title: "Tennis" },
        ],
      },
      {
        heading: "Favourite Players",
        items: [
          { title: "Roger Federer", subtitle: "Tennis", tag: "Icon" },
          { title: "Virat Kohli", subtitle: "Cricket", tag: "Icon" },
          { title: "Lionel Messi", subtitle: "Football", tag: "Icon" },
        ],
      },
      {
        heading: "Love of the Game",
        items: [
          {
            title: "OrvynX",
            subtitle: "Independent full-stack cricket talent & video pose-analysis platform",
            note: "A project I made for the love of the game — bringing evidence-backed profiles and discovery to emerging cricketers.",
            coverImage: "/images/projects/orvynx-sketch.jpg",
            link: "https://orvyn-x.vercel.app",
            tag: "Project",
          },
        ],
      },
    ],
  },
  {
    id: "books",
    title: "Books",
    statusLabel: "Currently reading",
    accent: "slate",
    cardSummary: "Currently reading, favourites, reading list & saved quotes.",
    spotlight: {
      label: "Currently reading",
      title: "Welcome to the Hyunam-dong Bookshop",
      subtitle: "Hwang Bo-reum · 2022",
      coverImage: "/images/off-the-clock/book-hyunam-dong.jpg",
      aspect: "book",
    },
    isPlaceholder: false,
    groups: [
      {
        heading: "Currently Reading",
        items: [
          {
            title: "Welcome to the Hyunam-dong Bookshop",
            subtitle: "Hwang Bo-reum",
            note: "A quiet, comforting story about slowing down, starting over, and finding warmth inside a neighborhood bookshop.",
            coverImage: "/images/off-the-clock/book-hyunam-dong.jpg",
            tag: "Reading",
          },
        ],
      },
      {
        heading: "Favourite Books",
        items: [
          {
            title: "Days at the Morisaki Bookshop",
            subtitle: "Satoshi Yagisawa",
            note: "Gentle and reassuring — a reminder that getting lost in secondhand shelves can help you find your footing again.",
            coverImage: "/images/off-the-clock/book-morisaki.jpg",
          },
          {
            title: "More Days at the Morisaki Bookshop",
            subtitle: "Satoshi Yagisawa",
            note: "A tender return to Jinbōchō — about growing into yourself, holding family close, and moving forward through change.",
            coverImage: "/images/off-the-clock/book-more-days-morisaki.jpg",
          },
          {
            title: "Days at the Torunka Café",
            subtitle: "Satoshi Yagisawa",
            note: "Warm, bittersweet slices of life served over quiet cups of coffee in a tucked-away Tokyo café.",
            coverImage: "/images/off-the-clock/book-torunka-cafe.jpg",
          },
          {
            title: "The Perks of Being a Wallflower",
            subtitle: "Stephen Chbosky",
            note: "Raw, nostalgic, and deeply honest about growing up, feeling everything at once, and finding your people.",
            coverImage: "/images/off-the-clock/book-perks.jpg",
          },
          {
            title: "Project Hail Mary",
            subtitle: "Andy Weir",
            note: "Science-driven problem-solving wrapped around one of the most unexpected and heartwarming friendships in fiction.",
            coverImage: "/images/off-the-clock/book-hail-mary.jpg",
          },
        ],
      },
      {
        heading: "Reading List",
        items: [
          {
            title: "Just Kids",
            subtitle: "Patti Smith",
            note: "An intimate memoir about art, ambition, and coming of age in New York alongside Robert Mapplethorpe.",
            coverImage: "/images/off-the-clock/book-just-kids.jpg",
          },
          {
            title: "Crime and Punishment",
            subtitle: "Fyodor Dostoevsky",
            note: "A gripping psychological descent into guilt, conscience, and the weight of our choices.",
            coverImage: "/images/off-the-clock/book-crime-punishment.jpg",
          },
        ],
      },
      {
        heading: "Saved Passages",
        items: [
          {
            title: "“We accept the love we think we deserve.”",
            subtitle: "— Stephen Chbosky, The Perks of Being a Wallflower",
          },
        ],
      },
    ],
  },
];
