import { formatQuote, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "donate-furniture-sydney";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));

export const post: BlogPost = {
  slug,
  title: "Donate Furniture Sydney: Who Takes It and What They Refuse",
  h1: "Where to Donate Furniture in Sydney (and What Charities Won't Take)",
  description: `How to donate furniture in Sydney: what charities accept, why they refuse stained or broken pieces, how pickups work, and what to do with the rest from ${p("single")}.`,
  excerpt: "Charities want clean, sound furniture and many have limited pickups. Here is how to check, what they refuse, and what to do with the pieces that can't be donated.",
  category: "Home & Family",
  primaryKeyword: "donate furniture sydney",
  keywords: [
    "where to donate furniture sydney",
    "furniture donation pick up sydney",
    "charity furniture collection",
    "what furniture will charities not take",
    "give away old furniture sydney",
    "donate couch sydney",
  ],
  published: "2026-12-17",
  updated: "2026-12-17",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew in uniform carrying a grey three-seater sofa out of a brick Sydney home towards the NRR truck",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `To donate furniture in Sydney, call your nearest charity shop first. They usually take clean, undamaged pieces and refuse anything broken, ripped or stained, and home pickup is limited, so confirm it before you book. Vinnies, for example, says furniture pickup depends on local resources. For pieces nobody will take, NRR collects from ${p("single")}.`,
  takeaways: [
    "Call before you load the car or book a pickup. Not every charity shop takes furniture, and pickup is limited.",
    "Vinnies lists broken, ripped or stained furniture, and stained bedding including mattresses, as items it can't accept.",
    "Clean, sound, small and easy-to-carry pieces are the easiest to place. Photos of each piece, marks included, make it easy to describe over the phone.",
    "Furniture that is damaged, dirty, or has been refused doesn't have to sit in the garage. Book a pickup for the rest.",
    `If a charity says no, a pickup of one couch, mattress or fridge is the minimum pickup at ${p("single")}.`,
  ],
  body: [
    { type: "h2", text: "Where can I donate furniture in Sydney?" },
    {
      type: "p",
      text: "Start with the charity shops near you, such as Vinnies, the Salvos and Lifeline, and call the shop before you do anything else. Each shop decides what it has room to sell, so one may take your dining table while the next says it has no space for furniture at all.",
    },
    {
      type: "table",
      caption: "Ways to give furniture a second life in Sydney",
      head: ["Option", "Good for", "What to watch"],
      rows: [
        ["Charity shop drop-off", "Clean, sound pieces you can lift into a car, ute or van", "The shop may refuse furniture on the day, so call first."],
        ["Charity home pickup", "Larger sound pieces you can't move yourself", "Limited by local resources and booking times. Not every shop offers it."],
        ["Sell or give away online", "Good-condition pieces someone will collect", "Buyers often don't show, and rarely carry things down stairs for you."],
        ["Friends, family or a neighbours' group", "Anything useful that someone will collect", "Set a pickup day. Items left in the driveway for weeks can annoy neighbours."],
        ["Rubbish removal pickup", "Pieces that are broken, stained or refused, or when you are out of time", `Minimum pickup is ${p("single")}.`],
      ],
    },
    {
      type: "p",
      text: "Our guide to [council clean-up vs private rubbish removal](/blog/council-clean-up-vs-private-rubbish-removal) covers the council booking option for furniture that can't be donated.",
    },
    { type: "h2", text: "What furniture will charities not take?" },
    {
      type: "p",
      text: "Charities generally refuse furniture that is broken, ripped or stained, because they have to be able to sell it. Vinnies' own donation page lists \"broken, ripped or stained furniture\" and \"stained bedding including mattresses\" as items it can't accept, and says not all shops accept all items.",
    },
    {
      type: "list",
      items: [
        "**Broken, wobbly or missing parts:** a chair with a cracked leg or a drawer unit with no runners.",
        "**Ripped or stained upholstery:** pet stains, mould, smoke smell or torn fabric.",
        "**Mattresses:** stained bedding including mattresses is on the Vinnies list, and our [mattress disposal guide](/blog/how-to-dispose-of-a-mattress-sydney) covers the other options.",
        "**Anything the shop has no room for:** a shop that is full of couches may still say no to a good one. This is about space, not your furniture.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Rules differ from shop to shop",
      text: "Charities change what they accept to suit their stock and storage, and the rules are not the same at every store. This guide shows what Vinnies publishes on its donation page. Check with the shop you plan to use before you load the car.",
    },
    { type: "h2", text: "Will a charity collect furniture from my home?" },
    {
      type: "p",
      text: "Some will, but home collection is limited. Vinnies says some shops may be able to collect donations from your home, that the service is limited and depends on local resources, and that you should call your local shop on 13 18 12 to check.",
    },
    {
      type: "steps",
      items: [
        "**Phone the nearest shop** and say what you have: item type, rough size and condition.",
        "**Offer photos.** Some shops may ask for a photo of each piece, including any marks, so have them ready.",
        "**Ask about access.** Tell them about stairs, lifts, tight corners and where the truck can park.",
        "**Ask when.** If the earliest date doesn't suit, ask if a drop-off is possible instead.",
        "**Have a backup.** If your lease ends or the new couch arrives before the pickup, book a rubbish removal crew for the rest.",
      ],
    },
    {
      type: "image",
      src: img("furniture-sorted-for-donation-in-garage.webp"),
      alt: "Four clean dining chairs, a bookshelf and a side table on the left of a Sydney garage, with a broken chair and a cracked round tabletop kept apart on the right and the NRR truck outside",
      caption: "Keep sound, clean pieces apart from the broken ones so you can photograph and offer them quickly.",
    },
    { type: "h2", text: "How do I get furniture ready to donate?" },
    {
      type: "p",
      text: "Clean it, check it, photograph it and take it apart only if it goes back together easily. A piece that looks cared for is far more likely to be accepted than one that needs a clean first.",
    },
    {
      type: "list",
      items: [
        "**Empty every drawer and cupboard,** including the back of wardrobes and under beds.",
        "**Wipe it down.** Dust, wipe surfaces and vacuum upholstery.",
        "**Check it works.** Doors close, drawers slide and legs are steady.",
        "**Keep screws and fittings together** in a labelled bag taped to the piece.",
        "**Take clear photos** from the front, the back and any damaged corner.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: set a cut-off date",
      text: "Give donation a deadline. If a piece hasn't been accepted by a set date, for example a week before you move or before a new couch is delivered, move it to the rubbish pile. A date stops good intentions turning into furniture blocking the hallway. Also keep stairs and doorways clear so anything that is collected can come out safely.",
    },
    { type: "h2", text: "What can I do with furniture a charity won't take?" },
    {
      type: "p",
      text: "Book a rubbish removal pickup for anything that is damaged, dirty or refused. The crew carries the furniture out, so you don't need to drag it to the kerb or load it yourself. Our [unwanted furniture removal](/unwanted-furniture-removal) service takes couches, wardrobes, beds, tables, chairs, bookshelves and TV units.",
    },
    {
      type: "table",
      caption: "National Rubbish Removal household prices, Sydney metro",
      head: ["Load", "What it suits", "Price"],
      rows: [
        ["Minimum pickup", "One mattress, fridge or couch", p("single")],
        ["1 m³", "A few furniture items and bags", p("1")],
        ["2 m³", "A small room or a trailer load", p("2")],
        ["4 m³", "Half a truck, such as a studio declutter", p("4")],
      ],
    },
    {
      type: "p",
      text: "Prices include labour, loading, transport and disposal fees, and the price is confirmed before we lift anything. Use the [price estimator](/quote-estimator) for a quick guide, or see [how much rubbish removal costs in Sydney](/blog/rubbish-removal-cost-sydney) for what changes a quote. When we collect, items in good condition are set aside for reuse where possible and the rest is sorted for recycling.",
    },
    { type: "review", name: "Belinda Jovcevski" },
    { type: "h2", text: "Should I donate, sell or book a pickup?" },
    {
      type: "p",
      text: "Donate or sell when the piece is clean, sound and you have a few weeks. Book a pickup when you are on a deadline, such as an end of lease or a move, or when the furniture is too damaged to give away.",
    },
    {
      type: "p",
      text: "For tenants, [end of lease rubbish removal](/end-of-lease-rubbish-removal) can clear whatever is left on the final week, and our [end of lease checklist](/blog/end-of-lease-checklist-sydney) has a timeline for selling and donating first. If you are clearing a whole home, see our [deceased estate guide](/blog/deceased-estate-clearance-guide). For general clear-outs, book [household rubbish removal](/household-rubbish-removal).",
    },
    {
      type: "image",
      src: img("crew-carrying-wardrobe-down-stairs.webp"),
      alt: "Two NRR crew in uniform carrying a timber wardrobe down the front steps of a weatherboard house towards the NRR truck",
      caption: "Large pieces are carried out by the crew, so you don't need to lift anything.",
    },
    {
      type: "cta",
      title: "Furniture the charity said no to?",
      text: "Send a photo of what is left for a fixed price. The crew carries it out, loads it and sweeps up.",
    },
  ],
  faqs: [
    {
      q: "Do charities pick up furniture from your home?",
      a: "Some do, but it is limited. Vinnies says some shops may collect donations from your home and that it depends on local resources, so call your local shop to check.",
    },
    {
      q: "Can I donate a used mattress?",
      a: "Usually not. Vinnies lists stained bedding including mattresses as not accepted, and most charities are cautious about used mattresses. See our mattress guide for other options.",
    },
    {
      q: "Can I donate broken or stained furniture?",
      a: "No. Vinnies' donation page says it can't accept broken, ripped or stained furniture. Book a rubbish removal pickup for pieces like that.",
    },
    {
      q: "What if the charity won't collect my furniture in time?",
      a: "Ask whether you can drop it off instead, or book a rubbish removal crew for the rest. We collect from inside the home and can confirm a price from a photo.",
    },
    {
      q: "Will you take furniture a charity refused?",
      a: "Yes. We take couches, wardrobes, beds, tables, chairs and bookshelves. We can't take asbestos, chemicals, or other items on our excluded list.",
    },
  ],
  services: ["unwanted-furniture-removal", "household-rubbish-removal"],
};
