export type Project = {
  name: string;
  desc: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "Tsumiki Fanpage",
    desc: "Static fan-site with Tailwind and animated cards.",
    github: "https://github.com/username/tsumiki-fanpage",
    demo: "https://tsumiki.vercel.app",
  },
  {
    name: "Taskify App",
    desc: "Todo app with React hooks and local storage.",
    github: "https://github.com/username/taskify",
    demo: "https://taskify-demo.netlify.app",
  },
  {
    name: "Music Player",
    desc: "Small player with waveform and playlists.",
    github: "https://github.com/username/music-player",
    demo: "https://player-demo.vercel.app",
  },
];
