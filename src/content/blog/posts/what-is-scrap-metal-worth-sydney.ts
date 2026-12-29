import { formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "what-is-scrap-metal-worth-sydney";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));

export const post: BlogPost = {
  slug,
  title: "What Is Scrap Metal Worth in Sydney? Who Takes It",
  h1: "Scrap Metal in Sydney: What It's Worth and Who Takes It",
  description: `What is scrap metal worth in Sydney? Which metals pay, how to sort them, who buys them and when paying for pickup from ${p("single")} is the easier option.`,
  excerpt: "Copper, brass and aluminium can pay. Steel barely does. Here is how to tell what you have, where to take it and when it is not worth the trip.",
  category: "Disposal & Recycling",
  primaryKeyword: "what is scrap metal worth sydney",
  keywords: [
    "how much is scrap metal worth",
    "scrap metal prices sydney",
    "where to sell scrap metal sydney",
    "scrap metal yard sydney",
    "is scrap metal worth anything",
    "magnet test scrap metal",
  ],
  published: "2026-12-29",
  updated: "2026-12-29",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew in black and orange uniforms sliding old steel shelving up the ramp of the NRR truck, with a rusty barbecue and bundled pipes waiting on a Sydney driveway",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `Scrap metal in Sydney is worth most when it is copper, brass or aluminium, and sorted clean. Steel, which makes up most household metal, pays very little. Yards set their own prices by grade and weight, so ring first. If it is a mixed or heavy load, a fixed-price pickup from ${p("single")} can beat the trip.`,
  takeaways: [
    "Copper pays the most, then brass, then aluminium. Steel is the lowest-value scrap.",
    "A magnet is the quick test: if it sticks, it is steel. If it does not, it may be worth more.",
    "Clean, sorted metal is paid at a better grade than a mixed pile. Remove plastic, rubber and other materials where you safely can.",
    "Prices change often and differ between yards, so call before you drive and ask for today's price per kilo.",
    `If the load is bulky, heavy or mixed, a fixed price pickup is ${p("single")} for one item and ${p("1")} for a few items and bags.`,
  ],
  body: [
    { type: "h2", text: "What is scrap metal worth in Sydney?" },
    {
      type: "p",
      text: "It depends on the type of metal, how clean it is and what the yard is paying that week. Copper, brass and aluminium are worth selling. Steel, which is what most old shelving, BBQs, frames and fences are made of, is worth very little per kilo, so a small pile of it will not pay for your fuel.",
    },
    {
      type: "p",
      text: "We have left dollar figures out on purpose. Scrap prices move with the world market and each Sydney yard sets its own, so any number printed here could be wrong by the time you read it. The order is more reliable than the price: in the grades yards buy, copper pays most, then brass, then aluminium, lead and stainless steel, with steel lowest. One published price guide, [MeltValue's Australian scrap metal prices](https://meltvalue.com/au/scrap-metal-prices), lists the same order and says its figures are estimates, not offers.",
    },
    {
      type: "table",
      caption: "Common household and site metals, roughly from most to least valuable per kilo",
      head: ["Metal", "Where you find it", "Sticks to a magnet?", "Value as scrap"],
      rows: [
        ["Copper", "Electrical wire, pipes, hot water cylinders", "No", "Highest"],
        ["Brass", "Taps, fittings, old keys", "No", "High"],
        ["Aluminium", "Window frames, gutters, ladders, outdoor furniture", "No", "Medium"],
        ["Stainless steel", "Sinks, benchtops, cookware", "Usually not", "Medium"],
        ["Steel and iron", "Shelving, BBQs, bed frames, fencing, roofing iron, whitegoods", "Yes", "Lowest"],
      ],
    },
    {
      type: "image",
      src: img("sorting-scrap-metal-by-type-sydney.webp"),
      alt: "Two NRR crew sorting copper pipes, aluminium frames and steel offcuts into separate piles on a front lawn beside the NRR truck",
      caption: "Sorting metal by type before it goes to a recycler.",
    },
    { type: "h2", text: "How do I tell what metal I have?" },
    {
      type: "p",
      text: "Use a magnet. If it sticks, it is steel or iron, the lowest-value group. If it does not stick, it could be copper, brass, aluminium or stainless, which usually pay more. This is the same quick test price guides suggest for sorting scrap.",
    },
    {
      type: "steps",
      items: [
        "Hold a fridge magnet against the metal. Sticks means steel or iron.",
        "If it does not stick, look at the colour. Reddish-orange is copper, yellow-gold is brass, and light grey and lightweight is usually aluminium.",
        "Keep each type in its own bucket or pile.",
        "Take a photo of the pile. A yard can give a better price estimate over the phone from a clear photo.",
      ],
    },
    { type: "h2", text: "Does it matter how clean and sorted my scrap is?" },
    {
      type: "p",
      text: "Yes. Yards pay more for clean, single-type metal, and a mixed pile is generally paid at the lowest grade in it. Brass with steel or plastic still attached is paid less than clean brass, and wire with the insulation on is graded differently from bare wire.",
    },
    {
      type: "list",
      items: [
        "Keep different metals apart. Do not tip copper in with steel.",
        "Take off plastic, rubber, glass and timber where you can do it safely.",
        "Do not strip anything live. Have a licensed electrician disconnect appliances and wiring.",
        "Leave appliances that contain gas, such as fridges and air conditioners, intact. See our guide to [disposing of an old fridge or washing machine](/blog/fridge-disposal-sydney).",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: sort first, then ring",
      text: "Do the magnet test, split the pile and photograph it before you call a yard. Your photo lets them tell you what they would pay for each type, and it stops you driving a heavy load of steel across Sydney for very little.",
    },
    { type: "h2", text: "Who takes scrap metal in Sydney?" },
    {
      type: "p",
      text: "Licensed scrap metal yards and recyclers buy it, and several areas of Sydney have them. Search for scrap metal recyclers near you and ring two or three. Ask what they pay per kilo for each type, whether they have a minimum load, and what you need to bring.",
    },
    {
      type: "p",
      text: "Scrap metal dealers in NSW are regulated under the Scrap Metal Industry Act 2016, so expect to be asked for photo identification when you sell. We could not open the NSW Police page today to confirm the details, so check what the yard requires and how it pays before you go. Be wary of anyone who will take metal with no questions asked. A properly run yard keeps records.",
    },
    {
      type: "table",
      caption: "Your options for getting rid of scrap metal in Sydney",
      head: ["Option", "Best for", "Watch out for"],
      rows: [
        ["Sell to a scrap yard", "Copper, brass and aluminium you can carry and sort yourself", "Heavy steel pays little, and you need a vehicle and your ID"],
        ["Council clean-up", "A few household metal items", "Booking limits and kerbside rules vary by council, so check yours"],
        ["Retailer take-back", "A whitegood when a new one is delivered", "Only when you buy a replacement, and the retailer decides"],
        ["Rubbish removal pickup", "Heavy, bulky or mixed loads", "You pay for the pickup, but the crew does the lifting"],
      ],
    },
    {
      type: "image",
      src: img("metal-fencing-and-pipes-loaded-for-recycling.webp"),
      alt: "NRR crew member carrying a roll of rusty wire fencing and a bundle of pipes along a side path to the NRR truck in a Sydney street",
      caption: "Rolled-up fencing and pipes are awkward to carry, which is where pickup helps.",
    },
    { type: "h2", text: "When is it easier to pay for pickup than sell the scrap?" },
    {
      type: "p",
      text: `When the load is mostly steel, too heavy to lift or mixed with other rubbish, pickup is usually the better deal. Your time, fuel and a day of lifting often cost more than steel is worth. NRR's [scrap metal removal](/scrap-metal-removal) service takes steel, roofing iron, fencing, pipes, frames and metal furniture. A single item is ${p("single")}, a few items and bags are ${p("1")} and a small room's worth is ${p("2")}.`,
    },
    {
      type: "p",
      text: "We are a pickup service, not a scrap buyer, so we do not quote a price for your metal. What we do is load it, take it to licensed facilities and have it recycled instead of landfilled. If your load is part of a bigger clean-out, our [household rubbish removal](/household-rubbish-removal) covers the rest in the same trip. You can see what happens to it afterwards in [where your rubbish goes](/blog/where-does-rubbish-go-recycling-sydney).",
    },
    { type: "review", name: "Mika N." },
    { type: "h2", text: "What metal items can't go in a rubbish removal truck?" },
    {
      type: "p",
      text: "Gas bottles, car batteries and anything with hazardous contents need special handling. Our guide to [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take) lists what to keep out of the load. If you are not sure about an item, ask when you get your quote.",
    },
    {
      type: "cta",
      title: "Heavy metal, light work for you",
      text: "Send a photo or use the estimator for a fixed price. We load it, you keep your weekend.",
    },
  ],
  faqs: [
    {
      q: "Is scrap metal worth anything?",
      a: "Copper, brass and aluminium are. Steel is worth very little per kilo, so small amounts rarely cover the cost of getting them to a yard.",
    },
    {
      q: "How do I know if my metal is steel or something more valuable?",
      a: "Hold a magnet to it. If it sticks, it is steel or iron. If it does not, it may be copper, brass, aluminium or stainless steel, which usually pay more.",
    },
    {
      q: "Do scrap yards in Sydney give a fixed price?",
      a: "No. Each yard sets its own price by metal type and grade, and prices change, so ring ahead and ask for the current rate per kilo.",
    },
    {
      q: "Will National Rubbish Removal pay me for my scrap metal?",
      a: "No. We are a pickup service, not a scrap buyer. We collect metal for a fixed price and take it to licensed facilities for recycling.",
    },
    {
      q: "Can I put scrap metal in my household bin or council clean-up?",
      a: "Small items may be accepted at a council clean-up, but rules differ by council, so check yours first. Large or heavy pieces often are not.",
    },
  ],
  services: ["scrap-metal-removal", "household-rubbish-removal"],
};
