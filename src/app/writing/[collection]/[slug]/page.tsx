import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getWritingDoc, getWritingDocs } from "@/lib/mdx";
import mdxComponents from "../../../../../mdx-components";

export function generateStaticParams() {
  return getWritingDocs().map((doc) => ({
    collection: doc.collection,
    slug: doc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string; slug: string }>;
}) {
  const { collection, slug } = await params;
  const doc = getWritingDoc(collection, slug);
  if (!doc) return { title: "Writing" };
  return {
    title: doc.title,
    description: doc.description || doc.title,
  };
}

export default async function WritingDocPage({
  params,
}: {
  params: Promise<{ collection: string; slug: string }>;
}) {
  const { collection, slug } = await params;
  const doc = getWritingDoc(collection, slug);
  if (!doc) notFound();

  return (
    <article className="container py-16 md:py-20">
      <div className="max-w-3xl">
      <p className="eyebrow">{doc.collection}</p>
      <div className="prose-quiet">
        <MDXRemote source={doc.source} components={mdxComponents} />
      </div>
      </div>
    </article>
  );
}
