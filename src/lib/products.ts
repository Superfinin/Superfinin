export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // in cents
  previewImage: string;
  templateFile: string;
  tags: string[];
  playerCount: string;
  printSize: string;
  pageCount: number;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "baby-bingo-woodland",
    name: "Woodland Baby Bingo",
    tagline: "16 unique bingo cards with woodland animals",
    description:
      "A crowd favourite! This set includes 16 unique bingo boards featuring adorable woodland creatures — foxes, owls, deer, hedgehogs, and more. Call out baby shower gifts as they're opened and watch guests compete to get BINGO first. Fully gender-neutral in earthy greens and warm browns.",
    price: 1000,
    previewImage: "/previews/baby-bingo-woodland.png",
    templateFile: "/templates/baby-bingo-woodland.pdf",
    tags: ["bingo", "woodland", "gifts", "crowd-favourite"],
    playerCount: "Up to 16 players",
    printSize: "5×7 inches",
    pageCount: 16,
    featured: true,
  },
  {
    id: "baby-bingo-celestial",
    name: "Celestial Baby Bingo",
    tagline: "16 unique bingo cards with stars, moons & suns",
    description:
      "Dreamy and modern, this celestial-themed bingo set features 16 unique boards with stars, crescent moons, suns, and planets in a soft navy and gold palette. Perfect for a boho or celestial-themed baby shower.",
    price: 1000,
    previewImage: "/previews/baby-bingo-celestial.png",
    templateFile: "/templates/baby-bingo-celestial.pdf",
    tags: ["bingo", "celestial", "boho", "gifts"],
    playerCount: "Up to 16 players",
    printSize: "5×7 inches",
    pageCount: 16,
    featured: false,
  },
  {
    id: "guess-baby-food",
    name: "Guess That Baby Food",
    tagline: "Blindfolded tasting game cards & score sheet",
    description:
      "One of the funniest shower games around! Print and cut 12 label cards, cover the jars, and let guests sniff and taste their way to victory. Includes a score sheet, instructions card, and bonus tie-breaker round. Works with any brand of baby food.",
    price: 1000,
    previewImage: "/previews/guess-baby-food.png",
    templateFile: "/templates/guess-baby-food.pdf",
    tags: ["tasting", "funny", "interactive"],
    playerCount: "Any number",
    printSize: "4×4 inches (labels) + 8.5×11 score sheet",
    pageCount: 4,
    featured: true,
  },
  {
    id: "word-scramble",
    name: "Baby Word Scramble",
    tagline: "50 scrambled baby words — race to unscramble them all",
    description:
      "A classic brain-teaser that works for every age group. This sheet features 50 scrambled baby-related words with an answer key included. First person to unscramble all 50 wins. Simple to run, zero prep.",
    price: 1000,
    previewImage: "/previews/word-scramble.png",
    templateFile: "/templates/word-scramble.pdf",
    tags: ["word-game", "solo", "easy-prep"],
    playerCount: "Any number",
    printSize: "8.5×11 inches",
    pageCount: 2,
    featured: false,
  },
  {
    id: "price-is-right",
    name: "Baby Price Is Right",
    tagline: "Guess the price of 20 popular baby products",
    description:
      "Who knows how much a Snoo Smart Sleeper costs? This game tests guests' knowledge of modern baby gear. Includes a 20-item price list (with blanks for guessing), answer key, and tiebreaker card. Whoever gets closest without going over wins!",
    price: 1000,
    previewImage: "/previews/price-is-right.png",
    templateFile: "/templates/price-is-right.pdf",
    tags: ["trivia", "funny", "prizes"],
    playerCount: "Any number",
    printSize: "8.5×11 inches",
    pageCount: 3,
    featured: false,
  },
  {
    id: "nursery-rhyme-quiz",
    name: "Nursery Rhyme Quiz",
    tagline: "Fill in the missing words from 20 classic rhymes",
    description:
      "How well do your guests remember their childhood nursery rhymes? This quiz presents the first line of 20 classic rhymes and guests must fill in the rest. Includes a fun scoring rubric and answer key. Works great for mixed-age groups.",
    price: 1000,
    previewImage: "/previews/nursery-rhyme-quiz.png",
    templateFile: "/templates/nursery-rhyme-quiz.pdf",
    tags: ["quiz", "all-ages", "nostalgic"],
    playerCount: "Any number",
    printSize: "8.5×11 inches",
    pageCount: 2,
    featured: false,
  },
  {
    id: "baby-trivia-cards",
    name: "Baby Trivia Cards",
    tagline: "60 trivia cards across 4 categories",
    description:
      "Four categories — Baby Animals, Baby Firsts, Famous TV Babies, and Baby Science — with 15 cards each. Print, cut, and play as teams or individuals. Includes a scoreboard sheet. Great for larger showers where you want competitive energy.",
    price: 1000,
    previewImage: "/previews/baby-trivia-cards.png",
    templateFile: "/templates/baby-trivia-cards.pdf",
    tags: ["trivia", "cards", "teams"],
    playerCount: "4–20 players",
    printSize: "3×5 inches (cards) + 8.5×11 scoreboard",
    pageCount: 8,
    featured: true,
  },
  {
    id: "diaper-raffle-tickets",
    name: "Diaper Raffle Tickets",
    tagline: "50 perforated raffle tickets with woodland design",
    description:
      "Encourage guests to bring a pack of diapers by offering raffle entries! This set includes 50 beautifully designed raffle tickets (guest keeps half, drops half in a jar). Woodland theme with hedgehogs and mushrooms. Print on cardstock for best results.",
    price: 1000,
    previewImage: "/previews/diaper-raffle.png",
    templateFile: "/templates/diaper-raffle.pdf",
    tags: ["raffle", "diapers", "woodland"],
    playerCount: "Any number",
    printSize: "2×4 inches per ticket",
    pageCount: 5,
    featured: false,
  },
  {
    id: "mad-libs",
    name: "Baby Shower Mad Libs",
    tagline: "10 hilarious fill-in-the-blank story cards",
    description:
      "Collect words from different guests (nouns, verbs, adjectives) then read the stories aloud for guaranteed laughs. Includes 10 unique story cards on topics like 'A Day in Baby's Life' and 'Parenting Advice from a 5-Year-Old'. Always a hit.",
    price: 1000,
    previewImage: "/previews/mad-libs.png",
    templateFile: "/templates/mad-libs.pdf",
    tags: ["funny", "crowd-favourite", "interactive"],
    playerCount: "Any number",
    printSize: "5×7 inches",
    pageCount: 10,
    featured: true,
  },
  {
    id: "emoji-pictionary",
    name: "Baby Emoji Pictionary",
    tagline: "Decode 30 baby phrases using only emojis",
    description:
      "Can you guess 'Rock-a-Bye Baby' from 🪨🎵👶? This modern twist on pictionary has 30 baby-themed phrases encoded as emoji sequences. Includes answer key. Teams race to decode the most in 5 minutes. No prep, no drawing required.",
    price: 1000,
    previewImage: "/previews/emoji-pictionary.png",
    templateFile: "/templates/emoji-pictionary.pdf",
    tags: ["emoji", "modern", "teams", "easy-prep"],
    playerCount: "Any number",
    printSize: "8.5×11 inches",
    pageCount: 2,
    featured: false,
  },
  {
    id: "dont-say-baby",
    name: "Don't Say Baby Clothespin Cards",
    tagline: "30 instruction cards for the classic clothespin game",
    description:
      "Each guest gets a clothespin when they arrive. If someone catches you saying 'baby' they steal your pin. Most pins at the end wins. Includes 30 beautiful instruction cards to hand out (perfect for larger showers) plus a prize certificate.",
    price: 1000,
    previewImage: "/previews/dont-say-baby.png",
    templateFile: "/templates/dont-say-baby.pdf",
    tags: ["clothespin", "ongoing", "classic"],
    playerCount: "Any number",
    printSize: "3.5×2 inches (business card size)",
    pageCount: 3,
    featured: false,
  },
  {
    id: "baby-predictions",
    name: "Baby Predictions Cards",
    tagline: "25 prediction cards — open again on baby's 1st birthday",
    description:
      "Guests fill in predictions for the baby — height, hair color, first word, first hobby, and more. Cards are collected and sealed for the parents to open on the baby's first birthday. A keepsake game that lasts a lifetime. Celestial design.",
    price: 1000,
    previewImage: "/previews/baby-predictions.png",
    templateFile: "/templates/baby-predictions.pdf",
    tags: ["keepsake", "predictions", "celestial", "sentimental"],
    playerCount: "Any number",
    printSize: "4×6 inches",
    pageCount: 5,
    featured: false,
  },
  {
    id: "wishes-for-baby",
    name: "Wishes for Baby Cards",
    tagline: "30 heartfelt wish cards for parents to keep forever",
    description:
      "A sentimental alternative to a guestbook. Each guest writes their best wish, life advice, or favourite memory for the new baby. Collected and bound by the parents into a memory book. Includes 30 cards with prompts and a beautiful envelope design.",
    price: 1000,
    previewImage: "/previews/wishes-for-baby.png",
    templateFile: "/templates/wishes-for-baby.pdf",
    tags: ["keepsake", "sentimental", "guestbook"],
    playerCount: "Any number",
    printSize: "4×6 inches",
    pageCount: 6,
    featured: false,
  },
  {
    id: "how-big-is-belly",
    name: "How Big is the Belly?",
    tagline: "Ribbon measuring game with 30 guess strips",
    description:
      "Guests cut a ribbon they think matches the circumference of the mom-to-be's belly. Closest guess wins! Includes 30 printable guess strips with spaces for names, a measuring tape guide card, and a fun 'reveal' ceremony script for the host.",
    price: 1000,
    previewImage: "/previews/how-big-is-belly.png",
    templateFile: "/templates/how-big-is-belly.pdf",
    tags: ["physical", "funny", "belly", "crowd-favourite"],
    playerCount: "Up to 30 players",
    printSize: "2×8.5 inches (strips) + 4×6 guide",
    pageCount: 4,
    featured: false,
  },
  {
    id: "baby-name-tags",
    name: "Baby Animal Name Tags",
    tagline: "30 name tags with matching memory game",
    description:
      "Each guest gets a name tag with a baby animal. The twist: they must find the guest with the matching adult animal (e.g., 'kitten' finds 'cat'). A great icebreaker for guests who don't know each other! Includes 30 name tags (15 pairs) and a host guide.",
    price: 1000,
    previewImage: "/previews/baby-name-tags.png",
    templateFile: "/templates/baby-name-tags.pdf",
    tags: ["icebreaker", "name-tags", "memory"],
    playerCount: "Up to 30 players",
    printSize: "3×4 inches (badge size)",
    pageCount: 4,
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
