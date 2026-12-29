// All projects, in the order they appear on the site.
//
// To add a project:
//   1. Put its images in public/work
//   2. Copy one of the blocks below and change the text and images
// Its number, its own page and the previous and next links are made for you.

export type Picture = { src: string; alt: string; width: number; height: number };

/** The picture beside the project text. */
export type Preview =
  | { kind: "grid"; columns: 2 | 3; images: Picture[] } // equal tiles, like an Instagram feed
  | { kind: "feature"; images: Picture[] } // one tall picture with two small ones beside it
  | { kind: "stack"; images: Picture[] } // one wide picture on top of four small ones
  | { kind: "phones"; images: Picture[] }; // two phone screens

/** The full width pictures under the project text. */
export type Gallery =
  | { kind: "rows"; rows: Picture[][] }
  | { kind: "phones"; tone: "sky" | "lilac"; images: Picture[] };

export type Project = {
  slug: string;
  title: string;
  type: string;
  tagline: string;
  about: string;
  result: string;
  cover: Picture;
  backdrop?: "pinstripes" | "dots";
  preview: Preview;
  gallery: Gallery;
  /** Optional extra: brand colours and a short menu. */
  brand?: {
    colors: { name: string; hex: string; text: string }[];
    menuTitle: string;
    menu: { name: string; note: string }[];
  };
};

const picture = (width: number, height: number) => (file: string, alt: string): Picture => ({
  src: `/work/${file}`,
  alt,
  width,
  height,
});

const post = picture(700, 933); // portrait social post
const banner = picture(1200, 630); // wide social post
const screen = picture(694, 1250); // KokoTasks app screen
const phone = picture(740, 1570); // Blood Connect screen in a phone frame

const koko = [
  screen("kokotasks-welcome.jpg", "KokoTasks welcome screen with a teddy bear"),
  screen("kokotasks-list.jpg", "KokoTasks checklist for today"),
  screen("kokotasks-calendar.jpg", "KokoTasks calendar for picking a day"),
];

const blood = [
  phone("bloodconnect-request.png", "Blood Connect form for creating a blood request"),
  phone("bloodconnect-urgency.png", "Blood Connect form with the urgency menu open"),
  phone("bloodconnect-donors.png", "Blood Connect list of nearby donors with call and chat buttons"),
  phone("bloodconnect-map.png", "Blood Connect map of nearby donors and urgent requests"),
];

const campus = [
  post("campus-arches.jpg", "Coming soon post with three arched food photos"),
  post("campus-soon.jpg", "Coming soon post with food photos inside the word soon"),
  post("campus-wordmark.jpg", "Lime post with a large Campus Kitchen wordmark"),
];

const devartitect = {
  growth: picture(1244, 1242)("devartitect-growth.jpg", "Business growth stages post"),
  agentic: picture(1242, 1252)("devartitect-agentic.jpg", "Core capabilities of agentic AI systems post"),
  vibe: picture(1232, 1240)("devartitect-vibe.jpg", "Optimise your vibe coding post"),
  genai: picture(846, 1057)("devartitect-genai.jpg", "Why should developers care about generative AI post"),
  updates: picture(1250, 924)("devartitect-updates.jpg", "AI and tech updates of the week post"),
  roadmap: picture(1246, 698)("devartitect-roadmap.jpg", "Development and investment roadmap post"),
};

const spudco = [
  post("spudco-4.jpg", "T-bone steak post"),
  post("spudco-2.jpg", "Meme post about ordering spuds from SpudCo"),
  post("spudco-5.jpg", "Mexican parma post"),
  post("spudco-8.jpg", "Explore the SpudCo menu post with a potato mascot"),
  post("spudco-1.jpg", "Christmas post for the Mexican Spud"),
  post("spudco-3.jpg", "Meat Lover Fries menu post"),
  post("spudco-6.jpg", "Meat lovers parma post"),
  post("spudco-7.jpg", "Problem and solution post with a loaded bowl"),
];

const armchain = [
  banner("armchain-4.jpg", "Post about wallet signatures"),
  banner("armchain-1.jpg", "Post explaining what SL means in SLH-DSA"),
  banner("armchain-2.jpg", "Post about qubit numbers"),
  banner("armchain-3.jpg", "Post comparing post-quantum signatures"),
  banner("armchain-5.jpg", "Post about smart contract keys"),
];

