// All the text on the site lives here.
// To change a word, change it here. The components only decide how it looks.

// The site's address. Used for Google (canonical link, sitemap, social previews).
export const siteUrl = "https://www.danishmunawar.com";

export const person = {
  name: "Danish Munawar",
  role: "Full stack developer with a design background",
  location: "Espoo, Finland",
  email: "dmunawar39@gmail.com",
  github: "https://github.com/DanishMun",
  linkedin: "https://www.linkedin.com/in/danish-munawar-80105b250",
  resume: "/Danish_Munawar_Resume.pdf",
  status: "Looking for a permanent developer role in Finland: full stack, frontend or AI",
};

// The short intro under the name.
export const intro =
  "I build web applications from start to finish with React, Next.js, TypeScript and Node.js: the interface, the APIs, the tests and the deployment. I also have a design background, so what I build is clear and easy to use.";

// The projects. Order = order on the page.
export const projects = [
  {
    id: "plant-room",
    title: "Plant Room Viewer",
    oneLine: "A 3D plant room in the browser. Click a pump, tank or valve to see when it needs service.",
    problem:
      "Maintenance teams keep service dates in spreadsheets, far away from the machines. In a big plant room it is hard to see at a glance what needs attention.",
    image: "/work/plant-room.webp",
    imageSize: "1280 × 800",
    stack: ["Vue 3", "Three.js", "Tailwind CSS", "Vite", "Vitest"],
    decisions: [
      "The 3D scene is plain Three.js, kept outside Vue. Vue only calls 4 small functions on it, so the scene never rebuilds by accident.",
      "Clicking uses a raycaster: an invisible line from the camera through the mouse finds the item you clicked.",
    ],
    next: "Load real scanned 3D models and save service records in a database through an API.",
    live: "https://plant-room-viewer.vercel.app",
    code: "https://github.com/DanishMun/plant-room-viewer",
    tests: 11,
  },
  {
    id: "commute",
    title: "Work Site Commute Check",
    oneLine: "Where should a work crew stay? Click the site, see real drive times from every nearby town.",
    problem:
      "Housing companies show apartments in a circle around a work site. But a circle hides lakes and slow roads: 20 km can take 40 minutes.",
    image: "/work/commute.webp",
    imageSize: "1168 × 652",
    stack: ["Next.js", "React", "Leaflet", "OSRM routing API", "Vitest"],
    decisions: [
      "All drive times come from one request to the routing service, not one per town.",
      "If the routing service is down, the app falls back to a rough estimate and marks it, so it never breaks.",
    ],
    next: "Let a manager save a site and share the result with a link.",
    live: "https://commute-check-swart.vercel.app",
    code: "https://github.com/DanishMun/commute-check",
    tests: 11,
  },
  {
    id: "product-data",
    title: "Product Data Checker",
    oneLine: "Upload a product list. See which products are missing a name, description, image or price.",
    problem:
      "Bad product data costs online stores sales, and finding the gaps by hand in a spreadsheet takes hours.",
    image: "/work/product-data.webp",
    imageSize: "1100 × 900",
    stack: ["Next.js", "React", "PapaParse", "Vitest"],
    decisions: [
      "The file never leaves the browser, so a store can check private data safely.",
      "It reads Shopify exports too, by mapping different column names to the same field.",
    ],
    next: "An AI step that suggests a fix for each gap, for a person to approve.",
    live: "https://product-data-checker.vercel.app",
    code: "https://github.com/DanishMun/product-data-checker",
    tests: 13,
  },
  {
    id: "silhouette",
    title: "Silhouette",
    oneLine: "A premium Shopify theme for fashion brands: editorial on the outside, easy to buy from on a phone.",
    problem:
      "Fashion brands want their store to feel like a magazine. But shoppers on phones still need to find their size and buy in a few taps, and the store owner must be able to change it all without code.",
    image: "/work/silhouette.webp",
    imageSize: "1440 × 900",
    stack: ["Shopify", "Liquid", "CSS", "JavaScript", "Theme Check"],
    decisions: [
      "Built on Dawn, but with 23 own sections (header, cinematic hero, product page, collection grid and more), all editable in the theme editor.",
      "One design-token system with 3 style presets. Every colour scheme checked against WCAG AA contrast.",
      "Colour swatches work with no Shopify setup: one shared resolver maps colour names, and the merchant can override it.",
      "Product page answers fit questions next to Add to cart, and on phones the Add to cart bar stays visible.",
      "Code checked with Theme Check (Shopify's code checker) and my own validation script, which catches every rule that broke once.",
    ],
    next: "Finish the content and packaging, and test it with real store owners.",
    live: "https://silhouette-dev.myshopify.com",
    note: "Demo store with sample products · password: 123",
  },
  {
    id: "pallet",
    title: "Pallet Checker",
    oneLine: "Enter the size, weight and destination of your goods. Get the right pallet and delivery days.",
    problem:
      "A freight site listed pallet sizes and delivery times in two long tables. Visitors had to work out the answer themselves.",
    image: "/work/pallet.webp",
    imageSize: "700 × 1000",
    fit: "contain", // a narrow app: show it whole, centred in the frame
    stack: ["Next.js", "React", "Chakra UI", "Vitest"],
    decisions: [
      "Goods can be turned 90°, so the checker tries both ways before picking a bigger pallet.",
      "All data comes from the company's own public pages. No made-up prices.",
    ],
    next: "Show a rough price range once real price data is available.",
    live: "https://kuormat-pallet-checker.vercel.app",
    code: "https://github.com/DanishMun/kuormat-pallet-checker",
    tests: 13,
  },
];

