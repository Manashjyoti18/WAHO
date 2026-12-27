export const BRAND_INFO = {
  name: "WAHO CAFE",
  subTitle: "STONES CORNER · BRISBANE",
  fullName: "WAHO CAFE — STONES CORNER",
  tagline: "Waffle House & Artisanal Coffee",
  address: "1/27 Stoneham Street, Stones Corner, Brisbane, QLD, Australia",
  shortAddress: "1/27 Stoneham St, Stones Corner QLD",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=1/27+Stoneham+Street,+Stones+Corner+Brisbane+QLD",
  instagram: "@wahocafe",
  facebook: "WAHO Cafe Stones Corner",
  badgeLogo: "/assets/logo.jpg"
};

export const MENU_CATEGORIES = [
  { id: "ALL", label: "ALL" },
  { id: "BREAKFAST", label: "BREAKFAST" },
  { id: "BRUNCH", label: "BRUNCH" },
  { id: "LUNCH", label: "LUNCH" },
  { id: "COFFEE", label: "COFFEE" },
  { id: "DRINKS", label: "DRINKS" },
  { id: "SWEETS", label: "SWEETS" }
];

export const MENU_ITEMS = [
  {
    id: "m1",
    name: "The WAHO Grand Feast Platter",
    category: "BRUNCH",
    price: 29.50,
    description: "Our signature feast featuring golden Belgian waffles, buttermilk fried chicken, smoked crispy bacon, smashed avocado dip, fresh fruit parfait & two espresso coffees.",
    image: "/assets/468401137_17932982885958057_583501526043648119_n.jpg",
    tags: ["Signature Dish", "Chef's Special", "Feast for 2"],
    popular: true,
    customizations: [
      { name: "Extra Maple Syrup", price: 2.00 },
      { name: "Extra Fried Chicken Piece", price: 6.00 },
      { name: "Gluten Free Waffle Base", price: 3.00 }
    ]
  },
  {
    id: "m2",
    name: "Signature Swan Latte",
    category: "COFFEE",
    price: 5.50,
    description: "Handcrafted single-origin espresso poured with silky micro-foam swan art, golden crema, and chocolate notes.",
    image: "/assets/487038338_17947228841958057_2163700909663566798_n.jpg",
    tags: ["Artisanal Coffee", "Single Origin"],
    popular: true,
    customizations: [
      { name: "Oat Milk", price: 0.80 },
      { name: "Almond Milk", price: 0.80 },
      { name: "Extra Shot Espresso", price: 1.00 }
    ]
  },
  {
    id: "m3",
    name: "Shaved Belgian Mocha",
    category: "COFFEE",
    price: 6.00,
    description: "Espresso combined with velvety steamed milk, topped with freshly shaved dark chocolate flakes and cocoa dusting.",
    image: "/assets/468413337_17932982780958057_7234019695466018163_n.jpg",
    tags: ["House Favorite", "Rich Chocolate"],
    popular: true,
    customizations: [
      { name: "Whipped Cream", price: 1.00 },
      { name: "Double Chocolate Shavings", price: 1.50 }
    ]
  },
  {
    id: "m4",
    name: "Artisanal Flat White",
    category: "COFFEE",
    price: 5.20,
    description: "Locally roasted bean blend extracted to perfection, folded into micro-textured velvet milk with delicate leaf art.",
    image: "/assets/468335753_17932982834958057_7744716577541786972_n.jpg",
    tags: ["Local Roast", "Barista Classic"],
    popular: false,
    customizations: [
      { name: "Decaf", price: 0.50 },
      { name: "Soy Milk", price: 0.80 }
    ]
  },
  {
    id: "m5",
    name: "Belgian Sugar Waffle & Berries",
    category: "SWEETS",
    price: 16.00,
    description: "Warm Liege waffle with caramelized pearl sugar pockets, whipped mascarpone, fresh strawberries & house berry coulis.",
    image: "/assets/468401137_17932982885958057_583501526043648119_n.jpg",
    tags: ["Vegetarian", "Sweet Classic"],
    popular: true,
    customizations: [
      { name: "Vanilla Ice Cream Scoop", price: 3.50 },
      { name: "Warm Nutella Drizzle", price: 2.50 }
    ]
  },
  {
    id: "m6",
    name: "Southern Fried Chicken Waffle",
    category: "LUNCH",
    price: 22.50,
    description: "Crispy double-dredged buttermilk chicken stacked on a golden waffle with spicy maple glaze and pickled cucumber.",
    image: "/assets/468401137_17932982885958057_583501526043648119_n.jpg",
    tags: ["Crowd Favorite", "Savory & Sweet"],
    popular: true,
    customizations: [
      { name: "Crispy Bacon Strip", price: 4.00 },
      { name: "Extra Chipotle Glaze", price: 1.50 }
    ]
  },
  {
    id: "m7",
    name: "Avocado & Poached Eggs Waffle",
    category: "BREAKFAST",
    price: 19.50,
    description: "Freshly smashed avocado, micro-herbs, lemon wedge, and poached free-range eggs on a savory herb waffle.",
    image: "/assets/468401137_17932982885958057_583501526043648119_n.jpg",
    tags: ["Fresh Brunch", "Vegetarian"],
    popular: false,
    customizations: [
      { name: "Side Bacon", price: 4.00 },
      { name: "Grilled Halloumi", price: 4.50 }
    ]
  },
  {
    id: "m8",
    name: "Stones Corner Iced Cold Brew",
    category: "DRINKS",
    price: 7.00,
    description: "Steeped for 18 hours using single-origin beans, served over hand-cut ice with citrus notes.",
    image: "/assets/724685149_17997118154958057_1586832877138464685_n.jpg",
    tags: ["18-Hour Brew", "Refreshing"],
    popular: false,
    customizations: [
      { name: "Add Sweet Cream Foam", price: 1.20 }
    ]
  },
  {
    id: "m9",
    name: "Kids Waffle Bites & Parfait",
    category: "BREAKFAST",
    price: 12.00,
    description: "Bite-sized waffle pieces served with honey, fresh strawberries, and fruit yogurt bowl for little café lovers.",
    image: "/assets/468335108_17932983107958057_3405434652803203328_n.jpg",
    tags: ["Kids Favorite", "Family Friendly"],
    popular: false,
    customizations: [
      { name: "Chocolate Dip", price: 1.50 }
    ]
  }
];

