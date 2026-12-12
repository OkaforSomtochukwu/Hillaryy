/* ============================================================
   EDIT THIS FILE ONLY. Every image, link and piece of text on
   the page comes from here. Images: put files in /images and
   point to them (e.g. "assets/images/still-1.jpg") or use any full URL.
   ============================================================ */
const SITE = {
  name: "Hillary Chukwuemeka",
  role: "Director",
  email: "hello@yourdomain.com",
  nav: [
    { label: "Works", href: "#works" },
    { label: "Archive", href: "#dossier" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  talkLabel: "Let's talk",
  talkHref: "mailto:hello@yourdomain.com",

  hero: {
    meta: "Analog Cinema & Large-Format Cinema",
    location: "Based in Calabar. Directing worldwide",
    years: "2021 / 2025",
    title: "Videographer, Video Editor & Motion Graphics Designer",
    intro: "Crafting raw, poetic cinematic journeys across high fashion, documentary realms, and intimate destination weddings. Preserving fleeting human resonance through analog grain and unhurried tempo.",
    exploreLabel: "Explore archive",
    exploreHref: "#dossier",
    badge: "REC 24 FPS",
    sticker: "Videocam",
    portrait: {
      image: "assets/images/portrait.jpg",
      name: "Hillary Chukwuemeka",
      role: "Director & Cinematographer",
      foot: ["Based in Calabar", "Shoots 35mm / Arri"],
    },
  },

  stills: {
    heading: "Featured stills",
    hint: "Hover to preview",
    items: [
      { image: "assets/images/still-3.jpg", title: "The Silent Lake", meta: "Wedding Cinema / 35mm", href: "#dossier" },
      { image: "assets/images/still-3.jpg", title: "Forgotten Tides", meta: "Documentary / Leica Glass", href: "#dossier" },
      { image: "assets/images/still-3.jpg", title: "Midnight Velocity", meta: "Automotive / Arri LF", href: "#dossier" },
      { image: "assets/images/still-3.jpg", title: "Noir Atelier", meta: "Couture / Anamorphic 50mm", href: "#dossier" },
    ],
  },

  ticker: ["Commissions open 2025 / 2026", "Super 35mm & large format", "DaVinci Resolve color tribe", "Lake Como / Tokyo / Paris / Reykjavik"],

  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Vimeo", href: "https://vimeo.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
    { label: "Letterboxd", href: "https://letterboxd.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],

  works: {
    label: "Index / Selected filmography",
    heading: "Selected works",
    blurb: "A curated anthology of motion works across documentary, narrative, and ceremony. Shot worldwide on 35mm celluloid and Arri LF.",
    items: [
      { title: "The Silent Lake", place: "Villa Balbianello, Italy / Wedding Cinema", spec: "Anamorphic 2.39:1", href: "https://youtu.be/eEW-YHsUDiQ" },
      { title: "Forgotten Tides", place: "Arctic Circle, Norway / Documentary", spec: "35mm Celluloid", href: "https://youtu.be/eEW-YHsUDiQ" },
      { title: "Midnight Velocity", place: "Tokyo Expressways, Japan / Commercial", spec: "Alexa LF 4K", href: "https://youtu.be/eEW-YHsUDiQ" },
      { title: "Noir Atelier", place: "Place Vendome, France / Haute Couture", spec: "Eastman Double-X", href: "https://youtu.be/eEW-YHsUDiQ" },
    ],
  },

  dossier: {
    label: "Archive & production logs",
    heading: "Technical dossier",
    items: [
      {
        tab: "01 / Como",
        image: "assets/images/dossier-1.jpg.png",
        timecode: "TC 01:22:48:10",
        fps: "24 FPS  ISO 100-C",
        lens: "Lens: 35mm LF / 3.2F:1",
        title: "The Silent Lake",
        sub: "Lake Como, Italy / Three-day ceremonial fusion",
        text: "Shot exclusively on Cooke Anamorphic/i Full Frame Plus primes and Kodak 35mm cartridges. An intimate study of vows delivered amidst morning mist, Villa Balbiano stone terraces, and twilight candlelight dinners.",
        colorProfile: "Kodak Vision3 / Bespoke LUT",
        sound: "Sennheiser MKH-50 stereo",
        video: "https://youtu.be/eEW-YHsUDiQ",              // e.g. https://www.youtube.com/embed/VIDEO_ID  (leave "" for no inline player)
        watchLabel: "Watch complete cut",
        watchHref: "https://vimeo.com/",
      },
      {
        tab: "02 / Lofoten",
        image: "assets/images/dossier-2.jpg",
        timecode: "TC 00:48:12:03",
        fps: "24 FPS  ISO 250-D",
        lens: "Lens: 50mm / T1.4",
        title: "Forgotten Tides",
        sub: "Lofoten, Norway / Arctic fishing communities",
        text: "A quiet documentary on the last generation of fishing families, shot on 35mm in near-constant twilight with a hand-wound camera and field-recorded sound.",
        colorProfile: "Eastman 5222 / Pushed one stop",
        sound: "Field recordings, Zoom F6",
        video: "",
        watchLabel: "Watch complete cut",
        watchHref: "https://youtu.be/eEW-YHsUDiQ",
      },
      {
        tab: "03 / Tokyo",
        image: "assets/images/dossier-3.jpg",
        timecode: "TC 02:10:31:18",
        fps: "24 FPS  ISO 800-T",
        lens: "Lens: 32mm Anamorphic",
        title: "Midnight Velocity",
        sub: "Tokyo, Japan / Expressway commercial",
        text: "Neon, rain and long lenses. A night-long shoot across the Shuto Expressway, graded for deep blacks and halated highlights.",
        colorProfile: "Custom neon LUT",
        sound: "Engine capture + sound design",
        video: "",
        watchLabel: "Watch complete cut",
        watchHref: "https://youtu.be/eEW-YHsUDiQ",
      },
      {
        tab: "04 / Paris",
        image: "assets/images/dossier-4.jpg",
        timecode: "TC 00:36:05:22",
        fps: "24 FPS  ISO 125-B",
        lens: "Lens: 85mm / T2.0",
        title: "Noir Atelier",
        sub: "Paris, France / Haute couture film",
        text: "Black-and-white stock, hard window light and slow movement through the atelier as the collection is fitted by hand.",
        colorProfile: "Eastman Double-X 5222",
        sound: "Atelier room tone",
        video: "",
        watchLabel: "Watch complete cut",
        watchHref: "https://youtu.be/eEW-YHsUDiQ",
      },
    ],
  },

  philosophy: {
    label: "Praxis & philosophy",
    quote: "I believe cinema is the art of honoring silence, capturing the unseen glance between words, where human presence lingers long after the reel stops.",
    highlight: "honoring silence",   // this phrase is shown in the accent colour
    columns: [
      "With nearly a decade behind cinema cameras across five continents, Hillary approaches filmmaking with an archivist's restraint. Every frame is treated like a tactile print, blending analog film stocks with modern large-format sensors to create pieces of timeless emotional weight.",
      "From quiet Lake Como estates to Arctic fishing vessels and high-tempo Tokyo highways, each assignment is directed with bespoke intention, calibrated audio field recordings, and handtuned color grading.",
    ],
    stats: [
      { value: "09+", label: "Years directing" },
      { value: "24", label: "Countries filmed" },
      { value: "100%", label: "Celluloid nature" },
      { value: "DCI", label: "P3 color partner" },
    ],
  },

  cta: {
    heading: "Let's create",
    highlight: "meaningful",
    heading2: "cinema.",
    text: "Whether you are planning an intimate destination celebration, a brand documentary, or high-concept visual story, we would love to hear from you.",
    buttonLabel: "Start a conversation",
    buttonHref: "mailto:hello@yourdomain.com",
    copyLabel: "Copy email",
  },

  footer: {
    left: "Hillary Chukwuemeka © 2026",
    middle: "All reels 35mm / Arri LF",
    right: "Designed with time & discipline",
  },
};

/* ============================================================
   MULTI-PAGE ADDITIONS (nav, backend keys, films, other pages)
   ============================================================ */
SITE.nav = [
  { label: "Home", href: "index.html" }, { label: "Archive", href: "archive.html" },
  { label: "About", href: "about.html" }, { label: "Contact", href: "contact.html" },
];
SITE.talkLabel = "Inquire"; SITE.talkHref = "contact.html";
SITE.hero.exploreHref = "archive.html";
SITE.supabase = { url: "https://zaytcraieziqxrkranbj.supabase.co/rest/v1/", anonKey: "sb_publishable_SmIWYFGschGyMF6OABtSNA_nKgf_LXj" };   // paste from Supabase after setup (see README.md)
SITE.formEndpoint = "";                      // optional Formspree URL, e.g. https://formspree.io/f/abcd1234

/* Films shown on Archive + Home "Selected works". Films uploaded from admin.html appear first.
   category must be one of: Wedding, Documentary, Commercial, Editorial.
   video: a YouTube/Vimeo link, or a direct .mp4 URL/path (e.g. "assets/videos/como.mp4"). */
const FILMS = [
  { title: "The Como Monograph", place: "Lake Como, Italy", category: "Wedding", year: "2024", duration: "08m 42s", camera: "Cooke Anamorphic", stock: "Kodak 500T", text: "Private estate ball and Riva waterborne vignettes recorded on pristine 35mm optical emulsion.", image: "assets/images/film-1.jpg", video: "" },
  { title: "The Frigid Meridian", place: "Lofoten, Norway", category: "Documentary", year: "2023", duration: "17m 14s", camera: "Leica Noctilux", stock: "Double-X 5222", text: "Arctic cod migrations and solitary fishermen recorded on monolithic black and white Double-X.", image: "assets/images/film-2.jpg", video: "" },
  { title: "Shuto Exp. Velocity", place: "Tokyo, Japan", category: "Commercial", year: "2023", duration: "01m 05s", camera: "Zeiss Master Ana", stock: "Venice 2 8K", text: "Global automotive brand campaign recorded via high-speed stabilized crane on wet asphalt.", image: "assets/images/film-3.jpg", video: "" },
  { title: "Paris Vintage Écran", place: "Paris, France", category: "Editorial", year: "2023", duration: "04m 32s", camera: "Super 16 Speeds", stock: "Kodak 250D", text: "Haute couture autumn season visual poetry filmed on organic Super 16mm celluloid.", image: "assets/images/film-4.jpg", video: "" },
  { title: "The Kyoto Sanctuary", place: "Kyoto, Japan", category: "Wedding", year: "2023", duration: "11m 50s", camera: "Panavision C-Series", stock: "Kodak 500T", text: "Three-day traditional nuptials at Nanzen-ji sub-temple recorded with Panavision C-series glass.", image: "assets/images/film-5.jpg", video: "" },
  { title: "The Highland Red Soil", place: "Dak Lak, Vietnam", category: "Documentary", year: "2022", duration: "24m 10s", camera: "Angenieux Optima", stock: "Kodak 50D", text: "Centuries of coffee cultivation and Ede indigenous folklore framed in European 1.66:1 ratio.", image: "assets/images/film-6.jpg", video: "" },
  { title: "Chrysanthemum Echoes", place: "Hue & Hoi An, Vietnam", category: "Wedding", year: "2024", duration: "09m 18s", camera: "Canon K-35", stock: "Kodak 250D", text: "Imperial Vietnamese heritage ceremonies documented across royal citadel verandas in amber haze.", image: "assets/images/film-7.jpg", video: "" },
  { title: "Noir Atelier", place: "Milan, Italy", category: "Editorial", year: "2024", duration: "03m 45s", camera: "Zeiss Super 16", stock: "Double-X B&W", text: "High-fashion silhouette study capturing artisanal tailoring through silver halide shadows.", image: "assets/images/film-8.jpg", video: "" },
  { title: "Chrono Monaco", place: "Monte Carlo, Monaco", category: "Commercial", year: "2024", duration: "02m 05s", camera: "Cooke Anamorphic", stock: "Venice 2 8K", text: "Precision timelapse visual piece tracking nocturnal superyacht berths along Port Hercule.", image: "assets/images/film-9.jpg", video: "" },
];

const ARCHIVE = {
  label: "Master archive 2018 / 2024", heading: "Celluloid & Digital",
  blurb: "A curated survey of theatrical nuptial cinema, global documentary dispatches, and analog editorial reels photographed worldwide across 35mm, 16mm Vision3, and large format glass.",
  stats: [{ v: "28", l: "Total reels" }, { v: "14", l: "Territories" }, { v: "68%", l: "Analog stocks" }],
  filters: ["All reels", "Wedding", "Documentary", "Commercial", "Editorial"],
  benchmarks: { label: "Optical comparisons", heading: "Frame benchmarks", blurb: "Direct sensor grab samples illustrating flare dispersion, anamorphic oval bokeh, and natural highlight roll-off.",
    items: [
      { image: "assets/images/bench-1.jpg", title: "Tungsten Relation", tag: "Kodak 500T", text: "Highlight roll-off across warm spectral skin renditions during candlelight seated dinners." },
      { image: "assets/images/bench-2.jpg", title: "Eastman Double-X", tag: "Pure B&W", text: "Native panchromatic silver gelatin emulsion without digital color desaturation." },
      { image: "assets/images/bench-3.jpg", title: "High-Speed Flare", tag: "Venice 2 8K", text: "Zero breathing optical stabilization under severe centrifugal forces on wet tunnel asphalt." },
    ] },
  cta: { label: "Archive commissions", heading: "Request master logs or reel access", text: "Uncompressed ProRes 4444 XQ showreels, complete lens spec sheets, and production rate cards for 2025–2026 destination commissions are available upon verification.", primary: "Commission reel", href: "contact.html", secondary: "Download lookbook", secondaryHref: "assets/lookbook.pdf" },
};

const ABOUT = {
  tag: "About the director", place: "Calabar / Global", image: "assets/images/director.jpg", caption: "Hillary Chukwuemeka. Studio & archive",
  label: "Biographical note", heading: "Human scale. Unhurried cadence.",
  paras: ["Born in Nigeria and operating globally across 24 countries, Hillary approaches visual storytelling not as a barrage of fast cuts, but as an intimate excavation of quiet truths.",
    "Trained in classic 35mm photojournalism and large-format celluloid cinematography, his directorial voice is distinguished by deliberate pacing, painterly negative space, and deep empathy for human fragility.",
    "From private estate gatherings in Lake Como to raw documentary projects across the highlands, every frame is constructed with the sensory discipline of an archival document: honoring natural luminescence, unscripted glances, and genuine emotional resonance."],
  stats: [{ v: "24", l: "Countries" }, { v: "10+", l: "Years active" }, { v: "35mm", l: "Large format" }],
  creed: { label: "Director's creed", quote: "A camera does not record truth merely by existing. It creates sanctuary for moments that would otherwise vanish into the noise of time.", by: "Hillary Chukwuemeka. Notes on celluloid archive" },
  arsenal: { label: "Equipment & medium", heading: "The director's arsenal", text: "A deliberate hybrid workflow balancing large-format digital sensors with vintage anamorphic glass, mechanical stills cameras, and surgical acoustic recording.",
    items: [
      { n: "01 / Motion", t: "ARRI Alexa Mini LF", d: "Large-format 4.5K sensor delivering unmatched organic skin tones, low-light fidelity, and native Log-C3 dynamic latitude. Custom-tuned Cooke Anamorphic/i full-frame glass.", tags: ["1.39:1 ISO scope", "Cooke Anamorphic", "ARRIRAW"] },
      { n: "02 / Stills", t: "Leica M & Hasselblad", d: "Tactile medium-format and 35mm physical stills capturing behind-the-scenes intimacy. Hasselblad 500C/M with Planar 80mm f/2.8 and Leica M10-R with Summicron-M 35mm ASPH.", tags: ["Kodak Portra 400", "Tri-X 400", "Hand-processed"] },
      { n: "03 / Sound", t: "Schoeps & Sound Devices", d: "Pure acoustics recorded via 32-bit float MixPre systems and Schoeps Colette MK41 hypercardioid capsules for visceral atmospheric presence.", tags: ["32-bit float", "Schoeps MK41", "Ambient capture"] },
      { n: "04 / Color lab", t: "DaVinci Resolve Studio", d: "Bespoke color grammar graded in ACES\u00a0cc color space with proprietary print film emulation (Kodak 2383 / Fuji 3513) on calibrated Sony BVM OLED 4K monitoring.", tags: ["ACEScc gamut", "Kodak 2383 print", "ProRes 4444"] },
    ] },
  press: { label: "Recognition", heading: "Milestones & press", range: "2021 – 2024",
    items: [
      { y: "2024", t: "Vogue Weddings: Best Cinematographers in Asia", d: "Selected among the top 10 international visual directors redefining modern luxury and unscripted intimacy.", tag: "Editorial accreditation" },
      { y: "2023", t: "Directors Notes: Essay Film \"River & Monsoon\"", d: "Official premiere and curatorial review on non-linear narrative, archival 35mm grain, and atmospheric pacing.", tag: "Curatorial review" },
      { y: "2022", t: "Kinfolk Gallery: Monograph on Slow Cinema", d: "Commissioned print feature exploring contemplative tempo, optical minimalism, and preserving silence.", tag: "Print publication" },
      { y: "2021", t: "Copenhagen Short Film Festival: Special Jury Prize", d: "Cinematography citation for experimental 16mm short documentary documenting disappearing silk artisans.", tag: "Jury honors" },
    ] },
  cta: { heading: "Initiate a production dossier", text: "Accepting a limited calendar of 12 bespoke destination commissions and documentary essays per year worldwide.", label: "Inquiry calendar", href: "contact.html", label2: "View archive", href2: "archive.html" },
};

const CONTACT = {
  tag: "Available worldwide 2025 – 2026", heading: "Let's create", highlight: "meaningful cinema.",
  text: "Commissioning private destination weddings, high-fashion campaigns, and observational documentaries worldwide.",
  directions: ["Destination wedding", "Documentary film", "Commercial / Brand", "Creative & music"],
  budgets: ["$10K – $20K", "$20K – $35K", "$35K+"],
  formats: ["35mm / 16mm celluloid reel", "Anamorphic aerials", "Master SSD archival vault"],
  response: "Direct response within 24 hours",
  handles: ["@hillary.cinema", "/hillarychukwuemeka", "/hillarychukwuemekafilms", "/hillary", "/in/hillarychukwuemeka"],
  studio: { label: "Studio & atelier", image: "assets/images/studio.jpg", place: "Calabar, Nigeria", coords: "4.9757° N, 8.3417° E", text: "Base atelier in Calabar. Regularly dispatched to Italy, Japan, France, North America, and across Africa and Southeast Asia." },
  faq: [
    { t: "Worldwide travel", d: "Passports and international carnets always ready. Travel logistics and accommodations are presented as one flat, transparent quote with zero hidden markups." },
    { t: "Analog & ARRI master", d: "We operate dual setups: full ARRI Alexa LF digital cinema paired alongside real Kodak 35mm and 16mm celluloid film, developed in specialized European and Japanese labs." },
    { t: "Delivery cadence", d: "An editorial 60-second Director's Preview arrives within 14 days. Complete feature cinema cuts, custom color grading, and raw vaults are delivered within 8 to 12 weeks." },
  ],
};
