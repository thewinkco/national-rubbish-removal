import { SITE, formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "how-does-same-day-rubbish-removal-work";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));
const hours = SITE.hours.map((h) => `${h.label} ${h.display}`).join(", ");

export const post: BlogPost = {
  slug,
  title: "How Same Day Rubbish Removal Works in Sydney (Step by Step)",
  h1: "Same Day Rubbish Removal in Sydney: How It Works",
  description: `How same day rubbish removal works in Sydney: book before 1pm, send photos for a fixed price, and the crew carries it out and sweeps up. From ${p("single")}.`,
  excerpt: "Book before 1pm and a Sydney crew can usually collect your rubbish the same day. Here is the step-by-step, what you need ready, and when next day is more realistic.",
  category: "How-To Guides",
  primaryKeyword: "how does same day rubbish removal work",
  keywords: [
    "same day rubbish removal sydney how it works",
    "urgent rubbish removal sydney",
    "book rubbish removal today",
    "last minute rubbish removal sydney",
    "rubbish removal same day booking",
    "how fast can rubbish be collected",
  ],
  published: "2026-12-20",
  updated: "2026-12-20",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew in black and orange uniforms beside the open NRR truck, one shaking hands with a homeowner on a driveway where an armchair, mattress, boxes and a timber chair are piled by the garage door",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `Same day rubbish removal works like this: you call, WhatsApp photos or fill in the quote form, get a fixed price, and pick a time. Book before 1pm and the crew can usually collect the same day. They carry everything out, load the truck and sweep up. Household pickups start from ${p("single")}.`,
  takeaways: [
    "Book before 1pm and we can usually collect the same day. Later bookings are often next day.",
    `You get a fixed price before anyone lifts a thing. A single item such as a couch, fridge or mattress is ${p("single")}, and a 2 m³ load is ${p("2")}.`,
    "Photos are the fastest way to a price. A few clear shots from two angles, plus a note about stairs and parking, are usually enough.",
    "Two crew carry everything out of the house or garage, load the truck and sweep up. You don't lift or drag anything to the kerb.",
    "Same day is subject to availability. Chemicals, gas, asbestos and a short list of other items can't go in the truck, so set them aside first.",
  ],
  body: [
    { type: "h2", text: "How does same day rubbish removal work?" },
    {
      type: "p",
      text: "You tell us what is going, we give you a fixed price, and a two-person crew turns up that day to carry it out, load it and sweep up. The whole thing is built to take one phone call or one WhatsApp message, because the only thing that slows a same day job down is not knowing what is in the pile.",
    },
    {
      type: "steps",
      items: [
        "**Get in touch before 1pm.** Call, WhatsApp photos or use the [quote form](/get-quote). Book in the morning or early afternoon, ideally before 1pm, for the best chance of the same day.",
        "**Send photos and access details.** Show the whole pile, and tell us about stairs, lifts, a long carry or tight parking.",
        "**Get a fixed price.** The price is confirmed before we lift anything and covers labour, loading, transport, tip fees and sweep-up.",
        "**Pick a time.** We confirm a time that suits you and the crew heads over.",
        "**The crew carries it out.** Two people carry everything from inside the house, garage or yard, load the truck and sweep the area.",
        "**You pay the agreed price.** The price is confirmed before we lift anything, so you know what you're paying before the crew starts.",
      ],
    },
    {
      type: "image",
      src: img("crew-loading-boxes-and-furniture-from-driveway.webp"),
      alt: "Two NRR crew in uniform lifting a timber bookshelf into the back of the NRR truck on a Sydney driveway, with cardboard boxes and black bags waiting beside them",
      caption: "Two crew carry everything out, load the truck and sweep up, so you don't lift anything.",
    },
    { type: "h2", text: "What time do I need to book for same day pickup?" },
    {
      type: "p",
      text: `Book before 1pm. That is the cut-off we work to, and it leaves enough of the day for the crew to reach you, do the job and clear the load. Our hours are ${hours}.`,
    },
    {
      type: "table",
      caption: "What to expect, depending on when you book",
      head: ["When you book", "Likely timing", "Notes"],
      rows: [
        ["Morning, before 1pm", "Usually the same day", "Best chance of a same day slot. Subject to availability."],
        ["Afternoon, after 1pm", "Often next day", "We'll tell you honestly what is possible when you ask."],
        ["A few days ahead", "A day and time that suits you", "Good for end of lease, moves and Christmas clear-outs."],
        ["Council clean-up", "A booked date set by the council", "See the council section below."],
      ],
    },
    {
      type: "p",
      text: "December is our busiest month, so ask early in the day and be flexible on the time. We'd rather tell you straight that today is full than promise a time we can't keep.",
    },
    { type: "h2", text: "What do I need ready before the crew arrives?" },
    {
      type: "p",
      text: "You need the rubbish where the crew can reach it, a clear path to the truck, and access to the property. Everything else, we do.",
    },
    {
      type: "list",
      items: [
        "**Show the whole job.** Anything you want gone, in one place if you can, or at least photographed.",
        "**Keep the path clear.** Move cars, bins and kids' toys from the driveway and hallway.",
        "**Tell us about access.** Stairs, lifts, strata booking rules and where the truck can park.",
        "**Set aside items we can't take.** The list is in [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take).",
        "**Be there, or arrange access.** If you won't be home, tell us how the crew gets in and where the items are.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: photograph the pile with the doorway in shot",
      text: "A door, a couch or a bin in the photo gives a sense of scale, so a quote is not a guess. Take one wide shot and one close-up, and mention anything heavy or awkward, like a piano or a wardrobe that won't fit through a door. The clearer the photos, the closer the price is to the final price.",
    },
    {
      type: "image",
      src: img("pile-ready-by-garage-for-pickup.webp"),
      alt: "An NRR crew member holding a clipboard in a Sydney garage, looking at a worn armchair, stacked boxes, flattened cardboard and two black bags grouped together with a clear path to the driveway and truck",
      caption: "Grouping the pile in one spot with a clear path out helps the crew work quickly.",
    },
    { type: "h2", text: "How much does same day rubbish removal cost?" },
    {
      type: "p",
      text: `You pay a fixed price for the space your rubbish takes in the truck. Our price list is by load size, with no separate line for same day. A single item is ${p("single")}, and a full truck of 8 m³ is ${p("8")}.`,
    },
    {
      type: "table",
      caption: "National Rubbish Removal household prices, Sydney metro",
      head: ["Load", "What it suits", "Price"],
      rows: [
        ["Minimum pickup", "One mattress, fridge or couch (up to 1 m³)", p("single")],
        ["1 m³", "A few furniture items and bags", p("1")],
        ["2 m³", "A small room or a trailer load", p("2")],
        ["4 m³", "Half a truck: studio declutter or garden clean-up", p("4")],
        ["6 m³", "Garage or shed clean-out", p("6")],
        ["8 m³", "Full truck: whole-home or big reno clean-up", p("8")],
      ],
    },
    {
      type: "p",
      text: "These are the household prices. Builder waste, green waste and commercial loads have their own price lists. Use the [price estimator](/quote-estimator) to check yours, read [how much rubbish removal costs in Sydney](/blog/rubbish-removal-cost-sydney) for what changes a quote, or see [how much rubbish fits in a truck](/blog/how-much-is-a-cubic-metre-of-rubbish) to size up your pile.",
    },
    { type: "review", name: "Ali Hijazi" },
    { type: "h2", text: "When is same day rubbish removal worth it?" },
    {
      type: "p",
      text: "It is worth it when a date is already fixed and the rubbish is in the way: an inspection, a delivery, a settlement, guests or a lease handover. When nothing is pressing, booking a few days ahead gives you more choice of time.",
    },
    {
      type: "list",
      items: [
        "**End of lease or a move.** The keys go back on a set day and the agent inspects the property. See the [end of lease checklist](/blog/end-of-lease-checklist-sydney) and [end of lease rubbish removal](/end-of-lease-rubbish-removal).",
        "**A delivery is coming.** The new couch or fridge arrives tomorrow and the old one is still in the way.",
        "**Guests are arriving.** Our [Christmas clear-out guide](/blog/christmas-clean-up-rubbish-removal) has a room-by-room plan.",
        "**A sudden clear-out.** A storm clean-up or a change of plans.",
      ],
    },
    { type: "h2", text: "Is same day faster than a council clean-up?" },
    {
      type: "p",
      text: "Yes, usually. Council clean-ups are good value, but you book a date and wait. City of Parramatta's clean-up page, for example, says the next available day may be up to four weeks away, that you can put out less than 2 cubic metres, and that items go out only the day before your booked date. Other councils run their own rules, so check yours.",
    },
    {
      type: "table",
      caption: "Same day pickup compared with a council clean-up",
      head: ["", "Same day private pickup", "Council clean-up"],
      rows: [
        ["Wait time", "Same day when booked before 1pm, otherwise often next day", "A booked council date, which may be weeks away"],
        ["Where it's collected from", "Inside the house, garage or yard", "The kerb, put out the day before"],
        ["Cost", "Paid, fixed price", "Usually free for eligible residents"],
        ["Limits", "Priced by volume, up to a full truck", "Set by the council. Parramatta's is under 2 m³"],
      ],
    },
    {
      type: "p",
      text: "Many people use both: the council for the light items and a private crew for the bulky pieces or the overflow. Our guide to [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal) explains how to combine them.",
    },
    { type: "h2", text: "What can't go on a same day pickup?" },
    {
      type: "p",
      text: "The same short list applies to every pickup, same day or not: asbestos, chemicals, gas and oils, food or liquid waste, e-waste, medical waste and a few more. If you're unsure about an item, send us a photo and we'll tell you straight.",
    },
    {
      type: "p",
      text: "For household problem waste, NSW Community Recycling Centres are the usual route. The Inner West Council's page says they accept items such as paint, gas bottles, batteries and e-waste for free, in household quantities of up to 20 kg or 20 litres. Check [your council's Community Recycling Centre page](https://www.innerwest.nsw.gov.au/drop-offs-and-recycling-centres/community-recycling-centres) for the nearest one and what it takes.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Same day depends on availability",
      text: "We aim to collect the same day when you book before 1pm, but it can't be guaranteed. If today is full, we'll say so and offer the next slot, so you can plan around it.",
    },
    {
      type: "cta",
      title: "Need it gone today?",
      text: "Call or WhatsApp a photo before 1pm for a fixed price. The crew carries it out, loads it and sweeps up.",
    },
  ],
  faqs: [
    {
      q: "Do you really do same day rubbish removal in Sydney?",
      a: "Yes. Same day rubbish removal is available across the Sydney Metro area. Book in the morning or early afternoon, ideally before 1pm, and we can usually collect the same day.",
    },
    {
      q: "What if I book after 1pm?",
      a: "We'll do our best, but the crew may not be able to reach you until the next day. Ask when you call and we'll tell you what's possible.",
    },
    {
      q: "Does same day cost extra?",
      a: `The price is fixed and based on the space your rubbish takes up, with our price list set by load size. It starts from ${p("single")} for one item. It is confirmed before we lift anything, and covers labour, loading, transport, tip fees and sweep-up.`,
    },
    {
      q: "Do I need to be home?",
      a: "Not necessarily. Tell us how the crew gets in and where the items are, and send photos when you book.",
    },
    {
      q: "Can you collect on a weekend?",
      a: `Yes. We work seven days a week: ${hours}.`,
    },
  ],
  services: ["household-rubbish-removal", "end-of-lease-rubbish-removal"],
};
