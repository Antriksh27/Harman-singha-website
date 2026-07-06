export interface Project {
  id: number;
  title: string;
  platform: string;
  year: string;
  poster: string;
  video: string;
  role: string;
  slug: string;
  character?: string;
  /** Underline transition duration in ms — calibrated to the emotional pace of each project */
  underlinePace?: number;
  /** Optical left nudge (rem) — shorter titles shift slightly for visual balance */
  opticalShift?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "The Family Man",
    platform: "Prime Video",
    year: "2021",
    poster: "/slide1.jpg",
    video: "/videos/1.mp4",
    role: "Lead Actor",
    slug: "the-family-man",
    character: "Inspector Arjun Singh",
    underlinePace: 160, // action thriller — fast, decisive
    opticalShift: "0rem",
  },
  {
    id: 2,
    title: "Potluck",
    platform: "Sony LIV",
    year: "2021",
    poster: "/slide2.jpg",
    video: "/videos/2.mp4",
    role: "Lead Actor",
    slug: "potluck",
    character: "Shashank Malhotra",
    underlinePace: 340, // ensemble comedy — warm, unhurried
    opticalShift: "0.05rem",
  },
  {
    id: 3,
    title: "Hisaab",
    platform: "ZEE5",
    year: "2024",
    poster: "/slide3.jpg",
    video: "/videos/3.mp4",
    role: "Lead Actor",
    slug: "hisaab",
    character: "Yatish Chawla",
    underlinePace: 420, // quiet drama — slow, deliberate
    opticalShift: "0.07rem",
  },
  {
    id: 4,
    title: "Bravehearts",
    platform: "Coming Soon",
    year: "2026",
    poster: "/slide4.jpg",
    video: "/videos/4.mp4",
    role: "Lead Actor",
    slug: "bravehearts",
    character: "TBA",
    underlinePace: 240, // anticipation — medium
    opticalShift: "0.02rem",
  },
];

