import fs from "node:fs";
import path from "node:path";

export type WritingDoc = {
  collection: string;
  slug: string;
  href: string;
  title: string;
  description: string;
  source: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

const COLLECTIONS = [
  "origins",
  "field-reports",
  "experiments",
  "future",
] as const;

function parseMetadata(raw: string): {
  title?: string;
  description?: string;
  body: string;
} {
  const match = raw.match(
    /^export const metadata = (\{[\s\S]*?\});?\s*/
  );

  if (!match) {
    return { body: raw };
  }

  const block = match[1];
  const title = block.match(/title:\s*"([^"]+)"/)?.[1];
  const description = block.match(/description:\s*"([^"]+)"/)?.[1];

  return {
    title,
    description,
    body: raw.slice(match[0].length).trim(),
  };
}

function titleFromBody(body: string, fallback: string): string {
  const heading = body.match(/^#\s+(.+)$/m)?.[1];
  return heading?.trim() || fallback;
}

export function getWritingDocs(): WritingDoc[] {
  const docs: WritingDoc[] = [];

  for (const collection of COLLECTIONS) {
    const dir = path.join(CONTENT_ROOT, collection);
    if (!fs.existsSync(dir)) continue;

    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx") && !file.endsWith(".md")) continue;
      const slug = file.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const parsed = parseMetadata(raw);
      docs.push({
        collection,
        slug,
        href: `/writing/${collection}/${slug}`,
        title: parsed.title ?? titleFromBody(parsed.body, slug),
        description: parsed.description ?? "",
        source: parsed.body,
      });
    }
  }

  return docs.sort((a, b) => a.title.localeCompare(b.title));
}

export function getWritingDoc(
  collection: string,
  slug: string
): WritingDoc | undefined {
  return getWritingDocs().find(
    (doc) => doc.collection === collection && doc.slug === slug
  );
}
