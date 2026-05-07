import { PortableText, type PortableTextComponents } from '@portabletext/react'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-[17px] text-[var(--foreground)]/85 leading-[1.75] mb-5 max-w-[65ch]">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="font-display text-3xl font-semibold tracking-tight mt-12 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-2xl font-semibold tracking-tight mt-8 mb-3">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-[var(--accent)] pl-5 my-6 italic text-[var(--foreground-muted)] font-display">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-medium text-[var(--foreground)]">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)] transition-colors"
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc list-outside pl-6 mb-5 space-y-2">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal list-outside pl-6 mb-5 space-y-2">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li className="text-[17px] text-[var(--foreground)]/85 leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="text-[17px] text-[var(--foreground)]/85 leading-relaxed">{children}</li>,
  },
}

export function RichText({ value }: { value: unknown }) {
  return <PortableText value={value as never} components={components} />
}