export const WHATS_ON_STORIES = [
  {
    id: "w1",
    category: "SPECIAL",
    date: "Stones Corner Edition",
    title: "The Ultimate Weekend Waffle Platter",
    description: "Crafted for sharing — golden waffles, fried chicken, bacon, smashed avocado and dual specialty coffees under the Stones Corner sun.",
    image: "/assets/468401137_17932982885958057_583501526043648119_n.jpg"
  },
  {
    id: "w2",
    category: "EVENT",
    date: "Community & Celebrations",
    title: "Grand Opening & Warm Moments",
    description: "Thank you to our Brisbane community for making WAHO Cafe your favorite morning ritual at 1/27 Stoneham Street.",
    image: "/assets/469865060_480676075054245_7134608363034509376_n.jpg"
  },
  {
    id: "w3",
    category: "COFFEE CRAFT",
    date: "Barista Spotlight",
    title: "Swan Latte & Shaved Chocolate Mocha",
    description: "Every cup is poured with intention. Micro-texture milk, single-origin espresso, and artisanal chocolate shavings.",
    image: "/assets/487038338_17947228841958057_2163700909663566798_n.jpg"
  }
];

export const GALLERY_IMAGES = [
  { src: "/assets/468401137_17932982885958057_583501526043648119_n.jpg", title: "WAHO Grand Platter", category: "BRUNCH" },
  { src: "/assets/724685149_17997118154958057_1586832877138464685_n.jpg", title: "Stones Corner Facade", category: "ATMOSPHERE" },
  { src: "/assets/487038338_17947228841958057_2163700909663566798_n.jpg", title: "Swan Latte Art", category: "COFFEE" },
  { src: "/assets/471326561_489723547482831_6963460241004875531_n.jpg", title: "Waffle House Neon Sign", category: "INTERIOR" },
  { src: "/assets/468335753_17932982834958057_7744716577541786972_n.jpg", title: "Barista Craft Coffee", category: "COFFEE" },
  { src: "/assets/469865060_480676075054245_7134608363034509376_n.jpg", title: "Evening Lights at WAHO", category: "CELEBRATION" },
  { src: "/assets/468413337_17932982780958057_7234019695466018163_n.jpg", title: "Shaved Chocolate Mocha", category: "COFFEE" },
  { src: "/assets/468335108_17932983107958057_3405434652803203328_n.jpg", title: "Little WAHO Moments", category: "COMMUNITY" }
];
