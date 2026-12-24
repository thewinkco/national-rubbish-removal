import { SITE, formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "christmas-tree-disposal-sydney";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));
const g = (vol: VolumeId) => formatQuote(quoteFor("green-waste-removal", vol));

export const post: BlogPost = {
  slug,
  title: "Christmas Tree Disposal in Sydney: After-Christmas Guide",
  h1: "After Christmas: Boxes, Packaging and Your Tree",
  description: `How to get rid of your real or fake Christmas tree, cardboard boxes and packaging in Sydney, what goes in which bin, and a one-visit pickup from ${p("single")}.`,
  excerpt: "A real tree, a pile of boxes and a bag of wrapping paper: here is what goes in which bin in Sydney, what councils won't take, and the quick way to clear the lot.",
  category: "Home & Family",
  primaryKeyword: "christmas tree disposal sydney",
  keywords: [
    "how to dispose of a christmas tree",
    "real christmas tree disposal",
    "artificial christmas tree disposal",
    "christmas packaging recycling sydney",
    "cardboard boxes after christmas",
    "post christmas rubbish removal",
  ],
  published: "2026-12-24",
  updated: "2026-12-24",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew in black and orange uniforms lifting a dried-out real Christmas tree into the back of the truck, with a stack of flattened cardboard boxes on the driveway of a Sydney brick house",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `A real Christmas tree can usually be cut up and put in your green bin, as long as the lid closes flat. Flatten cardboard into the yellow bin. Old artificial trees, bulky boxes and polystyrene don't fit that system. For a whole after-Christmas pile, NRR collects it in one visit from ${p("single")}.`,
  takeaways: [
    "Real trees are green waste. Many Sydney councils accept them in the green bin if cut small enough for the lid to close flat. Check your council first.",
    "Artificial trees are not green waste. A broken one goes in the general rubbish or in a pickup. A good one is worth donating or keeping.",
    "Flatten cardboard and keep it loose in the yellow bin. Wrapping paper with foil, glitter or plastic coating goes in the red bin.",
    "Polystyrene packaging does not go in the yellow bin, and NRR cannot take it either. Ask your council about drop-off days.",
    `A tree plus a pile of boxes and bags is usually a minimum pickup or 1 m³ load: ${p("single")} to ${p("1")}.`,
  ],
  body: [
    { type: "h2", text: "How do I dispose of a real Christmas tree in Sydney?" },
    {
      type: "p",
      text: "Cut it up and put the pieces in your green bin, if your council accepts them. [Northern Beaches Council](https://www.northernbeaches.nsw.gov.au/services/rubbish-and-recycling/bins/bin-it-right/bin-it-green), for example, says fresh Christmas trees can go in the green vegetation bin if they are chopped down to manageable sizes so the lid closes flat, and that branches should be less than 75 mm thick. Other councils have their own size limits and pick-up options, so check your council's A to Z waste guide before you start sawing.",
    },
    {
      type: "steps",
      items: [
        "Take off every decoration, hook, tinsel strand and light. Lights are electrical waste and do not belong in the green bin.",
        "Check your council's rules on size and thickness for the green bin, and whether it books green waste pick-ups.",
        "Cut the trunk and branches into short lengths with a saw or loppers, so the bin lid closes flat.",
        "Do not bag it in plastic. Many councils refuse bagged garden waste.",
        "If it will not fit, or the bin is full of lawn clippings already, book a pickup instead of leaving it on the kerb.",
      ],
    },
    {
      type: "p",
      text: `If the tree is too big or too dry and spiky to cut up, a crew can take it whole. Clean green waste starts at ${g("1")} for up to 1 m³, and our [green waste removal](/green-waste-removal) service takes trees, branches and palm fronds in one visit. Our [guide to getting rid of green waste in Sydney](/blog/green-waste-removal-sydney) shows how council limits compare.`,
    },
    {
      type: "image",
      src: img("crew-loading-christmas-tree-into-truck.webp"),
      alt: "NRR crew member in black and orange uniform carrying a dried-out real Christmas tree across a lawn in a Sydney backyard toward the truck parked on the driveway",
      caption: "A dried-out tree can be carried out whole, or cut up first if you want it in the green bin.",
    },
    { type: "h2", text: "What do I do with an artificial Christmas tree?" },
    {
      type: "p",
      text: "Keep it or pass it on if it still stands and the lights work. If it is broken or shedding, it goes in the red general rubbish bin, or in a pickup with other rubbish. An artificial tree is made of plastic and metal wire, so it does not belong in the green bin or the yellow recycling bin.",
    },
    {
      type: "list",
      items: [
        "**Still good:** pack it away, or offer it on a local buy-swap group or to a charity shop that is open for Christmas stock. Call first, because many shops are full after Christmas.",
        "**Broken or moulting:** red bin if it fits in pieces, otherwise add it to a pickup.",
        "**Pre-lit with built-in lights:** the lights are electronic, so remove or separate them where you can. E-waste is on the list of items we cannot take (see [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take)).",
      ],
    },
    { type: "h2", text: "Can cardboard boxes and wrapping paper go in the recycling bin?" },
    {
      type: "p",
      text: "Clean, flattened cardboard and paper go in the yellow bin, but wrapping paper with foil, glitter or plastic coating does not. [Inner West Council](https://www.innerwest.nsw.gov.au/household-bins/recycling) says paper and cardboard must be flattened and loose in the bin, not bagged or crammed inside another box. Northern Beaches says plain torn wrapping paper goes in the blue bin after you take off the tape, and anything foil, glitter or plastic coated goes in the red bin.",
    },
    {
      type: "table",
      caption: "Where common after-Christmas items usually go (rules vary by council, so check yours)",
      head: ["Item", "Usually goes in", "Tip"],
      rows: [
        ["Cardboard boxes", "Yellow recycling bin", "Flatten them and keep them loose. Remove tape and labels."],
        ["Plain wrapping paper and cards", "Yellow recycling bin", "Remove sticky tape first."],
        ["Foil, glitter or plastic-coated paper", "Red bin", "Cannot be recycled with paper."],
        ["Bubble wrap and soft plastic", "Red bin", "Inner West lists soft plastics as not accepted in the yellow bin."],
        ["Polystyrene blocks and packaging", "Not the yellow bin", "Ask your council about a drop-off day or facility."],
        ["Real tree", "Green bin, cut small", "Take off decorations and lights first."],
        ["Fairy lights and electronic decorations", "E-waste drop-off", "Do not bin them."],
      ],
    },
    {
      type: "p",
      text: "If the boxes do not fit in your yellow bin, the simplest fix is to stage them over two collections. Keep the rest flat and dry in the garage.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: flatten boxes before you stack them",
      text: "A cardboard box holds mostly air. Cut the tape and flatten each one, and the whole stack takes up far less room in a bin or a truck. Tell us what is in the pile when you book, so the load size is easy to confirm from a photo.",
    },
    {
      type: "image",
      src: img("flattened-boxes-and-wrapping-paper-pile-garage.webp"),
      alt: "Flattened cardboard boxes leaning against a garage door beside two clear bags of used Christmas wrapping paper on a Sydney driveway",
      caption: "Flat boxes and bags of wrapping paper ready for pickup. For the yellow bin, keep paper and cardboard loose rather than bagged.",
    },
    { type: "h2", text: "What can't I put in the bin, and what can't NRR take?" },
    {
      type: "p",
      text: "Polystyrene is the one that catches people out. Packaging blocks and foam from new TVs and appliances do not go in the yellow bin, and polystyrene is on NRR's list of things we cannot take. Inner West Council lists polystyrene packaging blocks and peanuts as non-recyclable plastics in the yellow bin. Northern Beaches Council has run drop-off days for clean, white, rigid pieces, so ask your council whether it runs one.",
    },
    {
      type: "p",
      text: `The rest of that excluded list also applies after Christmas: ${SITE.name} cannot take e-waste, gas or chemicals. That covers old fairy lights and electronic toys. Our guide to [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take) has where to take each one.`,
    },
    { type: "h2", text: "How big is an after-Christmas pile, and what does a pickup cost?" },
    {
      type: "p",
      text: `A real tree, a few bags and a stack of boxes is usually a minimum pickup or a 1 m³ load. The minimum pickup covers a single item up to 1 m³ and is ${p("single")}. A few furniture items and bags up to 1 m³ is ${p("1")}. A small room of old furniture and boxes is closer to 2 m³ (${p("2")}). Every price includes the two-person crew, carrying from inside, loading, tip fees and sweep-up, and it is confirmed before we lift anything.`,
    },
    {
      type: "table",
      caption: "Rough guide to after-Christmas piles. Estimates only: send a photo for a fixed price",
      head: ["What you have", "Rough load", "Price"],
      rows: [
        ["Real tree only, too big for the green bin", "Green waste up to 1 m³", g("1")],
        ["Old artificial tree on its own", "Minimum pickup", p("single")],
        ["Tree, bags and a stack of boxes", "About 1 m³", p("1")],
        ["Old couch or bed replaced by a present, plus boxes", "About 2 m³, a quarter truck", p("2")],
      ],
    },
    {
      type: "p",
      text: "As a rough guide, a standard moving box about 45 cm each way is 0.09 m³, so around 11 unflattened boxes make 1 m³. Flattened, the same boxes take a fraction of that. Treat it as a guide only: bulky furniture and the shape of the pile change the load.",
    },
    { type: "review", name: "Misty Mason" },
    { type: "h2", text: "Should I wait for a council clean-up or book a pickup?" },
    {
      type: "p",
      text: "Book a pickup if the pile is more than your bins can take, or if you want it gone this week. Council collections are cheaper or free, but they are scheduled, they limit what and how much you can put out, and some need booking weeks ahead. Our guide to [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal) explains how to decide.",
    },
    {
      type: "p",
      text: "If your clear-out goes beyond the tree and boxes, our [Christmas clear-out guide](/blog/christmas-clean-up-rubbish-removal) covers the spare room, garage and backyard, and the [price estimator](/quote-estimator) shows what each load size costs. For mixed household rubbish, book [household rubbish removal](/household-rubbish-removal).",
    },
    {
      type: "cta",
      title: "Clear the after-Christmas pile in one visit",
      text: "Send a photo of the tree, boxes and anything you are replacing, and we will send a fixed price. Book before 1pm and we can often collect the same day.",
    },
  ],
  faqs: [
    {
      q: "Can I put my Christmas tree in the green bin?",
      a: "Often yes, if it is a real tree cut small enough that the lid closes flat. Size limits differ by council, so check yours. Take off decorations and lights first, and do not bag it in plastic.",
    },
    {
      q: "Can you take an artificial Christmas tree?",
      a: "Yes. A broken artificial tree goes with general rubbish in a pickup. If it has built-in lights, tell us when you book, because electronic waste is something we cannot take.",
    },
    {
      q: "Do you take polystyrene packaging?",
      a: "No. Polystyrene is on our list of items we cannot take. Check your council for a drop-off day or facility that accepts clean, rigid polystyrene.",
    },
    {
      q: "How much does it cost to remove a Christmas tree and boxes?",
      a: `A single item up to 1 m³ is ${p("single")}, and a few items and bags up to 1 m³ is ${p("1")}. A real tree on its own is clean green waste, from ${g("1")}. The price is fixed before the crew starts.`,
    },
    {
      q: "Can I recycle wrapping paper?",
      a: "Plain paper with the tape removed usually goes in the yellow bin. Paper with foil, glitter or a plastic coating goes in the red bin. Check your council's guide, as rules vary.",
    },
  ],
  services: ["household-rubbish-removal", "green-waste-removal"],
};
