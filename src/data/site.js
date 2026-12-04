export const series = {
  title: 'I Made Friends with the 2nd Prettiest Girl in My Class',
  shortTitle: 'Midnight with Umi',
  jpTitle: 'クラスで2番目に可愛い女の子と友だちになった',
  romaji: 'Kurasu de Nibanme ni Kawaii Onnanoko to Tomodachi ni Natta',
  author: 'Rin Ono',
  originalStory: 'Takata',
  characterDesign: 'Azuri Hyuga',
  genre: ['Romance', 'Slice of life', 'School', 'Slow burn'],
  disclaimer:
    'This is an unofficial fan-made website created out of appreciation for the series. All original characters and copyrighted materials belong to their respective creators and rights holders.',
}

export const navLinks = [
  { label: 'Story', href: '#story' },
  { label: 'Characters', href: '#characters' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Atmosphere', href: '#atmosphere' },
]

export const characters = [
  {
    id: 'maki',
    index: '01',
    name: 'Maki Maehara',
    jp: '前原 真樹',
    reading: 'Maehara Maki',
    role: 'The quiet observer',
    accent: 'twilight',
    image: '/art/maki.webp',
    imagePosition: '48% 38%',
    kanji: '真',
    tags: ['Quiet', 'B-grade movies', 'Keeps to himself'],
    description:
      'Maki knows the quiet routes. He takes the edge of the hallway, the end of the row, the seat closest to the door. B-grade movies are a safe place—stories that ask nothing of him. He never expects the year to change. Then someone pulls up a chair.',
    quote: 'He never expected the year to change. Then someone pulled up a chair.',
    note: 'First friend: Umi',
  },
  {
    id: 'umi',
    index: '02',
    name: 'Umi Asanagi',
    jp: '朝凪 海',
    reading: 'Asanagi Umi',
    role: 'The second prettiest',
    accent: 'pink',
    image: '/art/umi.webp',
    imagePosition: '50% 35%',
    kanji: '海',
    tags: ['Cheerful', 'Popular', 'A softer side'],
    description:
      'Umi is the girl at the center of the room: cheerful, popular, and used to being called the second prettiest in class. Around Maki, the polish comes off. She laughs louder, argues about movies, and lets the quiet version of herself be seen.',
    quote: 'The class sees the second prettiest. Maki sees Umi.',
    note: 'Secret: a fellow B-movie enthusiast',
  },
]

export const timeline = [
  {
    number: '01',
    tag: 'A chance meeting',
    title: 'The same shelf',
    text: 'A video store, a familiar aisle, and two people reaching for the same kind of story. Neither of them expects the conversation to last.',
    icon: 'Sparkles',
  },
  {
    number: '02',
    tag: 'Shared interests',
    title: 'The same frequency',
    text: 'B-grade movies, games, manga—small discoveries that make the distance between them feel a little less impossible.',
    icon: 'Film',
  },
  {
    number: '03',
    tag: 'A Friday ritual',
    title: 'After the bell',
    text: 'One Friday becomes another. A walk home, a familiar room, a movie neither of them has to explain.',
    icon: 'CalendarDays',
  },
  {
    number: '04',
    tag: 'Growing friendship',
    title: 'The space between',
    text: 'Friendship grows in the ordinary: saved seats, inside jokes, and the relief of being known without performing.',
    icon: 'Coffee',
  },
  {
    number: '05',
    tag: 'Something softer',
    title: 'A quiet turn',
    text: 'The line between friend and something more begins to blur—not with a grand gesture, but with a pause that lasts a little too long.',
    icon: 'Heart',
  },
]

export const galleryItems = [
  {
    id: 'cover',
    src: '/art/gallery-cover.webp',
    width: 900,
    height: 1350,
    category: 'Color',
    title: 'The cover that started it',
    caption: 'A smile, a phone, and a secret waiting just out of frame.',
  },
  {
    id: 'classroom',
    src: '/art/gallery-classroom.webp',
    width: 900,
    height: 1350,
    category: 'Color',
    title: 'Before the noise',
    caption: 'The classroom is full. Maki is already somewhere else.',
  },
  {
    id: 'spread',
    src: '/art/gallery-spread.webp',
    width: 1800,
    height: 1350,
    category: 'Together',
    title: 'Two screens, one conversation',
    caption: 'A message can make a room feel smaller—in the best way.',
  },
  {
    id: 'phone',
    src: '/art/gallery-phone.webp',
    width: 720,
    height: 1296,
    category: 'Details',
    title: 'A message waiting',
    caption: 'The small glow of being thought of.',
  },
  {
    id: 'umi',
    src: '/art/gallery-umi.webp',
    width: 760,
    height: 760,
    category: 'Portraits',
    title: 'The smile she saves',
    caption: 'The version of Umi that the rest of the class doesn’t get to see.',
  },
  {
    id: 'maki',
    src: '/art/gallery-maki.webp',
    width: 351,
    height: 581,
    category: 'Portraits',
    title: 'The quiet side',
    caption: 'Maki, listening more than he lets on.',
  },
  {
    id: 'window',
    src: '/art/gallery-window.webp',
    width: 900,
    height: 1350,
    category: 'Quiet',
    title: 'Light, falling softly',
    caption: 'A classroom afternoon that feels like it could last forever.',
  },
  {
    id: 'hallway',
    src: '/art/gallery-hallway.webp',
    width: 900,
    height: 1350,
    category: 'Together',
    title: 'The long way home',
    caption: 'Neither of them is in a hurry to end the conversation.',
  },
  {
    id: 'question',
    src: '/art/gallery-question.webp',
    width: 900,
    height: 1350,
    category: 'Quiet',
    title: 'A question in the air',
    caption: 'Some questions change the shape of a friendship.',
  },
  {
    id: 'monochrome',
    src: '/art/gallery-monochrome.webp',
    width: 900,
    height: 1350,
    category: 'Monochrome',
    title: 'The same story, in ink',
    caption: 'A quiet cover for a story that lives in the margins.',
  },
]

export const galleryFilters = [
  'All',
  'Color',
  'Portraits',
  'Together',
  'Quiet',
  'Details',
  'Monochrome',
]

export const moments = [
  {
    number: '01',
    title: 'The first Friday',
    text: 'A door left open. A movie neither of them watched all the way through.',
    tone: 'pink',
    icon: 'Film',
  },
  {
    number: '02',
    title: 'The quiet between',
    text: 'Some silences are not empty. Some are the whole point.',
    tone: 'blue',
    icon: 'Moon',
  },
  {
    number: '03',
    title: 'The walk home',
    text: 'The streetlights come on, and neither of them hurries.',
    tone: 'cream',
    icon: 'Footprints',
  },
]

export const closingQuote =
  'Some feelings arrive quietly, like someone pulling up a chair beside you.'
