/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Editable data file for the "OFF THE CLOCK" section.
 *
 * All entries below are clearly marked placeholder slots — replace titles,
 * notes, links, and optional `coverImage` URLs with your real favourites
 * whenever you're ready.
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
    title: string;
    subtitle: string;
    /** Optional poster, album art, match thumbnail, or book cover URL */
    coverImage?: string;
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
    statusLabel: "Currently watching",
    accent: "red",
    cardSummary: "Favourite films, directors, genres, watchlist & quick reviews.",
    spotlight: {
      title: "Your current watch",
      subtitle: "Director · Year · Add poster URL",
      aspect: "poster",
    },
    isPlaceholder: true,
    groups: [
      {
        heading: "Favourite Films",
        items: [
          {
            title: "[Film Title 1]",
            subtitle: "Director · Year",
            note: "Add a line on why it stuck with you.",
            tag: "All-time",
          },
          {
            title: "[Film Title 2]",
            subtitle: "Director · Year",
            note: "Short personal review or memorable scene.",
            tag: "Rewatch",
          },
        ],
      },
      {
        heading: "Directors & Genres",
        items: [
          { title: "[Favourite Director]", subtitle: "Style or era you gravitate toward" },
          { title: "[Favourite Genre]", subtitle: "e.g., Sci-fi, Thriller, Animation" },
        ],
      },
      {
        heading: "Watchlist",
        items: [
          { title: "[Up Next Film 1]", subtitle: "Queued" },
          { title: "[Up Next Film 2]", subtitle: "Queued" },
        ],
      },
    ],
  },
  {
    id: "music",
    title: "Music",
    statusLabel: "On repeat",
    accent: "blue",
    cardSummary: "Favourite artists, albums, playlists & what's playing lately.",
    spotlight: {
      title: "Track or album on repeat",
      subtitle: "Artist · Album · Add cover art URL",
      aspect: "square",
    },
    isPlaceholder: true,
    groups: [
      {
        heading: "Currently Listening",
        items: [
          {
            title: "[Track / Album Title]",
            subtitle: "[Artist Name]",
            note: "Coding soundtrack, late-night vibe, or current obsession.",
            tag: "On repeat",
          },
        ],
      },
      {
        heading: "Favourite Artists & Albums",
        items: [
          { title: "[Artist 1]", subtitle: "Favourite album or track" },
          { title: "[Artist 2]", subtitle: "Favourite album or track" },
        ],
      },
      {
        heading: "Playlists",
        items: [
          { title: "[Playlist Name 1]", subtitle: "Deep focus / late-night builds" },
          { title: "[Playlist Name 2]", subtitle: "Matchday / weekend mix" },
        ],
      },
    ],
  },
  {
    id: "sports",
    title: "Sports",
    statusLabel: "Following",
    accent: "ink",
    cardSummary: "Cricket, other sports, teams, memorable matches & moments.",
    spotlight: {
      title: "A match worth revisiting",
      subtitle: "Teams · Tournament · Year",
      aspect: "wide",
    },
    isPlaceholder: true,
    groups: [
      {
        heading: "Cricket & Teams",
        items: [
          {
            title: "[Favourite Cricket Team / Player]",
            subtitle: "Format or era",
            note: "Add why you follow them or a favourite moment.",
            tag: "Cricket",
          },
          {
            title: "[Other Sport / Team]",
            subtitle: "e.g., Football, F1, Tennis, Badminton",
          },
        ],
      },
      {
        heading: "Memorable Matches",
        items: [
          {
            title: "[Match Name & Year]",
            subtitle: "Venue / Tournament",
            note: "A line about the finish, spell, or turning point.",
          },
          {
            title: "[Match Name & Year]",
            subtitle: "Venue / Tournament",
          },
        ],
      },
      {
        heading: "Sports-Related Interests",
        items: [
          {
            title: "[Analytics / Tactics / Trivia]",
            subtitle: "Where curiosity meets the game (like pressure modeling in NERV).",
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
    cardSummary: "Currently reading, favourites, reading list & saved passages.",
    spotlight: {
      title: "Current book",
      subtitle: "Author · Add book cover URL",
      aspect: "book",
    },
    isPlaceholder: true,
    groups: [
      {
        heading: "Currently Reading",
        items: [
          {
            title: "[Book Title]",
            subtitle: "[Author Name]",
            note: "Current takeaway or chapter impression.",
            tag: "Reading",
          },
        ],
      },
      {
        heading: "Favourite Books",
        items: [
          { title: "[Favourite Book 1]", subtitle: "[Author Name]" },
          { title: "[Favourite Book 2]", subtitle: "[Author Name]" },
        ],
      },
      {
        heading: "Reading List",
        items: [
          { title: "[Next on the Shelf 1]", subtitle: "Fiction / Non-fiction" },
          { title: "[Next on the Shelf 2]", subtitle: "Fiction / Non-fiction" },
        ],
      },
      {
        heading: "Saved Passages",
        items: [
          {
            title: "“Add a passage or line you keep coming back to.”",
            subtitle: "— [Book Title / Author]",
          },
        ],
      },
    ],
  },
];
