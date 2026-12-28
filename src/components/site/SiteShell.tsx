import type { ReactNode } from "react";
import { allProjects } from "@/lib/projects";
import { getWritingDocs } from "@/lib/mdx";
import AmbientBackdrop from "./AmbientBackdrop";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";

export default function SiteShell({ children }: { children: ReactNode }) {
  const extraItems = [
    ...allProjects.map((project) => ({
      href: `/work/${project.slug}`,
      label: project.title,
      hint: project.tagline,
      group: "Projects",
    })),
    ...getWritingDocs().map((doc) => ({
      href: doc.href,
      label: doc.title,
      hint: doc.collection,
      group: "Writing",
    })),
  ];

  return (
    <div className="site-root">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <AmbientBackdrop />
      <SiteNav extraItems={extraItems} />
      <main id="content" className="site-main">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