// Work in progress, shown smaller.
export const inProgress = {
  title: "ShelfLint",
  text: "A full stack Shopify app that finds problems in store product listings and suggests AI-powered fixes. React Router, TypeScript, Node.js, Prisma with a database, Shopify GraphQL API.",
};

// A full brand project, shown big above the logo grid.
// To add images: put them in /public/logos and list the file names in `images`.
export const featuredBrand = {
  title: "Moderna",
  kind: "Clothing brand identity",
  text: "A complete look for a clothing brand: logo, colours, type and how it all works on labels and products.",
  images: [], // e.g. ["moderna-logo.png", "moderna-mockup.jpg"]
  link: "https://www.behance.net/gallery/151128695/Moderna-clothing-brand-design",
};

// Design work for the grid. Put the image files in /public/logos and list them here,
// e.g. { file: "cafe-packaging.jpg", caption: "Packaging · Café" }
export const logos = [];

// What I design, shown as a short list in the Design section.
export const designTypes = [
  "Logos",
  "Brand identities",
  "Websites & UI",
  "Brand guidelines",
  "Packaging",
  "Business cards & print",
];

export const designStats = [
  { value: "4.9", label: "average rating" },
  { value: "2015", label: "first client" },
];

// The timeline ("ruler"). One line per step.
export const path = [
  { year: 2013, text: "Starts a BSc in Computer Science." },
  { year: 2015, text: "Starts as a freelance designer: brand identities, logos, packaging." },
  { year: 2021, text: "Frontend developer for an e-commerce agency in Canada: Shopify themes." },
  { year: 2022, text: "Moves to Finland. MSc in Information Technology, University of Eastern Finland." },
  { year: 2025, text: "Web developer for an agency in Espoo: WordPress sites and SEO." },
  { year: 2026, text: "Full stack: React, Node.js, Express, MongoDB, TypeScript. Full Stack Open, University of Helsinki." },
];

export const skills = [
  { group: "Frontend", items: "React, Next.js, React Router, Vue, TypeScript, JavaScript, HTML, CSS, Tailwind" },
  { group: "Backend", items: "Node.js, Express, REST and GraphQL APIs" },
  { group: "Data", items: "MongoDB (Mongoose), Prisma" },
  { group: "Ship", items: "Vitest, Git, GitHub, Vercel, SEO, page speed" },
  { group: "Also", items: "Three.js, WordPress, Shopify (Liquid), C++, Go" },
  { group: "Design", items: "Web & UI design, Figma to code, brand identity, Illustrator, Photoshop" },
];

// What I can build. Written in plain words people actually search for,
// e.g. "Shopify developer Espoo" or "WordPress website Finland".
export const services = [
  {
    title: "Software development",
    text: "Full stack web applications with React, Next.js, TypeScript and Node.js: interface, APIs, data, tests and deployment. Dashboards, data tools, maps and AI features.",
  },
  {
    title: "Website development",
    text: "Fast, modern websites built with Next.js and React. Quick on phones, easy to update and ready for Google.",
  },
  {
    title: "Shopify stores",
    text: "Shopify store setup and custom themes in Liquid: product pages, collections and speed fixes.",
  },
  {
    title: "WordPress websites",
    text: "WordPress sites with Elementor, built from your design, with the basic SEO set up.",
  },
  {
    title: "Design",
    text: "Logos, brand identities, brand guidelines, packaging, business cards and website design.",
  },
];
