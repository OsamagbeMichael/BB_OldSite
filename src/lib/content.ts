// Every word and photo on the page lives here, so the components stay about layout.
// Photos are Unsplash stock (free to use). Swap the ids for our own shots later.

export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Journal", href: "#journal" },
];

// The 19 photos on both hero reels. If you add or remove one, change --n in
// globals.css to match.
export const heroThumbs = [
  { id: "1586528116311-ad8dd3c8310d", alt: "Warehouse aisles" },
  { id: "1625246333195-78d9c38ad449", alt: "Young maize plants" },
  { id: "1501785888041-af3ef285b470", alt: "Boat on a mountain lake" },
  { id: "1497435334941-8c899ee9e8e9", alt: "Solar farm from above" },
  { id: "1449824913935-59a10b8d2000", alt: "City street" },
  { id: "1542314831-068cd1dbfeeb", alt: "Hotel pool at night" },
  { id: "1558494949-ef010cbdcc31", alt: "Server rack cabling" },
  { id: "1530026405186-ed1f139313f8", alt: "Anatomy model" },
  { id: "1581091226825-a6a2a5aee158", alt: "Engineer at a workstation" },
  { id: "1461749280684-dccba630e2f6", alt: "Code on a screen" },
  { id: "1523348837708-15d4a09cfac2", alt: "Seedlings in pots" },
  { id: "1509391366360-2e959784a276", alt: "Solar panels under a cloudy sky" },
  { id: "1551288049-bebda4e38f71", alt: "Analytics dashboard" },
  { id: "1416879595882-3373a0480b5b", alt: "Trowel in soil" },
  { id: "1520607162513-77705c0f0d4a", alt: "Hands over a laptop" },
  { id: "1581092160562-40aa08e78837", alt: "Drawing plans" },
  { id: "1566073771259-6a8506099945", alt: "Resort pool deck" },
  { id: "1578575437130-527eed3abbec", alt: "Container ship at port cranes" },
  { id: "1576091160399-112ba8d25d1d", alt: "Doctor holding a phone" },
];

export type Chapter = {
  n: string;
  sector: string;
  tag: string;
  line: string;
  cta: string;
  photo: string;
  alt: string;
  file: { title: string; thumb: string };
};

export const chapters: Chapter[] = [
  {
    n: "01",
    sector: "Logistics & cold storage",
    tag: "Logistics",
    line: "Live tracking, cold-room alerts and routes that keep goods moving and cold.",
    cta: "See the logistics builds",
    photo: "1494412574643-ff11b0a5c1c3",
    alt: "Aerial view of a container port",
    file: { title: "Blueprint 01", thumb: "1586528116311-ad8dd3c8310d" },
  },
  {
    n: "02",
    sector: "Tourism & hospitality",
    tag: "Hospitality",
    line: "Direct booking sites and guest concierge that keep the commission at home.",
    cta: "See the hospitality builds",
    photo: "1566073771259-6a8506099945",
    alt: "Resort pool deck at dusk",
    file: { title: "Blueprint 02", thumb: "1542314831-068cd1dbfeeb" },
  },
  {
    n: "03",
    sector: "Agriculture & food",
    tag: "Agriculture",
    line: "Farm-to-buyer orders and batch records, from the field to the last invoice.",
    cta: "See the agriculture builds",
    photo: "1500382017468-9049fed747ef",
    alt: "Wheat field at sunrise",
    file: { title: "Blueprint 03", thumb: "1625246333195-78d9c38ad449" },
  },
  {
    n: "04",
    sector: "Energy",
    tag: "Energy",
    line: "Solar sizing, usage dashboards and battery alerts before the lights go out.",
    cta: "See the energy builds",
    photo: "1509391366360-2e959784a276",
    alt: "Rows of solar panels",
    file: { title: "Blueprint 04", thumb: "1497435334941-8c899ee9e8e9" },
  },
  {
    n: "05",
    sector: "Healthcare",
    tag: "Healthcare",
    line: "Bookings, results and stock alerts that give clinics their afternoons back.",
    cta: "See the healthcare builds",
    photo: "1576091160399-112ba8d25d1d",
    alt: "Doctor holding a phone",
    file: { title: "Blueprint 05", thumb: "1530026405186-ed1f139313f8" },
  },
];

export const notes = [
  {
    title: "Why the driver's phone is the hardest screen",
    date: "December 2, 2026",
    tag: "Field note",
    photo: "1449824913935-59a10b8d2000",
  },
  {
    title: "Drawing the blueprint before writing a line",
    date: "November 25, 2026",
    tag: "Process",
    photo: "1581092160562-40aa08e78837",
  },
];

export const builds = [
  {
    name: "Live rider tracking",
    sector: "Logistics",
    photo: "1578575437130-527eed3abbec",
    specs: [
      { k: "Stack", v: ["Next.js", "Postgres"], more: 2 },
      { k: "Status", v: ["In build"] },
    ],
  },
  {
    name: "Cold-room alerts",
    sector: "Cold storage",
    photo: "1586528116311-ad8dd3c8310d",
    specs: [
      { k: "Stack", v: ["Python", "SMS"], more: 1 },
      { k: "Status", v: ["Blueprint"] },
    ],
  },
];

export const process = [
  {
    step: "Blueprint",
    text: "Mapping the problem in plain words: who loses time, where, and what it costs.",
    still: "/process/blueprint.webp",
    alt: "Line drawing of a cold room with its sizes marked",
  },
  {
    step: "Build",
    text: "Writing the software, tested on the slow phones and weak signal it will meet.",
    still: "/process/build.webp",
    alt: "The same cold room half built, panels sliding into place",
  },
  {
    step: "Run",
    text: "Shipping it to the cloud and watching it until it runs without us.",
    still: "/process/run.webp",
    alt: "The finished cold room with its door standing open",
  },
];
