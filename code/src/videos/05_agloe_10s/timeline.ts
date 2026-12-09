// First 10 seconds of "Agloe — The Fake Town That Became Real" (placeholder timings before voice recording)
export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [
  ['दो', 0.1, 0.3], ['नक्शा', 0.3, 0.6], ['बनाने', 0.6, 0.9], ['वालों', 0.9, 1.2], ['ने', 1.2, 1.3],
  ['चोरों', 1.3, 1.6], ['को', 1.6, 1.7], ['पकड़ने', 1.7, 2.0], ['के', 2.0, 2.1], ['लिए', 2.1, 2.3],
  ['नकली', 2.3, 2.6], ['शहर', 2.6, 2.9], ['बना', 2.9, 3.1], ['दिया', 3.1, 3.4],
  ['— और', 3.4, 3.6], ['वो', 3.6, 3.8], ['सच', 3.8, 4.0], ['बन गया।', 4.0, 4.2],
  ['ऑटो', 4.3, 4.6], ['लिंडबर्ग', 4.6, 5.1], ['और', 5.1, 5.3], ['अर्नेस्ट', 5.3, 5.7], ['एल्पर्स', 5.7, 6.2],
  ['न्यूयॉर्क', 6.2, 6.7], ['का', 6.7, 6.9], ['मैप', 6.9, 7.2], ['बना', 7.2, 7.5], ['रहे थे।', 7.5, 7.9],
  ['उन्हें', 8.0, 8.3], ['डर था', 8.3, 8.7], ['कंपनियाँ', 8.7, 9.2], ['चुरा', 9.2, 9.5], ['लेंगी।', 9.5, 9.8],
];
export const CAPS: [number, number][] = [
  [0, 2], [3, 5], [6, 9], [10, 13], [14, 17],
  [18, 22], [23, 27], [28, 32],
];
export const SHOT_START: Record<string, number> = {hook: 0, setup: 126};
export const SHOT_REAL: Record<string, number> = {hook: 0, setup: 4.2};
export const WORDS_REAL = WORDS;
export const END_REAL = 10.0;
export const VOICE_END = 9.8;
export const WARP: [number, number][] = [[0, 0], [10, 10]];
export const warp = (t: number) => t;
