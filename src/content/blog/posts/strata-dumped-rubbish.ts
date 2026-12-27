import { formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "strata-dumped-rubbish";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));

export const post: BlogPost = {
  slug,
  title: "Dumped Rubbish in a Strata Building: Who Pays? (NSW)",
  h1: "Dumped Rubbish in Your Unit Block: Who's Responsible?",
  description: `Who is responsible for dumped rubbish in a NSW strata building? What the owners corporation can do, and how to clear it from ${p("single")}.`,
  excerpt: "Dumped furniture in the car park or bin room is a common strata headache. Here is who is responsible under NSW rules, how abandoned goods are handled and how to get it cleared.",
  category: "Business & Building",
  primaryKeyword: "strata dumped rubbish",
  keywords: [
    "dumped rubbish in strata building",
    "who is responsible for rubbish in common property nsw",
    "abandoned goods strata nsw",
    "strata bin room overflow",
    "strata illegal dumping car park",
    "strata by-law rubbish dumping",
  ],
  published: "2026-12-27",
  updated: "2026-12-27",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew in black and orange uniforms carrying a worn fabric couch across a Sydney apartment building car park toward the NRR truck, with a mattress already loaded in the back",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `In a NSW strata building, the owners corporation (run day to day by the strata committee or manager) is responsible for common property, including clearing dumped rubbish from car parks, bin rooms and hallways. It can act against the person who dumped it under the by-laws. A single dumped item costs ${p("single")} to clear with NRR.`,
  takeaways: [
    "The owners corporation must repair and maintain common property, and in practice that includes keeping car parks, bin rooms and hallways clear.",
    "Rubbish, food and plants left on common property can be disposed of without notice. Other abandoned goods need notice first, and the wait depends on their value.",
    "If you know who dumped it, the by-law process is a warning, then a notice to comply, then free Fair Trading mediation, then NCAT.",
    `Clearing is a fixed price based on the space it fills in the truck. A single item is ${p("single")}, a few items and bags are ${p("1")} and a small room's worth is ${p("2")}.`,
    "Take dated photos before anything moves, tell the strata manager and keep a record. That protects the building if someone later claims the goods.",
  ],
  body: [
    { type: "h2", text: "Who is responsible for dumped rubbish in a strata building?" },
    {
      type: "p",
      text: "The owners corporation is responsible for common property, and dumped rubbish in a car park, bin room, lift lobby or hallway sits on common property. The NSW Government says the owners corporation or strata committee must repair and maintain common property, while owners look after what is inside their own lot.",
    },
    {
      type: "p",
      text: "In practice the strata manager or building manager organises the clean-up on the committee's behalf. If you are a resident, report it to them rather than clearing it yourself. If you are on the committee, the cost of clearing usually comes out of the building's funds unless you can show who dumped the items. Check your strata plan and by-laws if it is unclear what counts as common property in your scheme.",
    },
    {
      type: "table",
      caption: "Who looks after what in a NSW strata building",
      head: ["Where the rubbish is", "Who deals with it", "First step"],
      rows: [
        ["Car park, bin room, lift lobby, hallway, driveway (common property)", "Owners corporation, usually through the strata manager", "Report it with photos"],
        ["Inside a unit (a lot)", "The lot owner, or the tenant by agreement", "Talk to the owner or agent"],
        ["Balcony of a unit", "Depends on your by-laws and strata plan", "Check the by-laws"],
        ["The kerb outside the building", "Often the council", "Check your council's rules"],
      ],
    },
    {
      type: "image",
      src: img("bin-room-overflow-cleared-apartment-block.webp"),
      alt: "An NRR crew member in uniform carrying a broken timber bookcase and flattened cardboard out of a tidy apartment building bin room with wheelie bins lined up beside him",
      caption: "Bin room overflow, like a broken bookcase and flattened boxes, is one of the most common strata call-outs.",
    },
    { type: "h2", text: "What can the owners corporation do about the person who dumped it?" },
    {
      type: "p",
      text: "If the dumper is a resident or tenant, the owners corporation can enforce the by-laws, which bind everyone living in the scheme. NSW Fair Trading describes a step-by-step process.",
    },
    {
      type: "steps",
      items: [
        "**Warning.** Talk to the person and ask them to follow the by-law.",
        "**Notice to comply.** If it continues, send a written notice by post or email that names the by-law and says the matter could go to the Tribunal.",
        "**Mediation.** If the breach continues, the owners corporation can seek an order through NSW Fair Trading's free mediation service.",
        "**Tribunal.** If mediation does not resolve it, the NSW Civil and Administrative Tribunal (NCAT) can decide whether a breach happened and can issue a fine of up to $1,100, with higher fines for repeat breaches.",
      ],
    },
    {
      type: "p",
      text: "Most dumping cannot be traced to a person, so this process only helps when you know who did it. A clear notice in the lobby and bin room that says where bulky items should go is a low-cost start. Our [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal) guide explains the legal alternatives residents have, so you can point them to something.",
    },
    { type: "h2", text: "Can the strata committee just throw out abandoned items?" },
    {
      type: "p",
      text: "Sometimes, but it depends on what the item is. Under NSW Fair Trading's abandoned goods rules, rubbish, food and plants can be disposed of without notice, but other goods need a reasonable effort to find the owner first, and the wait depends on the estimated value.",
    },
    {
      type: "table",
      caption: "Abandoned goods on common property: what NSW Fair Trading says",
      head: ["What was left", "What the owners corporation must do"],
      rows: [
        ["Rubbish, food or plants", "No notice needed. Can be disposed of in any appropriate manner."],
        ["Goods worth under $1,000", "Notify the owner and wait at least 14 days, then dispose of them appropriately."],
        ["Goods worth $1,000 to $20,000", "Notify the owner in writing, wait at least 28 days, then sell them for a fair value."],
        ["Goods worth over $20,000", "Get an NCAT order first."],
        ["Personal documents", "Notify in writing and wait at least 28 days before secure destruction."],
        ["A car", "Only dispose of it with proof it is not stolen. Get advice first."],
      ],
    },
    {
      type: "p",
      text: "If the owner cannot be found, goods can be moved into storage and a disposal notice displayed on common property. Goods left on a lot, rather than common property, need the lot owner's consent before anyone acts. These are Fair Trading's rules as published on [the NSW abandoned goods page](https://www.nsw.gov.au/housing-and-construction/strata/living/abandoned-goods). Your strata manager should confirm which one applies before anything is thrown out.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: photograph first, then clear",
      text: "Before anything is moved, take dated photos of the items and where they are, and send them to the strata manager. It gives the committee a record if someone turns up later asking for their goods, and it lets us confirm a fixed price from the photos before we arrive.",
    },
    { type: "review", name: "Belinda Jovcevski" },
    { type: "h2", text: "How do I get dumped rubbish cleared from a unit block?" },
    {
      type: "p",
      text: "Send photos of the pile to a rubbish removal company for a fixed price, get the strata manager to approve it, then book a time that suits the building. Our crew carries everything out, loads the truck and sweeps up, so there is nothing left for the committee to handle.",
    },
    {
      type: "steps",
      items: [
        "**Photograph the items** from a couple of angles, with the location in frame.",
        "**Tell the strata manager** and ask about any rules for lifts, loading docks or visitor parking.",
        "**Get a fixed price** by sending photos or using the [price estimator](/quote-estimator).",
        "**Book a time** and give the crew access to the car park or loading area.",
        "**Keep the invoice** for the building's records.",
      ],
    },
    {
      type: "p",
      text: "NRR clears dumped furniture, mattresses, bin room overflow and basement clear-outs for strata buildings. See [strata rubbish removal](/strata-rubbish-removal) for what we take, including one-off and scheduled pickups. Bulky items that are a hazard, like a mattress blocking a fire exit, are worth clearing quickly, and [same day rubbish removal](/blog/how-does-same-day-rubbish-removal-work) is available across Sydney metro when you book early in the day.",
    },
    {
      type: "image",
      src: img("crew-photographing-cleared-car-park-bay-for-strata-manager.webp"),
      alt: "An NRR crew member in uniform photographing an empty, swept car park bay in an apartment building basement, with the NRR truck parked in the background",
      caption: "A swept, empty bay after a clear-out. A photo of the finished job is useful for the strata manager's records.",
    },
    { type: "h2", text: "How much does it cost to clear dumped rubbish from a strata building?" },
    {
      type: "p",
      text: `A single dumped item such as a couch or mattress costs ${p("single")} to clear, and a few items plus bags is ${p("1")}. Our price is fixed by the space the rubbish takes up in the truck, and it includes the crew, loading, transport, tip fees and sweep-up.`,
    },
    {
      type: "table",
      caption: "National Rubbish Removal household prices, Sydney metro",
      head: ["What was dumped", "Load size", "Price"],
      rows: [
        ["One couch, mattress or fridge", "Minimum pickup", p("single")],
        ["A few furniture items and bags", "1 m³", p("1")],
        ["Bin room overflow or a small room's worth", "2 m³, a quarter truck", p("2")],
        ["A spare-room-sized pile", "3 m³", p("3")],
        ["A larger pile across a car park or basement", "4 m³, half a truck", p("4")],
      ],
    },
    {
      type: "p",
      text: "These sizes are rough guides, and the crew confirms the load from your photos. Read [how much rubbish fits in a truck](/blog/how-much-is-a-cubic-metre-of-rubbish) to size up a pile, and see [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take) before you book, because things like chemicals, gas, e-waste and asbestos can't go in our truck. Ask us about scheduled pickups if dumping keeps coming back.",
    },
    { type: "h2", text: "How do we stop people dumping rubbish in the first place?" },
    {
      type: "p",
      text: "Make it easy to do the right thing and obvious that dumping will be noticed. Rubbish tends to attract more rubbish, so clear it fast and keep the area tidy.",
    },
    {
      type: "list",
      items: [
        "**Put up clear signs** in the bin room and car park saying where bulky items go and who to contact.",
        "**Tell residents about the options.** Council bulky waste pickups vary by council, so share your council's booking details and our [mattress disposal guide](/blog/how-to-dispose-of-a-mattress-sydney).",
        "**Help movers.** End-of-lease clear-outs cause many dumps. Remind tenants about [end of lease rubbish removal](/end-of-lease-rubbish-removal) and give agents a link.",
        "**Clear dumps within days.** A neat bay is less likely to become a tip.",
        "**Consider a by-law or building rule** about moving out and bulky items, and have your strata manager check it with your scheme's rules.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Check with your strata manager or Fair Trading",
      text: "This guide is general information, not legal advice. Every scheme has its own by-laws and strata plan. For disputes, ask your strata manager, NSW Fair Trading or a strata lawyer.",
    },
    {
      type: "cta",
      title: "Get a fixed price to clear your building",
      text: "Send photos of the dumped items and tell us where they are. We confirm a fixed price, carry everything out, load it and sweep up.",
    },
  ],
  faqs: [
    {
      q: "Who pays to remove dumped rubbish from strata common property?",
      a: "Usually the owners corporation, from the building's funds, because it must maintain common property. If you can show who dumped the items, the by-law process lets the committee act against that person.",
    },
    {
      q: "Can I put dumped rubbish out for council clean-up?",
      a: "Possibly, but council rules and booking limits vary for unit blocks, and some councils ask the strata manager to book. Check your council's rules before relying on it.",
    },
    {
      q: "How quickly can dumped items be cleared?",
      a: "Same day pickup is available across Sydney metro when you book in the morning or early afternoon, subject to the building's access rules.",
    },
    {
      q: "Do you take dumped mattresses and furniture from car parks?",
      a: "Yes. Mattresses, couches, bookcases, boxes and general bin room overflow are all part of strata clear-outs. We can't take chemicals, gas, e-waste or asbestos.",
    },
    {
      q: "Do you offer regular pickups for a strata building?",
      a: "Yes, we offer one-off and scheduled pickups for strata buildings. Contact us to discuss your building.",
    },
  ],
  services: ["strata-rubbish-removal", "household-rubbish-removal"],
};
