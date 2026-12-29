// EVERYTHING YOU'LL WANT TO CHANGE LIVES HERE. Edit, commit, and the site rebuilds itself.
export default {
  name: 'Quarter Past',
  founder: 'Tristan',
  url: 'https://trizzyanguizzy.github.io/quarterpast', // change when you own the domain
  // true  = shows the "opening" strip and asks Google not to list the site.
  // false = you're open. Do this only when you're registered, insured and ready to place a machine.
  preLaunch: true,
  openingLine: 'Quarter Past opens in 2027. These are the prices and promises I plan to open with.',
  insured: false,       // true adds "insured" to the site. Turn on only when the policy is active.
  phone: '',            // e.g. '(402) 555-0142'. Blank hides every phone link.
  email: '',            // e.g. 'hello@quarterpastvending.com'. Blank hides every email link.
  formEndpoint: '',     // paste your Formspree address here so requests reach your inbox
  instagram: '', facebook: '', tiktok: '', youtube: '', googleReviews: '',
  metaPixel: '', googleTag: '', // ad tracking. Blank = no tracking loads at all.

  // WHAT IT COSTS A LOCATION. The calculator, pricing page and questions page all read these.
  plan: {
    tooFew: 15,        // fewer people than this: I say no, kindly
    free: 40,          // this many people or more on a normal day: the machine is free
    two: 150,          // this many or more: two machines
    smallFee: 79,      // dollars a month for teams between tooFew and free
    waive: 350,        // the small-team fee is dropped in any month the machine sells this much
    share: 0.10,       // the part of sales (before sales tax) that the location decides about
    shareFrom: 400,    // the share is paid for any month the machine sells at least this much
    tax: 0.07,         // Omaha sales tax, already inside every price on the machine
  },
  // PROMISES. Change these only to something you will really do.
  fixDays: 2, visitWeeks: 2, answerDays: 7, priceNotice: 14, cancelDays: 30, removeDays: 14, missMax: 10,

  places: ['Omaha', 'Bellevue', 'Papillion', 'La Vista', 'Ralston', 'Elkhorn', 'Gretna', 'Bennington'],
  // Real reviews only, with permission. { quote:'', name:'', place:'' }
  reviews: [],
  // Machines that are out in the world. { name:'Vendetta', place:'A body shop in Ralston', first:'Barbecue chips' }
  machines: [],
  // Photo and video slots. Drop a file with this name into src/media (jpg, png, webp or mp4) and it appears.
  slots: {
    'tristan-portrait': 'You, waist up, next to a machine or holding a box of snacks. Daylight, plain shirt, looking at the camera.',
    'welcome-video': '45 seconds, phone upright: who you are, why snack machines, and the 3:15 refund promise.',
    'filling-video': '20 to 30 seconds: you opening the door and filling a row. Real sound, no music needed.',
    'refund-video': '15 seconds: a text comes in, you send the money back, show the clock.',
    'machine-front': 'Your first machine, straight on, full, lights on, nothing else in the frame.',
    'machine-label': 'Close-up of the label with your name and number on the machine.',
    'dates-check': 'Your hands turning a packet over to read the date.',
    'place-office': 'A machine in an office break room, with one person choosing something.',
    'place-warehouse': 'A machine on a shop or warehouse floor. Show the size of the room.',
    'place-apartment': 'A machine in an apartment lobby or clubhouse.',
    'place-gym': 'A machine near a gym entrance.',
    'place-waiting': 'A machine in a waiting room, seen from a chair.',
    'move-in-video': 'Time-lapse of a machine being delivered, leveled and filled. 20 to 40 seconds.',
    'garage': 'Where the snacks live before they go out: your shelves, tidy, labels facing front.',
  },
};
