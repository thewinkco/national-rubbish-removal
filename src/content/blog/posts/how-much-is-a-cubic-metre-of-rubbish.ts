import { FULL_LOAD_M3, formatPrice, formatQuote, quoteFor, type JobType, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "how-much-is-a-cubic-metre-of-rubbish";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId, job: JobType = H) => formatQuote(quoteFor(job, vol));
const perM3Single = formatPrice(Math.round(quoteFor(H, "8").low / FULL_LOAD_M3));

export const post: BlogPost = {
  slug,
  title: "How Much Is a Cubic Metre of Rubbish? Truck Size Guide",
  h1: "How Much Rubbish Fits in a Truck? A Guide to Cubic Metres",
  description: `A cubic metre of rubbish is a box 1 m wide, long and high. See what 1 to 8 m³ looks like, how it maps to a truck load, and what each size costs from ${p("1")}.`,
  excerpt: "A cubic metre is about 12 to 15 medium moving boxes, or 10 to 12 large garden-size bags. Here is what 1 m³ to a full 8 m³ truck looks like, and what each load costs.",
  category: "Pricing & Costs",
  primaryKeyword: "how much is a cubic metre of rubbish",
  keywords: [
    "cubic metre of rubbish",
    "how much is a cubic metre",
    "how many cubic metres is a truck load",
    "rubbish removal truck size",
    "how big is 1 cubic metre",
    "m3 rubbish removal",
  ],
  published: "2026-12-15",
  updated: "2026-12-15",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "NRR crew loading bagged household rubbish, boxes and a chair into the back of the truck on a Sydney street",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `One cubic metre (1 m³) of rubbish is a pile 1 metre wide, 1 metre long and 1 metre high. That is roughly 12 to 15 medium moving boxes, or 10 to 12 large garden-size bags. NRR's truck holds ${FULL_LOAD_M3} m³, so a quarter truck is 2 m³ and a half truck is 4 m³. Prices start at ${p("1")} for 1 m³.`,
  takeaways: [
    "1 m³ is a box 1 m x 1 m x 1 m, or 1,000 litres. It is about the space three washing machines take up.",
    `NRR's truck holds ${FULL_LOAD_M3} m³. Quarter, half and three-quarter loads are 2, 4 and 6 m³.`,
    "Volume is not weight. A cubic metre of cardboard is light, but a cubic metre of bricks or concrete can weigh more than a tonne.",
    "Measure the pile as it will sit loose in the truck, not packed. Stand things on their side and break down boxes.",
    `Prices are by space in the truck: ${p("1")} for 1 m³, ${p("4")} for half a truck and ${p("8")} for a full load of household rubbish.`,
  ],
  body: [
    { type: "h2", text: "How big is a cubic metre of rubbish?" },
    {
      type: "p",
      text: "A cubic metre is a space that is 1 metre wide, 1 metre long and 1 metre high, which holds 1,000 litres. Picture a box about as high as your hip and as wide as a standard doorway. That is the space your rubbish takes up, not how heavy it is.",
    },
    {
      type: "p",
      text: "Rubbish is awkward and does not stack like bricks, so most loads leave gaps. As a rough guide, 1 m³ is about a two-seater couch, or a queen mattress plus a few boxes, or 10 to 12 full garden-size garbage bags. These are rules of thumb: a crew looking at your photos will give you a firmer number.",
    },
    {
      type: "table",
      caption: "What 1 m³ of loose household rubbish looks like",
      head: ["Common items", "Roughly how many make 1 m³"],
      rows: [
        ["Large garden-size garbage bags, full", "10 to 12 bags"],
        ["Kitchen garbage bags (about 30 L), full", "About 30 bags"],
        ["Two-seater couch", "About 1 couch (a three-seater is often closer to 1.5 m³)"],
        ["Mattress (queen)", "1 mattress and a few boxes"],
        ["Cardboard moving boxes", "12 to 15 medium boxes"],
        ["Dining chairs", "About 5 chairs, or more if they stack"],
        ["Washing machines", "About 3 machines"],
        ["Large fridge", "1 fridge and a box or two"],
      ],
    },
    { type: "h2", text: "How many cubic metres is a rubbish removal truck?" },
    {
      type: "p",
      text: `A full National Rubbish Removal truck holds ${FULL_LOAD_M3} m³ of rubbish. We price every job by how much of the truck it fills, so you can see what you are paying for: a quarter truck is 2 m³, a half truck is 4 m³, and a full truck is ${FULL_LOAD_M3} m³.`,
    },
    {
      type: "table",
      caption: "National Rubbish Removal load sizes and household prices, Sydney metro",
      head: ["Load", "Volume", "What it usually is", "Household price"],
      rows: [
        ["Minimum pickup", "Up to 1 m³", "One mattress, fridge or couch", p("single")],
        ["1 m³", "1 m³", "A few furniture items and bags", p("1")],
        ["Quarter truck", "2 m³", "A small room or a trailer load", p("2")],
        ["Half truck", "4 m³", "Studio declutter or garden clean-up", p("4")],
        ["Three-quarter truck", "6 m³", "Garage or shed clean-out", p("6")],
        ["Full truck", `${FULL_LOAD_M3} m³`, "Whole-home or big renovation clean-up", p("8")],
      ],
    },
    {
      type: "p",
      text: `Bigger loads cost less per cubic metre. A full truck of household rubbish works out at about ${perM3Single} per m³, against ${p("1")} for a single cubic metre. Use the [price estimator](/quote-estimator) to see the figure for your job, or read our [rubbish removal cost guide](/blog/rubbish-removal-cost-sydney) for what else changes a quote.`,
    },
    {
      type: "image",
      src: img("crew-loading-quarter-truck-of-household-rubbish.webp"),
      alt: "NRR crew stacking boxes, bags and a small chair into the truck for a quarter-truck household load in Sydney",
      caption: "A quarter truck (2 m³) is about the pile you can fit in a small room.",
    },
    { type: "h2", text: "How do I work out how many cubic metres I have?" },
    {
      type: "p",
      text: "Multiply the pile's length by its width by its height, all in metres. A heap that is 2 m long, 1 m wide and 1 m high is 2 m³. If the pile is uneven, measure the average height rather than the tallest bit.",
    },
    {
      type: "steps",
      items: [
        "**Group the rubbish in one spot.** A garage floor, driveway or one corner of a room works. Do not spread it around the house.",
        "**Measure length, width and height in metres.** A tape measure or your own steps (about 0.75 m each) will do.",
        "**Multiply the three numbers.** For example, 2 m x 1.5 m x 1 m is 3 m³.",
        "**Add a little for awkward shapes.** Chairs, bikes and frames leave gaps. Add 10 to 20 per cent so you are not caught short.",
        "**Round up to the nearest load size.** Our sizes run from 1 m³ to 8 m³, so a 3.4 m³ pile is a 4 m³ load.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: photos beat measurements",
      text: "People often guess a pile is bigger than it is, or smaller. The easiest fix is a photo with something familiar in it, like a door, a garage roller door or a wheelie bin. We can see the height and depth straight away and give you a fixed price. Take one photo from the front and one from the side so the depth of the pile is clear.",
    },
    { type: "h2", text: "How does a cubic metre compare with a wheelie bin or a skip?" },
    {
      type: "p",
      text: "A standard council red-lid bin is a fraction of a cubic metre. Inner West Council, for example, offers a 120 litre standard garbage bin and a 240 litre upsize, which is 0.12 to 0.24 m³. Other councils set their own sizes, so check yours. Even a full 240 litre bin is only about a quarter of a cubic metre.",
    },
    {
      type: "table",
      caption: "Comparing common sizes (approximate)",
      head: ["Container", "Volume", "Equivalent in NRR loads"],
      rows: [
        ["Council red-lid bin (120 L to 240 L)", "0.12 to 0.24 m³", "Up to a quarter of a 1 m³ load"],
        ["Small box trailer", "About 2 m³", "A quarter truck"],
        ["Ute with sides loaded high", "About 1 to 2 m³", "1 to 2 m³ load"],
        ["Small skip bin (about 2 to 3 m³)", "2 to 3 m³", "Quarter to three-eighths truck"],
        ["NRR truck", `${FULL_LOAD_M3} m³`, "Full truck"],
      ],
    },
    {
      type: "p",
      text: "Skip bin sizes are sold in cubic metres too, so you can compare like for like. The difference is that a skip is a box you fill and pay for by its size, while a crew loads for you and charges only for the space your rubbish takes. Our [skip bin vs rubbish removal guide](/blog/skip-bin-vs-rubbish-removal-sydney) compares the costs and the council permit you may need for a skip on the street.",
    },
    {
      type: "image",
      src: img("garage-clean-out-half-truck-load-sydney.webp"),
      alt: "Armchair, side table, rolled rug, boxes and garbage bags grouped in a brick Sydney garage with the NRR truck waiting outside",
      caption: "Group everything in one spot before you measure. A packed single garage is usually 5 to 8 m³.",
    },
    { type: "h2", text: "Does a cubic metre of rubbish always weigh the same?" },
    {
      type: "p",
      text: "No. A cubic metre is only a measure of space, and different materials weigh very different amounts. A cubic metre of cardboard or soft furniture is light, while a cubic metre of bricks, tiles or concrete can weigh more than a tonne. Tips charge by weight, which is why heavy waste costs more to dispose of.",
    },
    {
      type: "list",
      items: [
        "**Light and bulky:** cardboard, soft furniture, garden clippings, packaging. These fill the truck by space well before they get heavy.",
        "**Mixed household:** old furniture, mattresses, toys and general clutter. Most household jobs are priced on space alone.",
        "**Heavy:** bricks, concrete, soil and tiles. These reach the truck's weight limit before the space is full, so they are priced differently.",
      ],
    },
    {
      type: "p",
      text: `That is why builder and commercial loads have their own price list. A 4 m³ load of builder waste is ${p("4", "construction-rubbish-removal")} and a 4 m³ commercial load is ${p("4", "commercial-rubbish-removal")}, against ${p("4")} for household rubbish. If you are clearing bricks, concrete or soil, see [brick and concrete removal](/brick-and-concrete-removal) and [building materials disposal](/building-materials-disposal). Clean garden waste is cheaper again: ${p("4", "green-waste-removal")} for 4 m³ through our [green waste removal](/green-waste-removal) service.`,
    },
    { type: "review", name: "Ali Hijazi" },
    { type: "h2", text: "What size load do I need for a garage, spare room or whole house?" },
    {
      type: "p",
      text: "Most jobs fit one of a few sizes. A single item is the minimum pickup, a spare room or small shed is 2 to 3 m³, a packed single garage is 5 to 8 m³, and most of a house is 7 to 8 m³ or more. The truck load guide on our price list gives the same hints.",
    },
    {
      type: "table",
      caption: "Typical Sydney jobs by load size",
      head: ["Job", "Likely load", "Household price"],
      rows: [
        ["One couch, mattress or fridge", "Minimum pickup", p("single")],
        ["A few boxes and furniture items", "1 m³", p("1")],
        ["Small room, balcony or trailer load", "2 m³", p("2")],
        ["Spare room or small shed", "3 m³", p("3")],
        ["Packed single garage", "5 to 8 m³", `${p("5")} to ${p("8")}`],
        ["Most of a house or unit", "7 to 8 m³", `${p("7")} to ${p("8")}`],
      ],
    },
    {
      type: "p",
      text: "If your job is bigger than one truck, tell us when you book and we will plan it with you. For a whole-house clean-out, [household rubbish removal](/household-rubbish-removal) covers everything from furniture to the contents of a garage. If you are working through a garage, our [garage clean-out checklist](/blog/garage-clean-out-checklist) helps you sort it first.",
    },
    {
      type: "cta",
      title: "Not sure how many cubic metres you have?",
      text: "Send us a few photos on WhatsApp or through the quote form and we will tell you the load size and give you a fixed price before we lift anything.",
    },
  ],
  faqs: [
    {
      q: "How many garbage bags are in a cubic metre?",
      a: "About 10 to 12 full garden-size bags, or around 30 full kitchen bags of about 30 litres each. These are rough guides, because bags vary in size and in how tightly they are packed.",
    },
    {
      q: "How many cubic metres is a standard skip bin?",
      a: "Skip bins are commonly sold in sizes from about 2 m³ up. Sizes and prices vary by supplier, so check the volume before you book.",
    },
    {
      q: "Is a cubic metre the same as a cubic yard?",
      a: "No. A cubic yard is smaller. One cubic metre is about 1.3 cubic yards, so a 4 cubic yard bin is roughly 3 m³. Australian removalists price in cubic metres.",
    },
    {
      q: "Do you charge by weight or by volume?",
      a: "We charge by the space your rubbish takes up in the truck, so the price is clear before the crew starts. Very heavy waste such as bricks, concrete and soil is priced on the builder or commercial list.",
    },
    {
      q: "What if my pile is smaller than the quote?",
      a: "Send photos when you book so the quote matches the real size. The price is confirmed before we lift anything, so there are no surprises on the day.",
    },
    {
      q: "Can you take more than one truck load?",
      a: "Yes. Tell us how big the job is when you book, and the price is agreed before we lift anything.",
    },
  ],
  services: ["household-rubbish-removal", "garage-clean-out", "skip-bin-alternatives", "building-materials-disposal"],
};