const armos = [
  banner("armos-5.jpg", "Post about Lockdown Mode"),
  banner("armos-3.jpg", "Post about the hardware TPM chip"),
  banner("armos-4.jpg", "Post about the four promises of ArmOS"),
  banner("armos-1.jpg", "Post about mirroring and snapshots"),
  banner("armos-2.jpg", "Post about supported frameworks"),
];

const dhrp = [
  banner("dhrp-5.jpg", "Post about Dynamics 365 for automotive"),
  banner("dhrp-1.jpg", "Post about projects and industries"),
  banner("dhrp-2.jpg", "Post about Dynamics 365 Finance timelines"),
  banner("dhrp-4.jpg", "Post about field service"),
  banner("dhrp-3.jpg", "Family farm case study post"),
  banner("dhrp-6.jpg", "Post about Dynamics 365 licensing"),
];

const devConnect = [
  post("devconnect-call.jpg", "Call for partners post"),
  post("devconnect-organizer.jpg", "Organizer post for the societies forum"),
  post("devconnect-gdg1.jpg", "Outreach partner post for a Google Developer Group"),
  post("devconnect-tech.jpg", "Outreach partner post for Tech Insights"),
  post("devconnect-uet.jpg", "Outreach partner post for the UET science society"),
  post("devconnect-acm.jpg", "Outreach partner post for ACM UET"),
  post("devconnect-gdg2.jpg", "Outreach partner post for a second Google Developer Group"),
  post("devconnect-ue.jpg", "Outreach partner post for GDGOC UE Lahore"),
  post("devconnect-comsats.jpg", "Outreach partner post for COMSATS Lahore"),
];

