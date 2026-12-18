/* Every word on the page, and the content each block is built from. Edit here; the markup follows.
   Lines given as arrays are set on separate lines (a <br> between them). */

export type Link = [text: string, href: string];
export type BitKind = 'basil' | 'pep' | 'olive' | 'chili';
export type StepIcon = 'slice' | 'flame' | 'helmet' | 'bell';

export type MenuItem = { name: string; desc: string; price: number; tags: string[]; tile: string; image: string };
export type Review = { stars: number; title: string; text: string; pie: string; name: string; where: string; face: string };

export const DATA = {
  header: {
    brand: 'Crust Rush',
    nav: [['Menu', '#menu'], ['How it works', '#delivery']] as Link[],
    hours: ['Every day', '11am – 2am'],
    cta: ['Order now', '#order'] as Link
  },
  hero: {
    title: ['Fired in', '25 minutes'],
    pills: [
      { text: 'Delivery on us', x: '-7%', y: '30%', r: -9 },
      { text: 'Or it’s free', x: '74%', y: '-2%', r: 4 },
      { text: 'Open till 2am', x: '78%', y: '79%', r: -6 }
    ],
    pizza: 'img/pizza-hero.webp',
    rider: 'img/courier.webp',
    /* loose toppings: kind, position, size in design px, base angle, float period in seconds */
    bits: [
      { k: 'basil', x: '21%', y: '60%', s: 54, a: -24, t: 7 }, { k: 'pep', x: '24%', y: '76%', s: 46, a: 0, t: 5.5 },
      { k: 'olive', x: '9%', y: '82%', s: 30, a: 0, t: 6.5 }, { k: 'chili', x: '80%', y: '60%', s: 60, a: 18, t: 6 },
      { k: 'basil', x: '88%', y: '79%', s: 40, a: 140, t: 7.5 }, { k: 'pep', x: '73%', y: '80%', s: 34, a: 0, t: 5 },
      { k: 'olive', x: '30%', y: '50%', s: 24, a: 0, t: 8 }, { k: 'pep', x: '68%', y: '46%', s: 26, a: 0, t: 6.8 }
    ] as { k: BitKind; x: string; y: string; s: number; a: number; t: number }[]
  },
  ribbon: ['Fired in 25 minutes', 'Or it’s free', 'Stone-baked since 2016', 'Slices from $4'],
  about: {
    label: 'About the kitchen',
    text: 'We’re a tiny pizza kitchen with one stone oven and a stopwatch we take far too seriously. The dough rests for 48 hours, every pie is baked in 90 seconds, and then a rider races it to your door while it’s still too hot to touch.',
    facts: [{ text: '48h dough', r: 5 }, { text: 'Stone-baked at 450°', r: -6 }, { text: '12 000 slices a month', r: 4 }]
  },
  conveyor: [
    { tile: 'var(--c-tomato)', image: 'img/pizza-margherita.webp', alt: 'Margherita pizza' },
    { tile: 'var(--c-ink)', ink: 'var(--c-yellow)', big: '450°', note: ['Oak and beech', 'One oven'] },
    { tile: 'var(--c-yellow)', image: 'img/courier.webp', art: true, alt: 'Courier on a red scooter' },
    { tile: 'var(--c-basil)', image: 'img/pizza-garden.webp', alt: 'Vegetable pizza' },
    { tile: 'var(--c-paper)', ink: 'var(--c-tomato)', big: '48h', note: ['Slow dough', 'Every day'] },
    { tile: 'var(--c-yellow)', image: 'img/pizza-diavola.webp', alt: 'Spicy salami pizza' },
    { tile: 'var(--c-tomato)', ink: 'var(--c-cream)', big: '25′', note: ['Door to door', 'Or it’s free'] },
    { tile: 'var(--c-sand)', image: 'img/pizza-funghi.webp', alt: 'Mushroom pizza' }
  ] as { tile: string; ink?: string; image?: string; alt?: string; art?: boolean; big?: string; note?: [string, string] }[],
  menu: {
    label: 'Tonight’s menu',
    title: ['Straight from', 'the fire'],
    filters: ['All', 'Classic', 'Spicy', 'Veggie', 'Meat', 'New'],
    items: [
      { name: 'The Classic', desc: 'San Marzano · Fior di latte · Basil', price: 14, tags: ['Classic', 'Veggie'], tile: 'var(--c-yellow)', image: 'img/pizza-margherita.webp' },
      { name: 'Triple Pep', desc: 'Layered pepperoni · Melted mozzarella', price: 17, tags: ['Classic', 'Meat'], tile: 'var(--c-tomato)', image: 'img/pizza-pepperoni.webp' },
      { name: 'Fire Starter', desc: 'Hot salami · Chili flakes · Olives', price: 18, tags: ['Spicy', 'Meat'], tile: 'var(--c-ink)', image: 'img/pizza-diavola.webp' },
      { name: 'Green Machine', desc: 'Sweet peppers · Cherry tomato · Olives', price: 16, tags: ['Veggie'], tile: 'var(--c-basil)', image: 'img/pizza-garden.webp' },
      { name: 'Honey Drip', desc: 'Four cheeses · Spicy honey', price: 17, tags: ['Spicy', 'New'], tile: 'var(--c-sand)', image: 'img/pizza-cheese.webp' },
      { name: 'Mushroom King', desc: 'Roasted mushrooms · Garlic cream · Thyme', price: 16, tags: ['Veggie', 'New'], tile: 'var(--c-yellow)', image: 'img/pizza-funghi.webp' }
    ] as MenuItem[],
    end: { title: ['Can’t decide?', 'Split it in two.'], pills: ['Any two pies', 'Same price'], cta: ['Order now', '#order'] as Link }
  },
  delivery: {
    label: 'How it works',
    title: ['From order to door', 'in four moves'],
    minutes: 25,
    /* x: where the name sits on desktop; pad: its inset on phones (odd steps from the right) */
    steps: [
      { a: 'Choose', b: 'your pie', icon: 'slice', text: 'Pick a full pie or a couple of slices. Takes about a minute.', status: 'Ticket’s in', x: '52%', pad: '7%' },
      { a: 'Fire', b: 'it up', icon: 'flame', text: 'Into a 450° stone oven and straight out in 90 seconds.', status: 'In the fire', x: '13%', pad: '3%' },
      { a: 'Race', b: 'it over', icon: 'helmet', text: 'Boxed, strapped down and out on a scooter.', status: 'On the scooter', x: '42%', pad: '14%' },
      { a: 'Knock', b: 'knock', icon: 'bell', text: 'Steaming pizza at your door. Cash or card, your call.', status: 'At your door', x: '18%', pad: '9%' }
    ] as { a: string; b: string; icon: StepIcon; text: string; status: string; x: string; pad: string }[],
    end: 'Ding dong'
  },
  reviews: {
    label: 'Reviews',
    title: ['Said while', 'chewing'],
    stats: [
      { value: 4.9, decimals: 1, suffix: '', label: 'rating' },
      { value: 25, decimals: 0, suffix: ' min', label: 'on average' },
      { value: 96, decimals: 0, suffix: '%', label: 'on time' }
    ],
    items: [
      { stars: 5, title: 'Watched the clock hoping for a free pie. No luck.', text: 'Placed the order at 11:52, knocked at 12:14. The box was still scorching and the crust stayed crisp. I’ll try catching them out again next week.', pie: 'The Marg', name: 'Maya R.', where: 'Riverside', face: 'var(--c-yellow)' },
      { stars: 5, title: 'That spicy salami pie brought a tear to my eye.', text: 'Proper heat, not the mild kind. Reordered it the very next evening with hot honey drizzled over, which was bold or foolish. Still thinking about it.', pie: 'Hot Head', name: 'Dev K.', where: 'Downtown', face: 'var(--c-basil)' },
      { stars: 5, title: 'At last, a delivery pie that stays crisp.', text: 'Blistered char along the rim, sauce bursting with bright tomato, and zero sogginess. No clue how it survives a scooter ride this fresh.', pie: 'Double Pep', name: 'Tomás L.', where: 'Old Mill', face: 'var(--c-sand)' },
      { stars: 5, title: 'One slice at 1am after my shift. Lifesaver.', text: 'They remembered the extra basil note from last time without me typing it. The rider even waited calmly while I hunted down the gate code.', pie: 'The Marg, one slice', name: 'Priya S.', where: 'University', face: 'var(--c-yellow)' },
      { stars: 4, title: 'Knocked on the door before I found my wallet.', text: 'Four stars, mostly because my kitchen stove is now useless. Six whole pies for a birthday crowd of nine took them nineteen minutes flat.', pie: 'Six pies, one birthday', name: 'Jonas W.', where: 'North Park', face: 'var(--c-basil)' }
    ] as Review[]
  },
  faq: {
    label: 'Frequently asked',
    title: ['Fair', 'questions'],
    items: [
      { q: 'What happens if it runs past 25 minutes?', a: 'Then it’s on the house. The timer begins when you pay and stops the second we knock.' },
      { q: 'Which neighborhoods do you cover?', a: 'Downtown, Riverside, Old Mill, North Park and University. Anywhere within a quick scooter ride of Ember Lane is covered.' },
      { q: 'Can I order a single slice?', a: 'Yes. Slices start at $4 and delivery starts at a $12 minimum. Grabbing one slice on Ember Lane counts as lunch.' },
      { q: 'How late does the oven stay on?', a: 'Every single day from 11am until 2am. Our last delivery ticket goes out at 1:30am.' },
      { q: 'Do you make vegan or gluten-free pies?', a: 'Vegan mozzarella on any pie for $2. Gluten-free dough for $3, baked inside the same stone oven, so not safe for celiacs.' },
      { q: 'Does the rider accept cash?', a: 'Cash or card at your door, whichever you grab first. Every rider carries change for a twenty.' }
    ]
  },
  order: {
    title: 'Knock knock.',
    pills: ['25 min or it’s free', 'Cash or card'],
    lead: 'Dinner is 25 minutes away. Tell us where your door is.',
    ticket: 'Order ticket',
    number: '№ 0025',
    submit: 'Place the order',
    note: 'Free delivery, $12 minimum.',
    doorSays: 'Dinner!'
  },
  footer: {
    say: ['Alright, that’s', 'enough pizza talk.'],
    cta: ['Order now', '#order'] as Link,
    contact: ['Call the kitchen', '(555) 025-0025', 'tel:+15550250025'],
    cols: [
      { title: 'Menu', links: [['Tonight’s menu', '#menu'], ['How it works', '#delivery'], ['Reviews', '#reviews'], ['Questions', '#faq']] as Link[] },
      { title: 'Hours', rows: [['Every day', '11am – 2am'], ['Last order', '1:30am']] },
      { title: 'Find us', rows: [['88 Ember Lane']] }
    ] as { title: string; links?: Link[]; rows?: string[][] }[],
    legal: ['© 2026 Crust Rush Pizza Co.', 'Concept site. No pizza was ordered.', 'Made by alyanhassan'],
    brand: 'CRUST RUSH'
  }
};

export const money = (n: number) => '$' + n;
export const pad2 = (n: number) => String(n).padStart(2, '0');
