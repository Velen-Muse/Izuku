// Everything personal lives here. Leave a url as "" to hide that link.
window.SITE = {
  fadeIn: true, // set to false to turn the entrance fade off
  name: "Izuku",
  subtitle: "出久の部屋",
  status: "online", // a fixed label, not live presence
  avatar: "assets/images/avatar.webp",
  bio: "I build things, tinker with Linux and try to make the internet a bit more interesting.",
  about: [
    "I like technology, especially the part where you take it apart to see how it works. Linux is where most of that happens, and programming is how I turn ideas into something I can use.",
    "Away from projects it’s games and anime. My Hero Academia is a favourite: I like the idea that you can start behind and still get there by working at it. PLUS ULTRA!"
  ],
  // Add one like this: { name: "Name", description: "Who they are", url: "https://..." },
  friends: [],
  projects: [
    {
      name: "NexusBot",
      description: "A self-hostable community bot for Fluxer, with moderation, levels and an economy.",
      tech: ["JavaScript", "Node.js", "fluxerjs", "Docker"],
      url: "https://github.com/Velen-Muse/Nexus-Bot"
    },
    {
      name: "NexusOS",
      description: "An operating system project built from the ground up.",
      tech: [], // add the technologies you use
      url: ""   // add the repository link
    }
  ],
  setup: {
    CPU: "Intel Core i7-10700K",
    GPU: "NVIDIA GeForce RTX 2060 6GB",
    RAM: "32GB",
    OS: "Bazzite Linux",
    Displays: "Dual 1080p monitors",
    Keyboard: "SEMICO USB Gaming Keyboard",
    Mouse: "Razer DeathAdder Essential"
  },
  socials: [
    { name: "GitHub", url: "https://github.com/Velen-Muse" },
    { name: "YouTube", url: "https://www.youtube.com/@VelenMuse" },
    { name: "Fluxer", url: "https://fluxer.gg/" } // replace with your invite or profile link
  ],
  // Example: { title: "Song name", file: "assets/music/song.mp3" }
  music: { title: "", file: "" }
};
