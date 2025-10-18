export const siteConfig = {
  name: "Shankar",
  title: "AI + Web3 Engineer • Ex-Amazon SDE",
  description:
    "Ex-Amazon SDE (Finance Automation). Now building production AI agents, automation systems, and Web3 tools end-to-end.",
  url: "https://your-domain.com",
  email: "shankarj888@gmail.com",
  github: "https://github.com/MADMAXITY",
  twitter: "https://x.com/shankarj888",
  neuraledge: "https://www.neuraledge.live/",
  location: "India",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export const socialLinks = [
  { name: "GitHub", url: siteConfig.github, icon: "github" },
  { name: "Twitter", url: siteConfig.twitter, icon: "twitter" },
  { name: "Email", url: `mailto:${siteConfig.email}`, icon: "mail" },
];

export const projectTags = [
  "all",
  "ai",
  "web3",
  "automation",
  "ecommerce",
  "finance",
  "content",
  "solana",
] as const;

export type ProjectTag = (typeof projectTags)[number];
