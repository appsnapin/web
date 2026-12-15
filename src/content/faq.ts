export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Do my photos leave my device?',
    a: 'Never. SNAPIN runs entirely in your browser. Camera frames, edits, and saved creations stay on your device.',
  },
  {
    q: 'Do I need an account or app install?',
    a: 'No account is needed. You can open the booth directly in your browser or install it as a PWA for offline sessions.',
  },
  {
    q: 'What if I do not want to use my camera?',
    a: 'You can upload existing photos from your device and use the full Studio, filters, and templates.',
  },
  {
    q: 'Can I remove the SNAPIN mark on exports?',
    a: 'Yes. Branding can be switched between corner mark, footer line, or off at any time.',
  },
  {
    q: 'What is a look link?',
    a: 'A tiny URL that shares your chosen template, filter, and canvas styling without ever including your photos.',
  },
];
