/* Where every loose piece sits in the two collages.
   Each position is [left, top, width, tilt]. The first three are % of the
   collage's width, the tilt is in degrees. phone comes first, then laptop. */

const OPENING = [
  { img: 'ink/new-orleans', alt: 'New Orleans', phone: [3, 3, 50, -5], laptop: [7, 5, 24, -5] },
  { img: 'ink/palm', phone: [78, 53, 20, 6], laptop: [79.5, 8, 13, 6] },
  { img: 'paper/save-the-date', alt: 'Weekend in New Orleans, save the date, February 11-14', phone: [49, 42, 27, -6], laptop: [33.5, 1, 13.5, -7] },
  { img: 'paper/envelope', alt: 'Envelope: you’re invited. Tap to open the weekend menu', opens: 'menu', phone: [52, 3, 42, 7], laptop: [53, 0.5, 18.5, 7] },
  { img: 'ink/balcony-girl', alt: 'A curly-haired showgirl leaning on a balcony', face: [66.8, 42.3, 24, -10], phone: [3, 15, 45, -2], laptop: [13, 12.5, 23, -2] },
  { img: 'paper/date-card', alt: 'February 11-14, New Orleans, Louisiana', phone: [60, 142, 34, 6], laptop: [77, 28, 16.5, 6] },
  { img: 'paper/sun', alt: 'Pink sun: Bayou Bach Weekend', phone: [1, 141, 41, -6], laptop: [60, 17.5, 20.5, 7] },
  { img: 'ink/cherries', phone: [43.5, 145, 14, 6], laptop: [50.5, 43.5, 8, 5] },
  { img: 'ink/drink', phone: [84, 166, 13, 7], laptop: [41, 43, 7.5, -6] },
  { img: 'ink/gator-top-hat', alt: 'An alligator in a top hat', face: [70.5, 33.5, 18, -2], phone: [35, 170, 47, -3], laptop: [59.5, 42.5, 22, -3] },
  { img: 'ink/bow', phone: [79, 93, 15, 8], laptop: [31.5, 46, 8, -8] },
];

const CAPTIONS = [
  { text: 'our bride, plotting', phone: [3, 91, 20], laptop: [4, 27, 10] },
  { text: 'open me', phone: [77, 47.5, 22], laptop: [73, 3, 12] },
];

/* girl is a sticker number in girls/, or 'gowri' */
const PARTY = [
  { img: 'ink/lamppost', phone: [88, 52, 9, 6], laptop: [95, 40, 3.8, 5] },
  { img: 'ink/palm', phone: [1, 99, 16, -6], laptop: [1, 2, 11, -8] },
  { girl: '01', phone: [1, 7, 28, -7], laptop: [25.5, 4, 13.5, -6] },
  { girl: '04', phone: [21, 0, 32, 3], laptop: [11.5, 9, 16.5, 5] },
  { girl: '07', phone: [49, 1, 31, -3], laptop: [60.5, 4, 15.5, 5] },
  { girl: '09', phone: [72, 9, 27, 6], laptop: [74.5, 8.5, 15, -5] },
  { girl: '08', phone: [-1, 40, 33, -5], laptop: [2, 25, 17, -6] },
  { girl: '10', phone: [71, 41, 27, 5], laptop: [17.5, 26.5, 13, 4] },
  { girl: '06', phone: [1, 142, 29, -5], laptop: [83.5, 25, 14, 6] },
  { girl: '05', phone: [72, 140, 27, 5], laptop: [69.5, 26.5, 12.5, -4] },
  { girl: '02', phone: [46, 152, 37, -4], laptop: [8.5, 43, 19, -4] },
  { girl: '03', phone: [20, 151, 32, 4], laptop: [74, 43, 17, 4] },
  { girl: 'gowri', phone: [27, 32, 46, -2], laptop: [40.5, 0, 19.5, -2] },
  { img: 'masks/35', phone: [2, 28, 22, -14], laptop: [2, 17.5, 9, -14] },
  { img: 'masks/25', phone: [76, 33, 22, 12], laptop: [88, 16.5, 9.5, 12] },
  { img: 'masks/13', phone: [0, 76, 18, -10], laptop: [29.5, 48.5, 11.5, -9] },
  { img: 'masks/21', phone: [81, 75, 18, 11], laptop: [59.5, 49, 11.5, 8] },
  { img: 'masks/04', phone: [38, 143, 24, -4], laptop: [43.5, 53.5, 13, -3] },
  { img: 'masks/40', phone: [3, 186, 24, -9], laptop: [24.5, 58, 10, 10] },
  { img: 'masks/30', phone: [74, 185, 24, 9], laptop: [66, 59, 9.5, -10] },
  { img: 'ink/cherries', phone: [42, 190, 13, 8], laptop: [40.5, 47.5, 5.5, 8] },
  { img: 'ink/drink', phone: [62, 190, 12, 7], laptop: [55, 46.5, 5, 6] },
  { img: 'ink/bow', phone: [27, 189, 14, -9], laptop: [37.5, 59.5, 6.5, -8] },
  { img: 'ink/music-notes', phone: [85, 120, 12, -6], laptop: [57, 60, 6.5, 6] },
];

/* Confetti: [left, top] for each bit. Every third one is a star. */
const OPENING_CONFETTI = {
  phone: [[92, 42], [52, 38], [48, 2], [10, 111], [94, 80], [5, 124], [14, 186], [95, 139], [50, 165], [88, 121], [30, 184]],
  laptop: [[73.5, 7], [4, 18], [70, 12], [9.5, 41], [95, 24], [74.5, 50], [73.5, 39], [10, 50], [50, 8], [94, 6], [30.5, 2], [88, 49]],
};

const PARTY_CONFETTI = {
  phone: [[4, 2], [92, 4], [94, 90], [12, 88], [90, 143], [50, 186], [90, 112], [90, 178]],
  laptop: [[37, 3], [59, 20], [22, 2], [66, 42], [72, 3], [50, 63], [92, 60], [1, 45], [97, 22], [33, 42], [20, 63], [80, 63]],
};
