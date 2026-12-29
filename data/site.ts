// Everything on the home page that is not a project lives here.
// Edit the text, save, and the site updates.

export const site = {
  name: "Freeha Qayyum",
  firstName: "Freeha",
  year: "2027",
  role: "Web developer, designer and social media manager",
  intro:
    "I'm a web developer and designer in my 7th semester of Computer Science at UET Lahore. I build websites with AI integrations, design apps and brands, and manage social media for food and tech clients. I like taking an idea from first sketch to finished product.",
};

// The links in the top bar. Each id matches a section on the home page.
export const nav = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "work" },
  { label: "Designs", id: "designs" },
];

export const skills = [
  { title: "Development", items: ["HTML, CSS, JavaScript", "AI integrations", "Kotlin and Android apps", "Responsive websites"] },
  { title: "Programming", items: ["C++", "Python", "Kotlin"] },
  {
    title: "Computer science",
    items: ["Data structures and algorithms", "Object oriented programming", "Databases", "Software engineering", "Computer vision"],
  },
  { title: "UI/UX design", items: ["User flows and wireframes", "Prototypes and mockups", "Design systems"] },
  { title: "Graphic design", items: ["Brand identity", "Social media posts", "Event branding", "Presentation slides"] },
  { title: "Social media", items: ["Content calendars", "Platform strategy", "Captions"] },
];

export const tools = ["Figma", "Photoshop", "Illustrator", "VS Code", "Android Studio", "Google Colab"];

export const experience = [
  {
    year: "2026",
    items: [
      { name: "Campus Kitchen", role: "Founder and brand designer" },
      { name: "SpudCo", role: "Social media and Meta Ads" },
      { name: "ARMchain", role: "Social media and visuals" },
      { name: "ArmOS", role: "Social media and visuals" },
      { name: "DHRP", role: "Social media and visuals" },
      { name: "Blood Connect", role: "Android app in Kotlin" },
      { name: "Traffic Sign Detection", role: "Computer vision with YOLOv8" },
    ],
  },
  {
    year: "2025",
    items: [
      { name: "Devartitect", role: "Graphic designer, remote" },
      { name: "Dev Connect", role: "Event branding" },
    ],
  },
  { year: "2024", items: [{ name: "Matlay", role: "Graphic design intern" }] },
  { year: "2023 to 2027", items: [{ name: "UET Lahore, Main Campus", role: "BS Computer Science" }] },
];

// Leave href out to show plain text instead of a link.
export const contact: { label: string; value: string; href?: string }[] = [
  { label: "Email", value: "freehaqayyum7@gmail.com", href: "mailto:freehaqayyum7@gmail.com" },
  { label: "Behance", value: "Freeha Qayyum" },
  { label: "LinkedIn", value: "linkedin.com/in/freeha-qayyum", href: "https://www.linkedin.com/in/freeha-qayyum/" },
];
