import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="mb-4 text-3xl tracking-tight text-[var(--color-text)]">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-3 mt-8 text-2xl tracking-tight text-[var(--color-text)]">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-2 mt-6 text-xl text-[var(--color-text)]">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mb-4 text-[0.98rem] leading-7 text-[var(--color-muted)]">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mb-4 list-disc space-y-1.5 pl-5 text-[var(--color-muted)]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 list-decimal space-y-1.5 pl-5 text-[0.98rem] leading-7 text-[var(--color-muted)]">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-[0.98rem] leading-7 text-[var(--color-muted)]">{children}</li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l border-[var(--color-hairline-strong)] pl-4 text-[var(--color-muted)]">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.8rem] text-[var(--color-text)]">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="mb-4 overflow-x-auto rounded-xl bg-white/[0.04] p-4 font-mono text-[0.8rem]">
      {children}
    </pre>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[var(--color-text)] underline decoration-white/20 underline-offset-4"
    >
      {children}
    </a>
  ),
  hr: () => <div className="my-8 h-px w-12 bg-[var(--color-hairline-strong)]" />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

export default components;
