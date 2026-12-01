import type { MDXComponents } from 'mdx/types';

const components = {
  h2: ({ children }) => (
    <h2 className="mb-3 mt-8 font-display text-xl leading-tight tracking-wide text-gold sm:text-2xl">
      {children}
    </h2>
  ),
  p: ({ children }) => (
    <p className="mb-4 last:mb-0">{children}</p>
  ),
  a: ({ children, ...props }) => (
    <a
      {...props}
      className="text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-light"
    >
      {children}
    </a>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
