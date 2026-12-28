export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
] as const;

export const siteRoutes = [
  { href: "/", label: "Home", hint: "Overview" },
  { href: "/work", label: "Work", hint: "All projects" },
  { href: "/tales", label: "Tales", hint: "Project journal" },
  { href: "/mythic", label: "Featured", hint: "Flagship work" },
  { href: "/map", label: "Map", hint: "Projects by area" },
  { href: "/techniques", label: "Skills", hint: "What I build with" },
  { href: "/gear", label: "Stack", hint: "Tools and platforms" },
  { href: "/shrines", label: "Observatory", hint: "Live GitHub" },
  { href: "/about", label: "About", hint: "Background" },
  { href: "/chronicles", label: "Timeline", hint: "How I got here" },
  { href: "/writing", label: "Writing", hint: "Notes and reports" },
  { href: "/contact", label: "Contact", hint: "Email and links" },
  { href: "/council", label: "Council", hint: "Get in touch" },
] as const;
