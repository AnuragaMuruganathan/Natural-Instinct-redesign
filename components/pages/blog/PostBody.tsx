/** Sanitised WordPress HTML in a readable column. Styles are scoped to .post-body. */
export default function PostBody({ html }: { html: string }) {
  return (
    <>
      <style>{`
        .post-body { font-size: 1.1rem; line-height: 1.75; color: color-mix(in srgb, var(--color-earth) 85%, transparent); }
        .post-body > * + * { margin-top: 1.1rem; }
        .post-body h1, .post-body h2, .post-body h3, .post-body h4, .post-body h5, .post-body h6 { color: var(--color-earth); text-transform: uppercase; letter-spacing: 0.02em; line-height: 1.15; margin-top: 2.25rem; }
        .post-body h1, .post-body h2 { font-size: 1.75rem; }
        .post-body h3 { font-size: 1.4rem; }
        .post-body h4, .post-body h5, .post-body h6 { font-size: 1.15rem; }
        .post-body strong, .post-body b { color: var(--color-earth); font-weight: 600; background: none; text-decoration: none; }
        .post-body a { color: var(--color-leaf-deep); text-decoration: underline; text-underline-offset: 3px; word-break: break-word; }
        .post-body a:hover { color: var(--color-earth); }
        .post-body img { display: block; width: 100%; height: auto; border-radius: 2px; margin: 2rem 0; }
        .post-body blockquote { border-left: 3px solid var(--color-leaf); padding: 0.25rem 0 0.25rem 1.25rem; font-size: 1.25rem; color: var(--color-earth); }
        .post-body audio { width: 100%; margin: 1.5rem 0; }
        .post-body .embed { position: relative; margin: 2rem 0; }
        .post-body .embed iframe { width: 100%; height: 232px; border: 0; border-radius: 12px; }
        .post-body .embed iframe[src*="youtube"], .post-body .embed iframe[src*="vimeo"] { height: auto; aspect-ratio: 16 / 9; }
        .post-body hr { border: 0; border-top: 1px solid color-mix(in srgb, var(--color-earth) 15%, transparent); margin: 2.5rem 0; }
        .post-body .powerpress_links { font-size: 0.9rem; }
      `}</style>
      <article className="prose-nih post-body max-w-[44rem]" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
