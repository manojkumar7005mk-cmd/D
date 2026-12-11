// Sample data only. No real users, prices, or transactions.
const SECTIONS = {
  barter: {
    title: "Trade what you don't use",
    desc: "Swap items directly with people nearby. Cash top-ups are optional and shown as a demo only.",
    items: [
      { id: 1, emoji: "⌚", title: "Casio watch (good condition)", category: "Electronics", owner: "Ravi K.", wants: "Headphones or a monitor", price: 0, condition: "Good" },
      { id: 2, emoji: "🖥️", title: "24\" Dell monitor", category: "Electronics", owner: "Asha M.", wants: "Smartwatch or speaker", price: 0, condition: "Like new" },
      { id: 3, emoji: "🎧", title: "Wired over-ear headphones", category: "Electronics", owner: "Dev P.", wants: "Watch or keyboard", price: 0, condition: "Fair" },
      { id: 4, emoji: "📚", title: "Set of 6 novels", category: "Books", owner: "Meera S.", wants: "Board game or puzzle", price: 0, condition: "Good" }
    ]
  },
  affordable: {
    title: "Affordable second-hand",
    desc: "Buy and sell everyday items at fair prices.",
    items: [
      { id: 11, emoji: "🪑", title: "Wooden study chair", category: "Furniture", owner: "Karan T.", price: 1200, condition: "Good" },
      { id: 12, emoji: "🚲", title: "Kids' bicycle, 16 inch", category: "Sports", owner: "Ishaan R.", price: 2500, condition: "Good" },
      { id: 13, emoji: "🔌", title: "Desk lamp with USB port", category: "Home", owner: "Nisha G.", price: 350, condition: "Like new" },
      { id: 14, emoji: "👟", title: "Running shoes, size 9", category: "Clothing", owner: "Rohan B.", price: 900, condition: "Fair" }
    ]
  },
  handmade: {
    title: "Handmade with love",
    desc: "Crochet, crafts, and hobby creations from local makers.",
    items: [
      { id: 21, emoji: "🧶", title: "Crochet baby blanket", category: "Crochet", owner: "Lata V.", price: 1800, condition: "New" },
      { id: 22, emoji: "🧸", title: "Crochet amigurumi bear", category: "Crochet", owner: "Lata V.", price: 650, condition: "New" },
      { id: 23, emoji: "🏺", title: "Hand-painted ceramic mug", category: "Crafts", owner: "Sunil D.", price: 450, condition: "New" }
    ]
  },
  donations: {
    title: "Give what you can spare",
    desc: "Donate clothes, toys, blankets, and essentials. Food donations are not accepted in this demo.",
    items: [
      { id: 31, emoji: "👕", title: "Winter jackets (3)", category: "Clothing", owner: "Anonymous", price: 0, condition: "Good" },
      { id: 32, emoji: "🧸", title: "Children's toys, bag of 10", category: "Toys", owner: "Priya N.", price: 0, condition: "Good" },
      { id: 33, emoji: "🛏️", title: "Woollen blanket", category: "Household", owner: "Anonymous", price: 0, condition: "Good" }
    ]
  },
  repair: {
    title: "Repair and reuse",
    desc: "List broken electronics for repairers and refurbishers.",
    items: [
      { id: 41, emoji: "💻", title: "Laptop – won't power on", category: "Electronics", owner: "Sam L.", price: 500, condition: "Broken" },
      { id: 42, emoji: "📱", title: "Phone – cracked screen", category: "Electronics", owner: "Tara K.", price: 800, condition: "Broken" },
      { id: 43, emoji: "🔈", title: "Bluetooth speaker – no sound", category: "Electronics", owner: "Vikram S.", price: 300, condition: "Broken" }
    ]
  }
};

const MATCHES = [
  { a: "Casio watch", b: "24\" Dell monitor", score: 92, note: "Both owners are in the same area and listed each other's wants." },
  { a: "Wired headphones", b: "Casio watch", score: 74, note: "Watch owner accepts headphones; headphone owner needs a watch." }
];
