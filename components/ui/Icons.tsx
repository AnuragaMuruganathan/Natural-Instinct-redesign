type P = { className?: string };
const base = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const IconInstagram = ({ className }: P) => (
  <svg {...base} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
);
export const IconFacebook = ({ className }: P) => (
  <svg {...base} className={className}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" /></svg>
);
export const IconYoutube = ({ className }: P) => (
  <svg {...base} className={className}><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" fill="currentColor" /></svg>
);
export const IconLinkedin = ({ className }: P) => (
  <svg {...base} className={className}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
);
export const IconTwitter = ({ className }: P) => (
  <svg {...base} className={className}><path d="M4 4l16 16M20 4 4 20" /></svg>
);
export const IconPlay = ({ className }: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className={className}><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></svg>
);
export const IconPlus = ({ className }: P) => (
  <svg {...base} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconQuote = ({ className }: P) => (
  <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden className={className}><path fill="currentColor" d="M0 32V19C0 8 6 1.5 16 0l1.5 4C11.6 6 9 9.6 9 15h7v17H0Zm23 0V19C23 8 29 1.5 39 0l1 4c-5.9 2-8.5 5.6-8.5 11H39v17H23Z" /></svg>
);

export const socialIcon: Record<string, (p: P) => React.ReactElement> = {
  Instagram: IconInstagram,
  Facebook: IconFacebook,
  YouTube: IconYoutube,
  LinkedIn: IconLinkedin,
  Twitter: IconTwitter,
};
