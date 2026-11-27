export type Month = {
  number: string;
  short: string;
  title: string;
  body: string;
  images: string[];
  imageAlt: string;
  photoNote?: string;
};

/**
 * Every word below is carried over from the original page.
 * The four photos are the images that were embedded in that file:
 * memory-1 was captioned "Month 2 — one of our little memories",
 * memory-2/3/4 were captioned "Month 6 — the three photos we saved".
 */
export const months: Month[] = [
  {
    number: '01',
    short: 'The beginning',
    title: 'Month 1 — The Beginning',
    body: 'She proposed to me, I said yes, and everything was going beautifully. That was the moment our story officially began.',
    images: [],
    imageAlt: 'No photo saved for this chapter yet',
  },
  {
    number: '02',
    short: 'Falling deeper',
    title: 'Month 2 — Falling Deeper',
    body: 'We were falling for each other more and more. Every conversation and every little moment brought us closer.',
    images: ['/memories/memory-1.jpeg'],
    imageAlt: 'One of our little memories from month 2',
    photoNote: 'Month 2 — one of our little memories',
  },
  {
    number: '03',
    short: 'The best time',
    title: 'Month 3 — The Best Time',
    body: 'We were enjoying what felt like the best time of our lives. Being together made even ordinary moments feel special.',
    images: [],
    imageAlt: 'No photo saved for this chapter yet',
  },
  {
    number: '04',
    short: 'The hard chapter',
    title: 'Month 4 — The Hardest Chapter',
    body: 'Things became difficult when her mother found out. Misunderstandings and stress came between us, but we handled it together, understood each other, and moved forward.',
    images: [],
    imageAlt: 'No photo saved for this chapter yet',
  },
  {
    number: '05',
    short: 'Found again',
    title: 'Month 5 — Almost Lost, But Found Again',
    body: 'More misunderstandings came between us and we broke up. Later, we realised that what happened had been influenced by a trap set by friends. We cleared the misunderstandings and found our way back to each other.',
    images: [],
    imageAlt: 'No photo saved for this chapter yet',
  },
  {
    number: '06',
    short: 'Finding our way back',
    title: 'Month 6 — Finding our way back',
    body: "Things got complicated when our relationship became known to some teachers. It brought pressure and stress, and we broke up again. But after two days, we realised we didn't want to lose what we had. We got back together — and now we're enjoying some of the best moments of our journey.",
    images: [
      '/memories/memory-2.jpeg',
      '/memories/memory-3.jpeg',
      '/memories/memory-4.jpeg',
    ],
    imageAlt: 'The three photos we saved from month 6',
    photoNote: 'Month 6 — the three photos we saved',
  },
  {
    number: '07',
    short: 'Us, right now',
    title: 'Month 7 — Us, Right Now',
    body: "Seven months later, we're still here, still making memories, and still writing our story one moment at a time.",
    images: [],
    imageAlt: 'No photo saved for this chapter yet',
  },
];

export const letter = {
  heading: 'To My Divyana',
  paragraphs: [
    'Seven months already. It’s funny how quickly time has gone, especially when I think about all the little moments I’ve collected with you.',
    'We’ve had really good days and some not-so-easy ones too. We’ve misunderstood each other, figured things out, laughed, and made memories. Somehow, every part of it became part of our story.',
    'I made this little page so we can look back at how it all started and remember these seven months. There’s still so much ahead of us, and I’m glad I get to see what comes next with you.',
  ],
  signature: '— Yours',
};

export const song = {
  shortTitle: 'Tum Ho Toh',
  videoId: 'N7jDUBRVQVA',
  title: 'Tum Ho Toh — Saiyaara',
};

export const finale = {
  kicker: 'One More Thing…',
  prompt: 'There’s something I want you to read.',
  heading: 'Happy 7 Months, Divyana',
  body: 'No matter how many chapters we’ve already written, I hope this is only the beginning. Thank you for every laugh, every memory, every comeback, and every moment that made these seven months ours.',
  closing: 'Seven months down… and so many more memories to make.',
};

export const hero = {
  label: 'OUR LITTLE STORY',
  title: '7 Months',
  line: 'For Divyana — seven months of us, our memories, and everything in between.',
  date: '01 NOVEMBER',
};

export const footer = 'Made especially for Divyana • 01 November • 7 Months';

export const archiveCaption = 'Three little snapshots from a chapter I’ll always remember.';
