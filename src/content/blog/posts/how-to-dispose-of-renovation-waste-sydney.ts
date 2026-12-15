import { formatQuote, PRICE_GUIDE, quoteFor, FULL_LOAD_M3, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "how-to-dispose-of-renovation-waste-sydney";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const C = "construction-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(C, vol));
const guide = (label: string) => PRICE_GUIDE.flatMap((g) => g.items).find((i) => i.label === label)?.price ?? "a quoted price";
const bathroom = guide("Standard bathroom strip-out");
const kitchen = guide("Standard kitchen strip-out");

export const post: BlogPost = {
  slug,
  title: "How to Dispose of Renovation Waste in Sydney: A Guide",
  h1: "How to Dispose of Renovation Waste in Sydney: A Homeowner's Guide",
  description: `Plasterboard, timber, tiles and rubble: how Sydney homeowners can dispose of renovation waste legally, what to check for asbestos, and what it costs from ${p("2")}.`,
  excerpt: "Council clean-ups usually say no to building waste. Here is how to sort renovation waste, check for asbestos, choose between a skip and a crew, and what a pickup costs.",
  category: "Disposal & Recycling",
  primaryKeyword: "how to dispose of renovation waste sydney",
  keywords: [
    "renovation waste disposal sydney",
    "building waste removal sydney",
    "how to get rid of plasterboard",
    "reno rubbish removal",
    "construction waste removal for homeowners",
    "bathroom renovation waste",
  ],
  published: "2026-12-15",
  updated: "2026-12-15",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew carrying plasterboard sheets and timber offcuts out of a Sydney home towards the truck during a renovation clean-up",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `Sort renovation waste by material, check any pre-1990 walls, ceilings or sheeting for asbestos before you demolish, then book a crew or a skip. Most councils won't collect building waste in a household clean-up. NRR takes plasterboard, timber, tiles, bricks and concrete, priced by volume from ${p("2")} for 2 m³.`,
  takeaways: [
    "Council clean-ups usually refuse building waste, so check your council's list before you put anything on the kerb.",
    "Homes built before 1990 may contain asbestos. You can't tell by looking, so get suspect sheeting tested before you break it.",
    "Asbestos, wet concrete, chemicals and contaminated material can't go in a normal renovation load.",
    `A builder waste pickup costs ${p("2")} for 2 m³ and ${p("8")} for a full ${FULL_LOAD_M3} m³ truck, including loading and disposal fees.`,
    "Keep heavy rubble separate from light waste like offcuts and packaging. It makes the job quicker and easier to quote.",
  ],
  body: [
    { type: "h2", text: "How do I get rid of renovation waste in Sydney?" },
    {
      type: "p",
      text: "You have four realistic options: book a council clean-up if your council accepts building waste, hire a skip bin, drive it to a tip yourself, or book a rubbish removal crew to load it and take it away. For anything more than a few bags, a skip or a crew is usually the practical choice, because renovation waste is heavy, bulky and awkward to move.",
    },
    {
      type: "table",
      caption: "Ways to dispose of renovation waste in Sydney",
      head: ["Option", "Who loads it", "Good for", "Watch out for"],
      rows: [
        ["Council clean-up", "You, to the kerb", "Old furniture and general household items", "Many councils exclude building waste. Check your council's list."],
        ["Skip bin", "You", "A long renovation with waste every day", "Street placement usually needs council approval, and heavy waste can hit weight limits."],
        ["Tip run", "You", "Small amounts you can lift into a ute or trailer", "Your time, fuel, queues, and tip fees. Some materials are refused."],
        ["Rubbish removal crew", "The crew", "Stage clean-ups and finished jobs", "You need photos or a volume estimate to get a fixed price."],
      ],
    },
    {
      type: "p",
      text: "Our guides on [skip bin vs rubbish removal](/blog/skip-bin-vs-rubbish-removal-sydney) and [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal) go into the costs and rules for each option.",
    },
    { type: "h2", text: "What counts as renovation waste, and what can't go in the load?" },
    {
      type: "p",
      text: "Renovation waste is the debris left by building and demolition work at your home. The crew can take the usual non-hazardous materials, but a few things need a specialist and must be kept out of the load.",
    },
    {
      type: "table",
      caption: "What National Rubbish Removal can and can't take from a renovation",
      head: ["We can take", "We can't take"],
      rows: [
        ["Plasterboard offcuts and sheets", "Asbestos or fibro cement sheeting"],
        ["Timber and framing", "Wet concrete, hot ash and silica"],
        ["Tiles, bricks and cured concrete", "Chemicals, gas and oils"],
        ["Packaging and pallets", "Hazardous or contaminated materials"],
        ["Old fixtures and fittings", "Polystyrene or foam insulation, and e-waste"],
      ],
    },
    {
      type: "p",
      text: "Paint, cleaners and solvents need their own route. Household quantities of paint can usually go to a [Community Recycling Centre](https://www.innerwest.nsw.gov.au/drop-offs-and-recycling-centres/community-recycling-centres), which in the Inner West is free for household amounts with a limit of 20 litres or 20 kilograms per container. Limits and accepted items differ by site, so check with your local centre first. Our guide to [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take) covers the full list.",
    },
    { type: "h2", text: "How do I check for asbestos before I demolish anything?" },
    {
      type: "p",
      text: "Treat any pre-1990 wall sheeting, eave lining, wet-area wall or old floor tile as possible asbestos until it's tested, because you can't tell by looking. NSW's asbestos website notes that asbestos was used in more than 3,000 building materials and that homes built before 1990 may contain it.",
    },
    {
      type: "list",
      items: [
        "**Stop before you cut, drill, sand or break** any suspect material. Disturbing it is what releases the fibres.",
        "**Get a sample tested** by a testing lab, or ask a licensed asbestos assessor. The [NSW asbestos website](https://www.asbestos.nsw.gov.au/) lists labs and assessors.",
        "**Use a licensed professional for removal.** SafeWork NSW says a licence is required for any friable asbestos and for more than 10 square metres of non-friable (bonded) asbestos, and recommends a licensed professional for any amount. The NSW asbestos website advises the same for renovations, big or small.",
        "**Never put it in a skip, a bin or a mixed load.** Asbestos can only go to a landfill licensed to accept it.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "If you suspect asbestos, leave it alone",
      text: "If our crew finds suspected asbestos on a job, we stop and leave it untouched. A test is cheap compared with the cost of contaminating a whole load. This guide is general information, not legal or safety advice: check the current rules with [SafeWork NSW](https://www.safework.nsw.gov.au/hazards-a-z/asbestos) or the NSW EPA before any removal.",
    },
    {
      type: "image",
      src: img("renovation-waste-sorted-into-piles.webp"),
      alt: "Stacked timber, plasterboard sheets and a tub of broken offcuts sorted separately on a driveway beside a Sydney renovation and the NRR truck",
      caption: "Keeping timber, plasterboard and offcuts in separate piles makes a load quicker to price and to clear.",
    },
    { type: "h2", text: "How much renovation waste will I have?" },
    {
      type: "p",
      text: `Most home renovations produce somewhere between a few cubic metres and a full ${FULL_LOAD_M3} m³ truck, but the only reliable way to know is to measure what you have. Our trucks are priced by volume, and a full truck is ${FULL_LOAD_M3} m³. These rough guides, worked out from standard sizes, help you judge your pile.`,
    },
    {
      type: "table",
      caption: "Rough guides for judging a renovation load (estimates, not measurements)",
      head: ["Material", "Rough guide", "How it was worked out"],
      rows: [
        [
          "Plasterboard",
          "10 whole sheets stacked flat is about 0.3 m³",
          "A standard 2.4 m × 1.2 m sheet that is about 10 mm thick is 0.029 m³. Ten sheets is 0.29 m³. Broken offcuts take up more space.",
        ],
        [
          "Concrete",
          "A 10 m² slab, 100 mm thick, is 1 m³ and weighs roughly 2.4 tonnes",
          "10 m² × 0.1 m = 1 m³. Concrete weighs about 2,400 kg per m³. Broken pieces fill more space than that.",
        ],
        [
          "Mixed demolition",
          "Measure the pile: length × width × height in metres",
          "A pile 2 m long, 1.5 m wide and 1 m high is 3 m³ before it settles.",
        ],
      ],
    },
    {
      type: "p",
      text: "Heavy materials like concrete, bricks and tiles are the reason a skip's weight limit catches people out. Our [brick and concrete removal](/brick-and-concrete-removal) service sorts rubble from lighter waste so the price reflects what you actually have.",
    },
    { type: "h2", text: "How should I sort and stage renovation waste?" },
    {
      type: "p",
      text: "Keep the waste in separate piles by material and close to where the truck can park. A clear, sorted site is faster to load, easier to quote and safer to walk around while the trades keep working.",
    },
    {
      type: "steps",
      items: [
        "**Test first.** Confirm suspect materials are not asbestos before any demolition starts.",
        "**Make three piles.** Heavy rubble (bricks, concrete, tiles), timber and metal, and light waste like plasterboard, packaging and offcuts.",
        "**Pull out the extras.** Set aside paint, chemicals, gas bottles and electronics. They need a different disposal route.",
        "**Clear a path to the truck.** Move piles to a driveway, garage or the front garden. Tell us about stairs, narrow gates or no parking.",
        "**Send photos.** Photos of each pile, with something for scale, let us confirm a price before the day.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: separate the heavy from the light",
      text: "A pile of plasterboard offcuts and a pile of broken tiles are very different jobs, even if they look the same size in a photo. If you keep rubble separate from the light waste and send photos of each, the quote matches the job and nobody has surprises on the day. Also keep stairs and paths clear. Carrying out through a clear path is faster and safer.",
    },
    { type: "h2", text: "How much does renovation waste removal cost in Sydney?" },
    {
      type: "p",
      text: "Builder waste pickups are priced by the space the waste takes up in the truck, and the price includes labour, loading, transport and disposal fees. The price is confirmed before we lift anything.",
    },
    {
      type: "table",
      caption: "National Rubbish Removal builder waste prices, Sydney metro",
      head: ["Load size", "How much of the truck", "Price"],
      rows: [
        ["2 m³", "A quarter truck", p("2")],
        ["4 m³", "Half a truck", p("4")],
        ["6 m³", "Three-quarters of a truck", p("6")],
        ["8 m³", "A full truck", p("8")],
      ],
    },
    {
      type: "p",
      text: `Bigger demolition jobs are priced differently. A standard bathroom strip-out is guided at ${bathroom} and a standard kitchen strip-out at ${kitchen}, confirmed after photos or a site visit. Use the [price estimator](/quote-estimator) for a quick guide, or send photos for a fixed price. See [how much rubbish removal costs in Sydney](/blog/rubbish-removal-cost-sydney) for what changes a quote.`,
    },
    { type: "review", name: "Romeo Aoun" },
    { type: "h2", text: "Should I use a skip bin or a crew for a renovation?" },
    {
      type: "p",
      text: "Use a skip if you will fill it slowly over several days and have space for it, and use a crew when you want the waste gone in one visit without lifting any of it yourself. Many people combine both: a skip for daily offcuts and a crew for the heavy or bulky clean-up at the end.",
    },
    {
      type: "p",
      text: "Book [building materials disposal](/building-materials-disposal) for plasterboard, offcuts and reno waste, or [construction site clean up](/construction-site-clean-up) if a builder needs the site cleared between stages. Old decking and framing can go through [timber removal](/timber-removal), and metal through [scrap metal removal](/scrap-metal-removal).",
    },
    {
      type: "image",
      src: img("crew-loading-bricks-and-rubble-into-truck.webp"),
      alt: "NRR crew member in gloves and boots loading broken bricks and concrete rubble from a pile beside a Sydney driveway into the truck",
      caption: "Heavy rubble is loaded by hand so you don't have to wheelbarrow it.",
    },
    {
      type: "cta",
      title: "Clear the renovation waste in one visit",
      text: "Send photos of your plasterboard, timber and rubble for a fixed price. The crew loads everything, sweeps up and takes it away.",
    },
  ],
  faqs: [
    {
      q: "Can I put plasterboard in my household bin?",
      a: "No. Renovation waste doesn't belong in your general waste or recycling bin, and bin collections aren't set up for it. Book a skip or a rubbish removal crew, or check whether your council accepts building waste.",
    },
    {
      q: "Does the council collect renovation waste?",
      a: "Most councils exclude building and renovation waste from their household clean-ups, but rules differ by council. Check your council's accepted items list before you put anything out.",
    },
    {
      q: "Can you take bricks and concrete from a renovation?",
      a: "Yes, cured bricks, concrete, tiles and pavers can be loaded and taken away. We can't take wet concrete, silica or contaminated material.",
    },
    {
      q: "Will you take asbestos or fibro sheeting?",
      a: "No. We can't take asbestos or fibro cement sheeting. If you suspect it, don't disturb it, get it tested and use a licensed asbestos professional.",
    },
    {
      q: "Do I need to sort the waste before you arrive?",
      a: "It isn't required, but sorting by material makes the job faster and easier to price. Mixed loads are priced by the space they take up in the truck.",
    },
  ],
  services: ["building-materials-disposal", "construction-site-clean-up"],
};
