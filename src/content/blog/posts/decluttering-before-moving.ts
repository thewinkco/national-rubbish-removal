import { EXCLUDED_ITEMS, formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "decluttering-before-moving";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));
const excluded = EXCLUDED_ITEMS.slice(0, 5).map((s) => s.toLowerCase()).join(", ");

export const post: BlogPost = {
  slug,
  title: "Decluttering Before Moving: What to Throw Out First",
  h1: "Moving House? What to Throw Out Before You Move",
  description: `Decluttering before moving house in Sydney: what to bin, sell or donate first, how to sort room by room, and what a clear-out costs from ${p("single")}.`,
  excerpt: "Every box you don't pack is a box you don't carry, unpack or pay to move. Here is what to throw out before a Sydney move, a room-by-room order of attack and what to do with the leftovers.",
  category: "Home & Family",
  primaryKeyword: "decluttering before moving",
  keywords: [
    "what to throw out before moving",
    "declutter before moving house",
    "moving house declutter checklist",
    "what to get rid of before moving",
    "moving house clear out sydney",
    "downsizing before a move",
  ],
  published: "2026-12-22",
  updated: "2026-12-22",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew in black and orange uniforms carrying a worn armchair out the front door of a Sydney brick house toward the NRR truck parked on the street",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `Before you move, throw out anything broken, worn out or unused for a year, and sell or donate what is still good. Do it room by room, starting with the garage and storage, four weeks out. Whatever is left can go in one pickup: a few items is ${p("1")}, and a small room is ${p("2")}.`,
  takeaways: [
    "Start four weeks before moving day with the rooms you use least: garage, storage, spare room and wardrobes.",
    "Sort everything into four piles: keep, sell, donate, rubbish. If it is broken, worn out or unused for a year, it is a hard question why it is coming with you.",
    "Sell or donate good items early, because charity pickups and marketplace buyers both take days or weeks to arrange.",
    `Book the rubbish pickup a few days before the removalists arrive. A minimum pickup is ${p("single")}, 1 m³ is ${p("1")} and a quarter truck (2 m³) is ${p("2")}.`,
    "Paint, gas bottles, batteries and e-waste can't go in our truck. Take them to a Community Recycling Centre or check with your council.",
  ],
  body: [
    { type: "h2", text: "What should I throw out before I move house?" },
    {
      type: "p",
      text: "Throw out anything broken, worn out, expired or not used in the last year, and anything you would not pay to carry to a new home. Everything you take costs you time to pack, space in the truck and effort to unpack, so each item should earn its place.",
    },
    {
      type: "list",
      items: [
        "**Broken items.** The wobbly chair, the lamp that needs a new part, the printer that has not worked since 2022.",
        "**Worn-out furniture.** Stained couches, sagging mattresses and flat-pack pieces that will not survive being taken apart again.",
        "**Duplicates.** Three can openers, five sets of sheets for one bed, a second ironing board.",
        "**Expired pantry and bathroom items.** Old food, spices, medicines and toiletries. Our crew can't take food or liquid waste, so empty and bin these yourself.",
        "**Old paperwork and boxes.** Shred what you do not need and flatten cardboard. You will get new boxes when you pack.",
        "**Things you keep meaning to deal with.** The 'one day' pile in the garage is the biggest saver. Our [garage clean-out checklist](/blog/garage-clean-out-checklist) shows how to sort it fast.",
      ],
    },
    {
      type: "p",
      text: "A good test: if you would not pack it first, you probably do not need it. If you haven't used it in a year and it has no sentimental value, it can go.",
    },
    {
      type: "image",
      src: img("sorted-piles-in-garage-before-moving.webp"),
      alt: "A Sydney single garage with boxes of keepers on the left, a bike and floor lamp in the middle, and a broken timber chair and two black rubbish bags on the right, with the NRR truck parked outside",
      caption: "Sorting into piles before moving day makes the pickup quote simple.",
    },
    { type: "h2", text: "How far ahead should I start decluttering for a move?" },
    {
      type: "p",
      text: "Start about four weeks before moving day. That gives you time to sell items, book a charity pickup and arrange a rubbish removal without a last-minute rush. If your move is sooner, work the same order in less time and book the pickup first.",
    },
    {
      type: "table",
      caption: "A four-week declutter plan for a Sydney move",
      head: ["When", "What to do", "Why then"],
      rows: [
        ["4 weeks out", "Garage, storage cage, spare room, loft. List good items for sale.", "These are the rooms you use least, so sorting does not disrupt daily life."],
        ["3 weeks out", "Book charity pickups. Wardrobes and bookshelves next.", "Charity pickups can take time to arrange, so ask early."],
        ["2 weeks out", "Kitchen, bathroom and laundry. Use up or bin food, cleaning products and toiletries.", "Use up the pantry, so there is less to pack."],
        ["1 week out", "Gather every 'rubbish' item in one spot and get a fixed price for pickup.", "One pile makes a quote simple."],
        ["2 to 3 days out", "Rubbish pickup. Then pack what is left.", "Packing an uncluttered house is faster."],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: keep the rubbish in its own pile",
      text: "Keep rubbish in its own spot, like the garage, and clear it a few days before moving day. A rubbish pile mixed in with the things you are keeping is easy to pack by mistake. A separate pile also makes it easy to send us one set of photos for a fixed price.",
    },
    { type: "h2", text: "How do I declutter room by room?" },
    {
      type: "p",
      text: "Work one room at a time, finish it, then move on. Taking a little from every room leaves the whole house half sorted and you feeling behind. Start with the rooms where decisions are easiest.",
    },
    {
      type: "steps",
      items: [
        "**Garage, shed and storage.** Biggest pile, fewest feelings. Old paint, tools you never use, broken bikes and spare timber go first.",
        "**Spare room and study.** Old computers, cables, paperwork and furniture nobody uses.",
        "**Wardrobes.** Bag anything you haven't worn in a year. Donate clean clothes and bin the worn-out ones.",
        "**Living areas.** Decide on furniture early. If a piece will not fit the new place, measure it against the new floor plan before you decide.",
        "**Kitchen and laundry.** Use what is in the pantry, and clear out chipped crockery, mismatched containers and broken appliances.",
        "**Bathroom.** Expired medicines and toiletries. Ask your pharmacist how to dispose of old medicines.",
      ],
    },
    { type: "review", name: "Adam Vee" },
    { type: "h2", text: "Should I sell, donate or throw things out?" },
    {
      type: "p",
      text: "Sell what is in good condition and worth the effort, donate what is clean and working, and throw out the rest. The choice depends on condition and on how much time you have. If your move is close, donating or binning is faster than waiting for a buyer.",
    },
    {
      type: "table",
      caption: "Where each item usually belongs",
      head: ["Item", "Best option", "Notes"],
      rows: [
        ["Good, clean furniture", "Sell or donate", "Many charities only take clean items in good condition. See [where to donate furniture in Sydney](/blog/donate-furniture-sydney)."],
        ["Working fridge or washing machine", "Sell, or book a pickup", "See [how to dispose of a fridge or washing machine](/blog/fridge-disposal-sydney)."],
        ["Old mattress", "Recycle or book a pickup", "Most charities do not take used mattresses. Our [mattress disposal guide](/blog/how-to-dispose-of-a-mattress-sydney) covers the options."],
        ["Broken furniture and general junk", "Rubbish pickup", "Priced by the space it fills in the truck."],
        ["Paint, gas bottles, batteries, e-waste", "Community Recycling Centre", "See the section below."],
        ["Clean clothes and books", "Donate", "Bag and label them for easy drop-off."],
      ],
    },
    {
      type: "image",
      src: img("crew-carrying-old-furniture-before-house-move.webp"),
      alt: "Two NRR crew in uniform carrying a timber bookcase and a rolled rug along an apartment hallway toward the lift, with stacked cardboard boxes against the wall",
      caption: "Two crew carry bulky pieces out, including through unit buildings with lifts.",
    },
    { type: "h2", text: "How much does a pre-move clear-out cost in Sydney?" },
    {
      type: "p",
      text: `A pre-move clear-out usually costs ${p("1")} to ${p("4")} for household rubbish with NRR, depending on how much space it takes in the truck. The price is fixed before we lift anything and includes the two-person crew, loading, transport, tip fees and sweep-up.`,
    },
    {
      type: "table",
      caption: "National Rubbish Removal household prices, Sydney metro",
      head: ["What you are clearing", "Load size", "Price"],
      rows: [
        ["One bulky item, like a couch or mattress", "Minimum pickup", p("single")],
        ["A few furniture items and bags", "1 m³", p("1")],
        ["A small room or a trailer load", "2 m³, a quarter truck", p("2")],
        ["A spare room or small shed", "3 m³", p("3")],
        ["Studio declutter or garage half", "4 m³, half a truck", p("4")],
        ["A packed single garage", "5 m³", p("5")],
      ],
    },
    {
      type: "p",
      text: "These sizes are rough guides, and a crew looking at your photos will confirm the load. Use the [price estimator](/quote-estimator) to check yours, or read [how much rubbish fits in a truck](/blog/how-much-is-a-cubic-metre-of-rubbish) to size up your pile. Selling or donating before you book lowers the volume, and so the price.",
    },
    { type: "h2", text: "What can't I put in a rubbish removal load?" },
    {
      type: "p",
      text: `Our crew can't take ${excluded} and a few other items. Check the full list in [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take), and set these aside before the pickup.`,
    },
    {
      type: "p",
      text: "For household problem waste, NSW Community Recycling Centres are the usual route. The Inner West Council's page says its centres accept items such as paint, gas bottles, fire extinguishers, batteries and e-waste for free, in household quantities of up to 20 kg or 20 litres. Rules differ by council, so check [your council's Community Recycling Centre page](https://www.innerwest.nsw.gov.au/drop-offs-and-recycling-centres/community-recycling-centres) for the nearest centre and what it takes. Do this before moving day, and ask your removalist what they will and will not carry.",
    },
    { type: "h2", text: "Can I use a council clean-up before I move?" },
    {
      type: "p",
      text: "Sometimes, but council clean-ups run on booked dates that may be weeks away, so they only suit a move with plenty of notice. Rules and limits vary by council, so check yours before you rely on it. Our [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal) guide explains how to combine them.",
    },
    {
      type: "p",
      text: "If you are renting and handing back keys, the NSW Government says tenants should remove all their belongings and leave the property in its original condition. Our [end of lease checklist](/blog/end-of-lease-checklist-sydney) covers the full plan, and [end of lease rubbish removal](/end-of-lease-rubbish-removal) can clear what is left. If you need it gone quickly, read [how same day rubbish removal works](/blog/how-does-same-day-rubbish-removal-work).",
    },
    {
      type: "callout",
      tone: "note",
      title: "Moving a loved one's home?",
      text: "If you are clearing a home after a death, the process is different. See our [deceased estate clearance guide](/blog/deceased-estate-clearance-guide).",
    },
    {
      type: "cta",
      title: "Clear the lot before moving day",
      text: "Send photos of what is going for a fixed price. We carry it out, load it and sweep up, so you can focus on packing.",
    },
  ],
  faqs: [
    {
      q: "How early should I declutter before moving?",
      a: "About four weeks is comfortable. Start with the garage and storage, then work through the rest of the house, and book rubbish removal a few days before the movers arrive.",
    },
    {
      q: "Is it cheaper to throw things out than to move them?",
      a: "Often yes for low-value items. Every item you keep takes packing time, truck space and unpacking time, so clearing old furniture first can shrink your moving load.",
    },
    {
      q: "Can you take the rubbish from my garage and storage cage?",
      a: "Yes. Show the crew every spot and they will carry it out and load it. If you live in a unit block, check lift and loading rules with the building manager first.",
    },
    {
      q: "What do I do with paint and gas bottles before I move?",
      a: "We can't take them. Take household quantities to a Community Recycling Centre, and check your council's page for what it accepts.",
    },
    {
      q: "Can I get a fixed price before the day?",
      a: `Yes. Send photos or use the estimator for a fixed price. A minimum pickup is ${p("single")}, and 1 m³ is ${p("1")}.`,
    },
  ],
  services: ["household-rubbish-removal", "end-of-lease-rubbish-removal"],
};
