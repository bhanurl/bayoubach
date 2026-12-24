/* Everything the site says about the trip. Change a time, a name or a link here
   and it updates everywhere, including the pink menu.

   time, title, note   what shows on the page
   menu                the shorter name on the pink menu
   art or stitch       the picture: a file in ink/ or a pattern in stitches.js
   size                [width on phones in %, height on laptops in px]
   {name}              a name from PEOPLE below; pointing at it throws her stickers */

const PASSWORD = 'bayoubach';

const DAYS = [
  {
    id: 'thu',
    day: 'Thursday',
    name: 'The Arrival',
    dress: [
      { when: 'Night', wear: 'Cute jeans and Mardi Gras accents: purple, green and gold', colors: ['#6F4596', '#3E8A4E', '#DDA52B'] },
    ],
    playlists: [
      {
        title: 'Thursday',
        url: 'https://open.spotify.com/playlist/5W0Z6nFUOA3XkD38mz0OXW',
        slug: 'thursday',
        circling: ['paper/envelope', 'ink/palm', 'paper/save-the-date', 'paper/envelope', 'ink/palm', 'paper/save-the-date'],
      },
    ],
    plan: [
      { time: '12-1 PM', title: 'Check-in', note: 'Find your room and settle in.', menu: 'Check In', stitch: 'key', size: [74, 161] },
      { time: '3-4 PM', title: 'Magazine Street', note: 'Vintage shops and a stroll.', menu: 'Magazine Street', art: 'bow', size: [84, 147], tilt: -5 },
      { time: '6-7 PM', title: 'Dinner', note: 'Restaurant to be announced.', menu: 'Dinner', art: 'cherries', size: [66, 154], tilt: 6 },
      { time: '9 PM-12 AM', title: 'Bourbon Street', note: 'Our first night out.', menu: 'Bourbon St.', stitch: 'lamp', size: [62, 182], extra: 'music-notes' },
    ],
  },
  {
    id: 'fri',
    day: 'Friday',
    name: 'The Main Event',
    dress: [
      { when: 'Day', wear: 'White and jeans for everyone. The bride wears something blue.', colors: ['#FFFFFF', '#5B7FA6'] },
      { when: 'Night', wear: 'Everyone in black, the bride in white', colors: ['#1E181C', '#FFFFFF'] },
    ],
    plan: [
      { time: '10 AM', title: 'Brunch & booze', note: 'Organized by {tatiana}.', menu: 'Brunch & Booze', art: 'drink', size: [62, 182], tilt: 6 },
      { time: '12-4 PM', title: 'Galleries & jazz bars', note: '{audrey}’s lineup. Official route TBA.', menu: 'Galleries & Jazz', stitch: 'trumpet', size: [98, 175] },
      {
        theme: 'Black Swan',
        intro: 'Friday night is',
        lettering: 'theme-black-swan',
        art: 'black-swan',
        note: 'Everyone in black, the bride in white.',
        playlists: [
          {
            title: 'Black Swan: getting gorgeous',
            url: 'https://open.spotify.com/playlist/0xAIP2IfHe5D6JkZfzKGu1',
            slug: 'getting-gorgeous',
            circling: ['ink/gator-bride', 'ink/gator-groom', 'ink/gator-bride', 'ink/gator-groom', 'ink/gator-bride', 'ink/gator-groom'],
          },
          {
            title: 'Black Swan: out the door',
            url: 'https://open.spotify.com/playlist/5uLTChfYAIPfmKFT9vCeJI',
            slug: 'out-the-door',
            circling: ['girls/03b', 'girls/08a', 'girls/01a', 'girls/09a', 'girls/07b', 'girls/04a'],
          },
        ],
      },
      { time: '5-7 PM', title: 'Get ready', note: 'Prepare to shake ass.', menu: 'Get Ready', art: 'lamppost', size: [26, 182], tilt: 5 },
      { time: '7:30 PM', title: 'Private chef dinner', note: 'Dinner and cocktails at the house.', menu: 'Chef Dinner', stitch: 'coupe', size: [66, 175] },
      { time: '10 PM', title: 'Burlesque show', note: 'Get risqué with the girls.', menu: 'Burlesque Show', art: 'showgirl', size: [60, 189], tilt: 4 },
      { time: '11:30 PM-2 AM', title: 'Bar hop', note: 'And maybe the casino.', menu: 'Bar Hop / Casino', stitch: 'mask', size: [98, 133] },
    ],
  },
  {
    id: 'sat',
    day: 'Saturday',
    name: 'The Recovery',
    theme: { name: 'Girls Gone Mild', intro: 'Saturday is', lettering: 'theme-girls-gone-mild' },
    dress: [
      { when: 'Day', wear: 'A swimsuit and a comfy fit, in greens and browns', colors: ['#7C8A3A', '#4E5B2C', '#8A5A36'] },
      { when: 'Night', wear: 'Matching silk pajamas', colors: ['#F1B0AC'] },
    ],
    playlists: [
      {
        title: 'Girls Gone Mild',
        url: 'https://open.spotify.com/playlist/0XZT9ADtR0c5yhAyxhKfCC',
        slug: 'girls-gone-mild',
        circling: ['paper/bar-martinis', 'paper/bar-vodka', 'paper/bar-gator', 'paper/bar-jar', 'paper/bar-plant', 'paper/bar-shaker'],
      },
    ],
    plan: [
      { time: '10 AM', title: 'Pool & crafts', note: 'A slow morning at the house.', menu: 'Pool & Crafts', art: 'palm', size: [78, 182], tilt: 4 },
      { time: '12-2 PM', title: 'Seafood boil', note: 'Roll up your sleeves.', menu: 'Seafood Boil', stitch: 'lobster', size: [72, 182] },
      { time: '2-6 PM', title: 'Café du Monde & the market', note: 'Beignets first, then a bop around town.', menu: 'Café du Monde', art: 'church', size: [98, 182], tilt: -3 },
      { time: '6-10 PM', title: 'Spa night', note: 'Thai food and a princess movie.', menu: 'Spa Night', art: 'shell', size: [80, 133], tilt: 6 },
    ],
  },
  {
    id: 'sun',
    day: 'Sunday',
    name: 'The Farewell',
    plan: [
      { time: 'All day', title: 'Slow goodbyes', note: 'Easy plans for anyone with a late flight.', menu: 'Slow Goodbyes', art: 'gator-party-hat', size: [118, 119], tilt: -3 },
    ],
    comingSoon: 'being added soon: oysters and a photo booth',
  },
];

/* Pictures for the back of each ticket. Put the files in a folder called boards/
   and list them here, for example: fri: ['boards/fri-1.jpg', 'boards/fri-2.jpg'] */
const MOOD_BOARDS = { thu: [], fri: [], sat: [] };

const PACKING = [
  'Thursday night: cute jeans, Mardi Gras accents',
  'Friday day: white and jeans (bride: something blue)',
  'Friday night: Black Swan, all black (bride: white)',
  'Saturday day: swimsuit and a comfy fit, greens and browns',
  'Saturday night: matching silk pajamas',
  'Sunday: comfy black travel set',
];

/* girl is her sticker number in girls/. Leave it empty and masks fly out instead. */
const PEOPLE = {
  tatiana: { name: 'Captain Tatiana', girl: '05' },
  audrey: { name: 'Audrey', girl: '' },
};
