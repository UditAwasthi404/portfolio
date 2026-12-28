import type { SocialProfile } from "@/types";
import { siteConfig } from "./config";

export function getSocialProfiles(): SocialProfile[] {
  return [
    {
      platform: "GitHub",
      username: siteConfig.github.username,
      url: siteConfig.github.url,
      description: "Code, experiments, and the projects I actually ship",
      icon: "github",
    },
    {
      platform: "LinkedIn",
      username: "udit-awasthi",
      url: siteConfig.linkedin.url,
      description: "Work history, notes, and a quieter professional trail",
      icon: "linkedin",
    },
    {
      platform: "GitLab",
      username: siteConfig.gitlab.username,
      url: siteConfig.gitlab.url,
      description: "Additional repositories and product work",
      icon: "gitlab",
    },
    {
      platform: "Email",
      username: siteConfig.email,
      url: `mailto:${siteConfig.email}`,
      description: "The fastest way to reach me",
      icon: "mail",
    },
    {
      platform: "3D GitHub World",
      username: "UditAwasthi404",
      url: siteConfig.githubWorld.url,
      description: "An interactive map of the GitHub profile",
      icon: "globe",
    },
  ];
}
