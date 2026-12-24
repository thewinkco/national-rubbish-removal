import { formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "christmas-clean-up-rubbish-removal";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));

export const post: BlogPost = {
  slug,
  title: "Christmas Clean Up: Clear Your Home Before the Holidays",
  h1: "Christmas Clear-Out: Make Room Before the Holidays",
  description: `A room-by-room Christmas clean up plan for Sydney homes: what to keep, sell or donate, what to throw out, and how to clear the lot in one pickup from ${p("single")}.`,
  excerpt: "A simple plan to clear the spare room, garage and backyard before guests arrive, with a timeline, a room-by-room checklist and what to do with everything you pull out.",
  category: "Home & Family",
  primaryKeyword: "christmas clean up rubbish removal",
  keywords: [
    "christmas clean up",
    "clean up before christmas",
    "declutter before christmas",
    "christmas clear out sydney",
    "make room for christmas guests",
    "pre christmas rubbish removal",
  ],
  published: "2026-12-07",
  updated: "2026-12-07",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "NRR crew loading an old armchair and boxes of household clutter into the rubbish removal truck in Sydney before Christmas",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `Start your Christmas clean up two to three weeks before guests arrive. Clear the rooms guests will use first, then the garage and backyard. Sort everything into keep, sell or donate, and rubbish, and put the rubbish in one pile. NRR collects the whole pile from inside your home, from ${p("single")}, with a fixed price agreed first.`,
  takeaways: [
    "Start two to three weeks out. Council clean-up dates and removalist bookings both fill up in December.",
    "Clear in order of who sees it: guest room and living areas first, then the garage, then the backyard.",
    "Use three piles only: keep, sell or donate, and rubbish. Decide each item once.",
    `A spare room of old furniture and boxes is usually about 2 m³ (${p("2")}). A packed single garage is around 5 m³ (${p("5")}).`,
    "Paint, chemicals, gas bottles and e-waste do not go in a normal rubbish pickup. Set them aside first.",
  ],
  body: [
    { type: "h2", text: "When should I start a Christmas clean up?" },
    {
      type: "p",
      text: "Give yourself two to three weeks before the first guests arrive. That is enough time to sort one area each weekend, list a few things for sale, and still have the rubbish gone with days to spare. Leave it to the week before Christmas and you are rushing, the house is full of half-sorted piles, and booking a pickup or a council collection gets harder.",
    },
    {
      type: "table",
      caption: "A three-week Christmas clean up timeline",
      head: ["When", "What to do"],
      rows: [
        ["3 weeks out", "Walk through the house and make a list of every area to clear. Book your rubbish pickup date."],
        ["2 weeks out", "Sort the guest room and living areas. List anything worth selling."],
        ["10 days out", "Clear the garage or shed. Drop donations at the charity shop."],
        ["1 week out", "Backyard, balcony and outdoor furniture. Everything for rubbish goes in one pile."],
        ["Pickup day", "The crew loads the pile and sweeps up. You put the decorations up."],
      ],
    },
    {
      type: "p",
      text: "If you only have one weekend, do the same steps in order and book the pickup for Monday. A crew can clear in an hour what takes a weekend of trips to the tip.",
    },
    { type: "h2", text: "Which rooms should I clear first before Christmas?" },
    {
      type: "p",
      text: "Start with the rooms your guests will see or sleep in, because that is where clutter matters most over the holidays. Then work outwards to the places that make hosting easier, like a garage you can park in and a backyard you can actually sit in.",
    },
    {
      type: "list",
      items: [
        "**Spare room or study.** Old desks, broken chairs, boxes from the last move and the exercise bike that became a clothes rack. This is usually where guests sleep, so do it first.",
        "**Living and dining.** The old couch you meant to replace, side tables, worn rugs and the pile of toys the kids have outgrown. Make room before new presents arrive.",
        "**Kitchen and pantry.** Expired food goes in your bin. Cracked containers, old small furniture and the second fridge that barely works can go in the pickup pile.",
        "**Garage or shed.** Clear enough floor to park, or to set up the extra table and esky for Christmas Day. Our [garage clean-out checklist](/blog/garage-clean-out-checklist) goes shelf by shelf.",
        "**Backyard and balcony.** Broken outdoor furniture, old pots, the dead trampoline and garden waste from the pre-Christmas trim.",
      ],
    },
    {
      type: "image",
      src: img("garage-clear-out-before-and-after-christmas.webp"),
      alt: "A packed Sydney garage full of boxes, bikes and old tools before a Christmas clean up, and the same garage cleared and swept afterwards",
      caption: "Clear the garage and you have room to park, store presents or set up the extra Christmas Day table.",
    },
    { type: "h2", text: "How do I decide what to throw out?" },
    {
      type: "p",
      text: "Use three piles and decide each item once: keep, sell or donate, and rubbish. Do not make a \"maybe\" pile. It becomes the same clutter again in a different corner of the house.",
    },
    {
      type: "steps",
      items: [
        "**Keep** anything you used this year or would buy again today.",
        "**Sell or donate** anything clean, working and worth a buyer's trip. Put a date on it: if it has not sold by the weekend before Christmas, it goes in the rubbish pile.",
        "**Rubbish** is everything broken, stained, missing parts or that no one would take for free. Put it all in one spot, ideally the garage, carport or front of the house.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: keep the pile in one place",
      text: "The jobs that take longest are the ones where rubbish is spread across five rooms and the backyard. If you can, move small items into one pile in the garage or carport and leave the big, heavy pieces like couches, beds and wardrobes where they are. Tell us which is which when you book. We will carry the heavy items out, and the loading is quicker, so the price is easier to pin down from a photo. If you are short on time, see [how same day rubbish removal works](/blog/how-does-same-day-rubbish-removal-work).",
    },
    { type: "h2", text: "Where can I donate things before Christmas?" },
    {
      type: "p",
      text: "December is a good time to donate, because charities are busy and need stock. Clean clothes, toys, books, kitchenware and small furniture in good condition are the easiest to place. Call your local charity shop before you load the car, as many stop taking furniture or have no space in the busy weeks, and most will not take mattresses, electrical items or anything stained or broken.",
    },
    {
      type: "p",
      text: "Anything they will not take is better in the pickup pile than in the boot of your car for another month. When we collect, items in good condition are set aside for reuse where possible and the rest is sorted for recycling. Up to 95% of what we collect is recycled or donated. Our guide to [where your rubbish goes](/blog/where-does-rubbish-go-recycling-sydney) explains how it is sorted. For more on what charities accept, see our guide to [donating furniture in Sydney](/blog/donate-furniture-sydney).",
    },
    { type: "h2", text: "What can't go in a Christmas clean up pickup?" },
    {
      type: "p",
      text: "Most household clutter is fine: furniture, mattresses, boxes, toys, outdoor furniture, garden waste, old appliances and general rubbish. A few things need their own disposal route because they are hazardous or regulated.",
    },
    {
      type: "list",
      items: [
        "Paint, solvents, pool chemicals and pesticides",
        "Gas bottles and fire extinguishers",
        "Car batteries and motor oil",
        "TVs, computers and other electronic waste",
        "Asbestos, or anything you think might contain it",
      ],
    },
    {
      type: "p",
      text: "Set these aside before the crew arrives. Most can go to a NSW Community Recycling Centre or your council's chemical clean-out for free. The full list, with where to take each one, is in [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take).",
    },
    {
      type: "image",
      src: img("crew-carrying-old-furniture-out-before-christmas.webp"),
      alt: "Two NRR crew members carrying an old couch out of a Sydney home during a pre-Christmas household clear-out",
      caption: "The crew carries the heavy pieces out, so you do not have to move them to the kerb.",
    },
    { type: "h2", text: "How much does a Christmas clean up cost in Sydney?" },
    {
      type: "p",
      text: "The price depends on how much space your rubbish takes in the truck, not on the number of items. Every price includes the two-person crew, carrying from inside the home, loading, transport and tip fees, and it is agreed before we lift anything.",
    },
    {
      type: "table",
      caption: "National Rubbish Removal household prices, Sydney metro, including labour, loading and disposal fees",
      head: ["Typical Christmas clean up", "Load size", "Price"],
      rows: [
        ["One old couch or mattress", "Minimum pickup", p("single")],
        ["A few pieces of furniture and some bags", "1 m³", p("1")],
        ["A spare room cleared for guests", "2 m³, a quarter truck", p("2")],
        ["Spare room, outdoor furniture and garden waste", "4 m³, half a truck", p("4")],
        ["A packed single garage", "5 m³", p("5")],
      ],
    },
    {
      type: "p",
      text: `Not sure how big your pile is? Use the [price estimator](/quote-estimator) or send a photo for a fixed price. For a full breakdown of what changes a quote, see [how much rubbish removal costs in Sydney](/blog/rubbish-removal-cost-sydney). If your council has a clean-up date coming, [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal) compares the two.`,
    },
    { type: "review", name: "Isabel Olaño" },
    { type: "h2", text: "Should I book a skip bin or a rubbish removal crew?" },
    {
      type: "p",
      text: "For a pre-Christmas clear-out, a crew usually suits better. A skip sits on your driveway for days, you do all the lifting, and an open skip can attract the neighbours' rubbish overnight. With a crew, the rubbish is gone in one visit and nothing sits on the driveway while you have guests. Book [household rubbish removal](/household-rubbish-removal) for mixed clutter, or a [garage clean-out](/garage-clean-out) if most of it is in the garage. Our [skip bin vs rubbish removal](/blog/skip-bin-vs-rubbish-removal-sydney) guide compares the costs.",
    },
    {
      type: "p",
      text: "After Christmas, the boxes, packaging and the real tree become the next pile (see our [after-Christmas guide to trees, boxes and packaging](/blog/christmas-tree-disposal-sydney)). If you clear the big items now, the post-Christmas tidy-up is a couple of recycling bins instead of another weekend.",
    },
    {
      type: "cta",
      title: "Clear it before the guests arrive",
      text: "Send a photo of your pile for a fixed price. We carry it out, load it and sweep up, and can often collect the same day when you book before 1pm.",
    },
  ],
  faqs: [
    {
      q: "Do you collect in the week before Christmas?",
      a: "Yes, we work through December. It is the busiest time of year, so book as early as you can and give us a photo of the pile so the price is fixed before the day.",
    },
    {
      q: "Do I need to put everything on the kerb?",
      a: "No. The crew collects from inside your home, garage, backyard or balcony. Just make sure the path is clear and tell us about stairs or lifts when you book.",
    },
    {
      q: "Can you take garden waste with household rubbish?",
      a: "Yes. Branches, clippings and old pot plants can go in the same load as furniture and boxes. Bag loose leaves and clippings if you can, so they load quickly.",
    },
    {
      q: "Can you take my old Christmas tree and decorations?",
      a: "Yes. A real tree goes with garden waste, and broken artificial trees and decorations go with general rubbish. Just take out any lights or electrical decorations first, as they count as e-waste.",
    },
    {
      q: "Do I need to be home for the pickup?",
      a: "Not always. If everything is in a garage, carport or backyard the crew can reach, tell us when you book and we will arrange access with you.",
    },
  ],
  services: ["household-rubbish-removal", "garage-clean-out"],
};