export const projects: Project[] = [
  {
    slug: "kokotasks",
    title: "KokoTasks",
    type: "UI/UX design",
    tagline: "Task tracker app design",
    about:
      "A daily task tracker made to feel like a sweet little buddy. Soft colors, simple layouts and playful icons take the stress out of planning.",
    result: "A cute mobile app design in Figma, with welcome, checklist, calendar and add task screens.",
    cover: koko[1],
    preview: { kind: "phones", images: [koko[1], koko[2]] },
    gallery: { kind: "phones", tone: "sky", images: koko },
  },
  {
    slug: "blood-connect",
    title: "Blood Connect",
    type: "UI/UX design and Android development",
    tagline: "Android app, design and development",
    about:
      "In an emergency, finding a matching donor nearby takes too long. I designed and built this Android app in Kotlin to bring urgent requests and nearby donors into one place.",
    result: "People can post a request in a few steps, see donors on a list or map, and call or chat right away.",
    cover: blood[2],
    backdrop: "dots",
    preview: { kind: "phones", images: [blood[2], blood[3]] },
    gallery: { kind: "phones", tone: "lilac", images: blood },
  },
  {
    slug: "campus-kitchen",
    title: "Campus Kitchen",
    type: "Brand identity",
    tagline: "My own salad brand",
    about:
      "My own salad business at UET Lahore. It offers fresh, homemade bowls, made to order and delivered to departments and hostels.",
    result: "A complete brand look with a logo, colors, a tagline and coming soon posts for Instagram.",
    cover: campus[0],
    backdrop: "pinstripes",
    preview: { kind: "feature", images: campus },
    gallery: { kind: "rows", rows: [campus] },
    brand: {
      colors: [
        { name: "Forest", hex: "#1f3a2d", text: "#f6f1e3" },
        { name: "Lime", hex: "#c9e265", text: "#1f3a2d" },
        { name: "Cream", hex: "#f6f1e3", text: "#1f3a2d" },
        { name: "Orange", hex: "#f26b3a", text: "#1f1a17" },
      ],
      menuTitle: "The menu",
      menu: [
        { name: "Classic Green", note: "Basic" },
        { name: "Garden Signature", note: "Medium" },
        { name: "Chicken Bowl", note: "Premium" },
      ],
    },
  },
  {
    slug: "devartitect",
    title: "Devartitect",
    type: "Graphic design",
    tagline: "AI and tech posts",
    about:
      "I worked remotely as a graphic designer for Devartitect, making social posts about AI, development and business growth.",
    result: "Posts that turn technical topics into simple diagrams, roadmaps and lists that are quick to read.",
    cover: devartitect.growth,
    preview: {
      kind: "grid",
      columns: 2,
      images: [devartitect.growth, devartitect.genai, devartitect.agentic, devartitect.vibe],
    },
    gallery: {
      kind: "rows",
      rows: [
        [devartitect.growth, devartitect.agentic, devartitect.vibe],
        [devartitect.genai, devartitect.updates, devartitect.roadmap],
      ],
    },
  },
  {
    slug: "spudco",
    title: "SpudCo",
    type: "Social media",
    tagline: "Social media and Meta Ads",
    about:
      "A fast-casual food brand in Bendigo and Ballarat, Australia. I handled the content calendar, captions, visuals and Meta Ads strategy.",
    result: "A warm, playful feed that mixes menu posts with memes, all tied together by one brown and beige look.",
    cover: spudco[0],
    backdrop: "dots",
    preview: { kind: "grid", columns: 3, images: [spudco[0], spudco[3], spudco[2], spudco[7], spudco[4], spudco[6]] },
    gallery: { kind: "rows", rows: [spudco.slice(0, 4), spudco.slice(4)] },
  },
  {
    slug: "armchain",
    title: "ARMchain",
    type: "Social media",
    tagline: "Blockchain social media",
    about:
      "A blockchain built around post-quantum security. I handled the content calendar, captions and visuals for its social channels.",
    result:
      "A dark blue visual series that turns hard topics like quantum risk and digital signatures into simple posts.",
    cover: armchain[0],
    preview: { kind: "stack", images: armchain },
    gallery: { kind: "rows", rows: [armchain.slice(0, 2), armchain.slice(2)] },
  },
  {
    slug: "armos",
    title: "ArmOS",
    type: "Social media",
    tagline: "Operating system social media",
    about:
      "An operating system built around privacy, security and ownership. I handled the content calendar, captions and visuals for its social channels.",
    result:
      "A light, friendly visual series that explains features like Lockdown Mode, encryption and recovery in plain words.",
    cover: armos[0],
    backdrop: "dots",
    preview: { kind: "stack", images: armos },
    gallery: { kind: "rows", rows: [armos.slice(0, 2), armos.slice(2)] },
  },
  {
    slug: "dhrp",
    title: "DHRP",
    type: "Social media",
    tagline: "Dynamics 365 social media",
    about:
      "A certified Microsoft Dynamics 365 partner in Australia. I planned and created posts around its guides, case studies and services.",
    result: "A clean, consistent set of posts that explain Dynamics 365 in plain words and lead readers to the website.",
    cover: dhrp[0],
    backdrop: "pinstripes",
    preview: { kind: "stack", images: dhrp.slice(0, 5) },
    gallery: { kind: "rows", rows: [dhrp.slice(0, 2), dhrp.slice(2, 4), dhrp.slice(4)] },
  },
  {
    slug: "dev-connect",
    title: "Dev Connect",
    type: "Event branding",
    tagline: "Event branding",
    about:
      "A developer event at UET Lahore, held in April 2025. I designed the social posts for its organizers and outreach partners.",
    result: "One template used across every partner post, so the whole campaign is easy to recognise in the feed.",
    cover: devConnect[0],
    backdrop: "dots",
    preview: { kind: "grid", columns: 3, images: devConnect },
    gallery: { kind: "rows", rows: [devConnect.slice(0, 5), devConnect.slice(5)] },
  },
];

/** The "More designs" section on the home page. */
export const moreDesigns = {
  large: picture(1587, 2245)("more-traffic-poster.jpg", "Research poster for a traffic sign detection system using YOLOv8"),
  small: [
    picture(1080, 1080)("more-football.jpg", "Match day post for Manchester United against Liverpool"),
    picture(990, 1230)("more-airdrop.jpg", "Airdrop coming soon teaser with a chair under a purple spotlight"),
  ],
};

export function getProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;
  return {
    project: projects[index],
    number: index + 1,
    previous: projects[index - 1] ?? null,
    next: projects[index + 1] ?? null,
  };
}
