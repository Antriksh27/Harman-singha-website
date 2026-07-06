export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
}

export const journalEntries: JournalEntry[] = [
  {
    slug: "preparing-for-a-role",
    title: "Preparing for a Role",
    date: "October 12, 2026",
    excerpt: "On the quiet work that happens long before the director calls action.",
    content: "The preparation for a character begins with silence. You strip away your own habits, your own vertical rhythms, your own vocabulary. It requires weeks of strict routine—physical conditioning, dialect studies, and most importantly, emotional containment. By the time you step onto the set, the character is not a performance. It is a state of being.",
  },
  {
    slug: "books-i-return-to",
    title: "Books I Return To",
    date: "September 04, 2026",
    excerpt: "A collection of literature that anchors my understanding of human behavior.",
    content: "There are certain texts that act as compasses. From maritime logs to classical tragedy, these books offer raw, unfiltered insights into the human condition. They teach you about patience, courage, and the inevitability of change. Reading is not leisure; for an actor, it is research.",
  },
  {
    slug: "life-before-acting",
    title: "Life Before Acting",
    date: "August 18, 2026",
    excerpt: "Reflecting on the discipline and isolation of the Merchant Navy.",
    content: "People ask how the sea prepared me for the screen. The sea demands absolute alertness. A single mistake in navigation can be fatal. In the Navy, you learn routine, consistency, and how to inhabit quiet spaces for months on end. The camera demands that same alert stillness.",
  },
  {
    slug: "on-discipline",
    title: "On Discipline",
    date: "July 30, 2026",
    excerpt: "Why consistency is the only true measure of an artist.",
    content: "Inspiration is unreliable. Discipline is permanent. The daily routine of physical work, vocal exercises, and writing is what builds the foundation of longevity. Acclaimed work is not born from bursts of emotion; it is built through daily, uncompromised preparation.",
  },
];
