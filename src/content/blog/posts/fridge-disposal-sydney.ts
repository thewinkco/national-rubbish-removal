import { formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "fridge-disposal-sydney";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));

export const post: BlogPost = {
  slug,
  title: "Fridge Disposal Sydney: Old Fridge & Washer Options",
  h1: "How to Dispose of an Old Fridge or Washing Machine in Sydney",
  description: `How to get rid of an old fridge, freezer or washing machine in Sydney: council clean-ups, retailer take-back, scrap metal and pickup from ${p("single")}.`,
  excerpt: "Your options for an old fridge, freezer, washing machine or dryer in Sydney, what the gas rules mean for fridges, and how to get it out of a tight kitchen or laundry.",
  category: "Disposal & Recycling",
  primaryKeyword: "fridge disposal sydney",
  keywords: [
    "how to dispose of a fridge sydney",
    "old fridge removal",
    "washing machine disposal sydney",
    "whitegoods disposal sydney",
    "freezer disposal",
    "council clean up fridge",
  ],
  published: "2026-12-04",
  updated: "2026-12-04",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "NRR crew member lifting an old white appliance into the rubbish removal truck in a Sydney apartment car park, next to an armchair being moved",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `In Sydney you can dispose of an old fridge or washing machine through a booked council clean-up, the retailer when your new one is delivered, a scrap metal recycler, or a rubbish removal pickup. Fridges and freezers hold refrigerant gas, so never cut or puncture the pipes. NRR collects from inside your home from ${p("single")}, with a fixed price agreed first.`,
  takeaways: [
    "Fridges, freezers and air conditioners contain refrigerant gas that only a licensed technician may recover. Releasing it is illegal in Australia.",
    "Most Sydney councils collect whitegoods in a booked clean-up, but usually ask you to remove or tape the doors and put the item on the kerb yourself.",
    "Washing machines and dryers have no gas and are mostly steel, so they go straight to metal recycling.",
    `A single appliance picked up from inside your home is a minimum pickup at ${p("single")}. A fridge, a washer and a few extras usually fit in 1 m³ at ${p("1")}.`,
    "Empty, defrost and dry a fridge, and drain a washing machine, the day before it goes.",
  ],
  body: [
    { type: "h2", text: "What are my options for getting rid of an old fridge in Sydney?" },
    {
      type: "p",
      text: "You have five realistic options: sell or give it away if it works, hand it to the retailer delivering your new one, book a council clean-up, take it to a recycler yourself, or book a rubbish removal pickup. The right one depends on whether it still works, how soon it has to go and whether you can get it to the kerb.",
    },
    {
      type: "table",
      caption: "Ways to dispose of a fridge, freezer or washing machine in Sydney",
      head: ["Option", "Good for", "What to watch"],
      rows: [
        ["Sell or give away", "Working appliances under about 10 years old", "Buyers rarely carry it down stairs for you"],
        ["Retailer take-back", "When you are buying a new one anyway", "Usually an extra fee, and only on delivery day"],
        ["Council clean-up", "No rush, item already at the kerb", "Booking can be weeks away, doors off or taped"],
        ["Drop at a recycler or tip", "You have a ute or trailer and a helper", "Fridges may attract a degassing fee"],
        ["Rubbish removal pickup", "Same week, from inside the home, with other rubbish", `Minimum pickup is ${p("single")}`],
      ],
    },
    {
      type: "p",
      text: "If the fridge is only one of several things to go, a single pickup that takes the lot is usually the best value. Our [household rubbish removal](/household-rubbish-removal) crew carries it out of the kitchen or laundry along with the old couch, the boxes and the garage clutter.",
    },
    { type: "h2", text: "Why can't I just put an old fridge in the bin or a skip?" },
    {
      type: "p",
      text: "A fridge will not fit a household bin, and many skip bin companies exclude fridges or charge extra for them because of the refrigerant gas. Fridges, freezers and air conditioners contain refrigerant in sealed pipes. Under Australian law only a technician licensed by the Australian Refrigeration Council (ARC) can recover that gas, and releasing it into the air is an offence. You can find a licensed business through the ARC at [arctick.org](https://www.arctick.org).",
    },
    {
      type: "p",
      text: "For you, that means two simple rules. Never cut, drill or bend the pipes at the back of a fridge or freezer, even to make it lighter or smaller. And use a disposal route that sends it to a facility that handles refrigerated appliances, such as a council collection, a retailer scheme or a licensed removalist.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Take the doors off or tape them shut",
      text: "An empty fridge or freezer left outside is a trap for children, who can climb in and get shut inside. Councils ask for doors to be removed or taped for this reason. Never leave one on the footpath, even for a few hours.",
    },
    { type: "h2", text: "Will my council collect an old fridge or washing machine?" },
    {
      type: "p",
      text: "Most Sydney councils will, as part of a booked household clean-up, but the rules differ from council to council. Many ask you to book whitegoods as their own category, put them out only the night before, and remove or tape the doors. Some go further: the [City of Parramatta](https://www.cityofparramatta.nsw.gov.au/clean-up) asks that fridges are degassed before they go out, and warns the next collection may be up to four weeks away.",
    },
    {
      type: "p",
      text: "That makes a council clean-up a good free option when you are not in a hurry and can get the appliance to the kerb yourself. It is harder when you live up stairs, in a unit block with no kerbside space, or when the new fridge arrives on Saturday and the old one has to be gone first. We compare the two in [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal). Always check your own council's website before you book, as categories and limits change.",
    },
    {
      type: "image",
      src: img("scrap-metal-whitegoods-sorted-for-recycling.webp"),
      alt: "NRR crew sorting old steel frames and scrap metal from a Sydney clear-out for recycling, the same route washing machines and dryers take",
      caption: "Washing machines and dryers are mostly steel, so they are recycled with scrap metal.",
    },
    { type: "h2", text: "How do I dispose of a washing machine or dryer?" },
    {
      type: "p",
      text: "Washing machines and dryers are easier than fridges, because they hold no refrigerant gas. They are mostly steel, so the main recycling route is a metal recycler. If you can lift and transport one, some scrap metal yards will take it, and our guide to [where your rubbish goes](/blog/where-does-rubbish-go-recycling-sydney) explains how metals are sorted.",
    },
    {
      type: "p",
      text: "Before it goes, turn off the taps, disconnect the hoses and drain the water from the filter or drain hose into a bucket. A front loader can hold a surprising amount of water, and a leaking machine on a timber floor or in a lift is not what you want. If the machine is part of a bigger load of metal, such as an old barbecue, shelving or a bike, see our [scrap metal removal](/scrap-metal-removal) service, or read what [scrap metal is worth in Sydney](/blog/what-is-scrap-metal-worth-sydney).",
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: measure the doorways first",
      text: "The hardest part of most fridge jobs is not the weight, it is the gap. Modern fridges are often wider than the kitchen doorway they came through when the kitchen was renovated around them. Measure the narrowest door, hallway and stair turn before the day. If it is tight, tell us when you book, and we will bring straps and a trolley and plan to take a door off its hinges if we need to.",
    },
    { type: "h2", text: "How much does fridge or washing machine removal cost in Sydney?" },
    {
      type: "p",
      text: `With NRR, one appliance collected from inside your home is a minimum pickup at ${p("single")}. That covers the two-person crew, carrying it out, loading, transport and disposal fees. Add more items to the same visit and the price is based on how much space the load takes in the truck.`,
    },
    {
      type: "table",
      caption: "National Rubbish Removal household prices, Sydney metro, including labour, loading and disposal fees",
      head: ["What you are clearing", "Load size", "Price"],
      rows: [
        ["One fridge, freezer, washer or dryer", "Minimum pickup", p("single")],
        ["Fridge and washing machine, plus a few bags", "1 m³", p("1")],
        ["Appliances, a couch and a mattress", "2 m³, a quarter truck", p("2")],
        ["Kitchen and laundry clear-out before a renovation", "3 m³", p("3")],
      ],
    },
    {
      type: "p",
      text: `Send a photo for a fixed price, or check your load in the [price estimator](/quote-estimator). The full breakdown of what changes a quote is in [how much rubbish removal costs in Sydney](/blog/rubbish-removal-cost-sydney).`,
    },
    { type: "review", name: "Mika N." },
    { type: "h2", text: "How do I get a fridge ready to be removed?" },
    {
      type: "p",
      text: "Empty it and switch it off the day before, so it has time to defrost and dry. We cannot take food or liquid waste, and a fridge full of melting ice leaks all the way to the truck.",
    },
    {
      type: "steps",
      items: [
        "**The day before: empty it.** Bin the food, take out loose shelves and drawers if they are cracked, and keep anything you want to reuse.",
        "**Switch it off and prop the doors open.** Put towels underneath and let the freezer defrost overnight. Mop up the water.",
        "**Disconnect any water line.** If it has a plumbed ice maker or water dispenser, turn off the tap and disconnect it, or ask your plumber.",
        "**Clear the path.** Move rugs, pot plants and furniture between the kitchen and the front door, and book the lift if you live in a unit.",
        "**Pickup day: point and walk away.** The crew carries it out upright, straps it in the truck and checks the floor where it stood.",
      ],
    },
    {
      type: "p",
      text: "If you are clearing a whole kitchen or laundry, put everything else in one spot too. One pile is quicker to quote and quicker to load. Moving out of a rental? Our [end of lease checklist](/blog/end-of-lease-checklist-sydney) covers what else needs to go before the inspection.",
    },
    {
      type: "image",
      src: img("licensed-recycling-facility-metal-and-timber-bays.webp"),
      alt: "Sorted metal and timber bays at a licensed Sydney recycling facility where old appliances and household rubbish are separated",
      caption: "Collected appliances go to licensed Sydney facilities, where metal is separated for recycling.",
    },
    { type: "h2", text: "Can I sell or donate an old fridge or washing machine?" },
    {
      type: "p",
      text: "Yes, if it works, is clean and is not too old. Working fridges and washing machines sell quickly on local marketplaces, especially in student and rental areas. Many charity shops do not accept whitegoods, so call before you load it in the car.",
    },
    {
      type: "p",
      text: "Be honest about faults and let the buyer collect it. If it has sat unsold for a couple of weeks, it is usually cheaper to book a pickup than to keep it in the garage. Small appliances like microwaves, TVs and computers count as e-waste, which we do not take. See [what rubbish removalists will not take](/blog/what-rubbish-removalists-wont-take) for where to send them.",
    },
    {
      type: "cta",
      title: "Old fridge or washer to go?",
      text: "Send a photo for a fixed price. We carry it out of the kitchen or laundry, and can often collect the same day when you book before 1pm.",
    },
  ],
  faqs: [
    {
      q: "Do you take fridges and freezers?",
      a: "Yes. We collect fridges, freezers, washing machines and dryers from inside your home and take them to licensed Sydney facilities, where the metal is recycled wherever possible.",
    },
    {
      q: "Does the fridge need to be degassed before you collect it?",
      a: "No, you do not need to arrange that for our pickup. Just do not cut or puncture the pipes yourself. Some councils ask for fridges to be degassed before a kerbside clean-up, so check yours if you use that route.",
    },
    {
      q: "Can you carry a fridge down stairs?",
      a: "Yes. A two-person crew carries it upright with straps and a trolley. Tell us about stairs, lifts or tight turns when you book so we can plan for them.",
    },
    {
      q: "Do I need to be home for the pickup?",
      a: "If the appliance is inside, someone needs to let us in. If it is already in a garage or carport the crew can reach, tell us when you book and we will work out access with you.",
    },
    {
      q: "Can you take my old TV and microwave too?",
      a: "No. TVs, computers and other electronic waste are not on our list. Check your council's website for its e-waste drop-off points and collection days.",
    },
  ],
  services: ["household-rubbish-removal", "scrap-metal-removal"],
};
