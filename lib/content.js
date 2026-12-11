// All the text on the site lives here.
// To change a word, change it here. The components only decide how it looks.

// The site's address. Used for Google (canonical link, sitemap, social previews).
export const siteUrl = "https://www.danishmunawar.com";

export const person = {
  name: "Danish Munawar",
  role: "Full stack developer · React · Next.js · TypeScript · Node.js",
  location: "Espoo, Finland",
  email: "dmunawar39@gmail.com",
  github: "https://github.com/DanishMun",
  linkedin: "https://www.linkedin.com/in/danish-munawar-80105b250",
  resume: "/Danish_Munawar_Resume.pdf",
  status: "Open to permanent full stack developer roles · Based in Espoo, open to relocation and remote work",
};

// The short intro under the name.
export const intro =
  "I build complete web products across the stack: responsive interfaces, APIs, data models, integrations, tests and deployment. I bring product thinking, Shopify and WordPress experience, and a design background that makes complex software clear and usable.";

export const proofPoints = [
  "MSc in Information Technology",
  "Agency experience in Shopify and WordPress",
  "Live, tested projects with source code",
  "Design background with a 4.9 client rating",
];

// The projects. Display order is set in components/Work.js.
export const projects = [
  {
    id: "storeops",
    title: "StoreOps",
    oneLine: "A command centre for online store owners: sales, urgent orders, low stock, customer issues and daily tasks in one place.",
    problem:
      "Store owners often check orders, inventory, customer messages and tasks in different places. StoreOps brings the important work together and shows what needs attention first.",
    image: "/work/storeops.svg",
    imageSize: "1440 × 900",
    stack: ["Next.js", "React", "TypeScript", "Node.js API routes", "Zod", "Vitest"],
    decisions: [
      "Explainable order priorities combine dispatch promises, customer issues, order value and waiting time, so urgent work is easy to understand.",
      "Stock health uses current inventory, reorder points and recent sales to estimate days of stock left and warn before best sellers run out.",
      "Validated API routes power fulfilment updates, restocking, tasks and customer issue resolution, with guarded status transitions and an activity feed.",
      "A repository boundary separates business rules from persistence: seeded demo data now, with a documented Prisma and PostgreSQL schema for production.",
    ],
    next: "Add authentication, PostgreSQL persistence and a Shopify sync.",
    live: "https://storeops-zeta.vercel.app",
    note: "Live demo with seeded data",
    tests: 22,
  },
  {
    id: "releaseguard",
    title: "ReleaseGuard",
    oneLine: "A full-stack release risk console that turns engineering signals into explainable approval decisions.",
    problem:
      "Release decisions often depend on scattered signals: change size, test coverage, error budget, incidents and rollback readiness. ReleaseGuard brings them into one auditable workflow.",
    image: "/work/releaseguard.svg",
    imageSize: "1440 × 900",
    stack: ["Next.js", "React", "TypeScript", "Node.js API routes", "Zod", "Vitest"],
    decisions: [
      "Risk scoring is pure, tested domain logic. Every score is explained factor by factor instead of presented as a black box.",
      "Validated API routes guard release transitions, incident creation and resolution, with consistent JSON errors and an audit timeline.",
      "A repository boundary separates domain rules from persistence: seeded in-memory demo data now, with a documented Prisma and PostgreSQL schema for production.",
      "The accessible operations interface supports filtering, approval and blocking, incident workflows, metrics and resettable demo data.",
    ],
    next: "Add authentication and a Prisma-backed PostgreSQL adapter.",
    live: "https://releaseguard-eight.vercel.app",
    note: "Live demo with seeded data",
    tests: 15,
  },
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
  text: "A full stack Shopify app in active development, combining a React Router interface, TypeScript and Node.js services, Prisma data modelling and the Shopify GraphQL API to find product listing problems and suggest AI-powered fixes.",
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
  { group: "Full stack core", items: "TypeScript, JavaScript, React, Next.js, React Router, Node.js" },
  { group: "Backend & APIs", items: "Express, REST APIs, GraphQL APIs, Shopify GraphQL API, external API integrations" },
  { group: "Data", items: "PostgreSQL, Supabase, Prisma, MongoDB (Mongoose), schema design" },
  { group: "Frontend craft", items: "Vue, HTML, CSS, Tailwind, responsive design, accessibility, Figma to code" },
  { group: "Quality & delivery", items: "Vitest, Git, GitHub, Vercel, SEO, page speed, Theme Check" },
  { group: "Commerce & design", items: "Shopify themes and apps, Liquid, WordPress, Elementor, UI design, brand identity" },
];

// What I can build. Written in plain words people actually search for,
// e.g. "Shopify developer Espoo" or "WordPress website Finland".
export const services = [
  {
    title: "End-to-end product development",
    text: "I can own a feature across interface, business logic, APIs, data, testing and deployment, rather than handing work between separate frontend and backend silos.",
  },
  {
    title: "APIs, data and integrations",
    text: "Node.js and Express services, REST and GraphQL APIs, PostgreSQL, Supabase, Prisma and MongoDB, with practical attention to validation, failure states and maintainable structure.",
  },
  {
    title: "Strong frontend engineering",
    text: "React, Next.js and TypeScript interfaces that are responsive, accessible and fast, backed by tested logic and clear component decisions.",
  },
  {
    title: "Commerce and design advantage",
    text: "Agency experience with Shopify and WordPress, plus years of client design work, helps me understand users, merchants and business constraints while building the software.",
  },
];


export const experience = [
  {
    title: "Web Developer · Mocelin Oy",
    meta: "Espoo · Hybrid freelance · Feb 2025 to Nov 2025",
    text: "Turned Figma designs into responsive WordPress and Elementor websites, maintained client and agency sites, and worked on SEO, keyword research and Google Analytics.",
  },
  {
    title: "Frontend Developer · EcomSpiders",
    meta: "Canada · Remote freelance · Jul 2021 to Jun 2022",
    text: "Built and customised Shopify themes and sections with Liquid, HTML, CSS and JavaScript for agency client stores.",
  },
  {
    title: "Brand and Visual Designer · Fiverr",
    meta: "Remote freelance · Level 2 seller · Apr 2015 to Nov 2020",
    text: "Delivered brand identities, logos, guidelines, packaging and print work for clients worldwide, with a 4.9 average rating.",
  },
];
