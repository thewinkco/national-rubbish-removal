import { formatQuote, quoteFor, FULL_LOAD_M3, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "hoarder-house-clean-up-sydney";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every NRR price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const H = "residential-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(H, vol));

export const post: BlogPost = {
  slug,
  title: "Hoarder House Clean Up in Sydney: A Respectful Guide",
  h1: "Clearing a Hoarder's Home with Dignity: A Practical Guide for Sydney Families",
  description: "How to clear a hoarder's home in Sydney without shame or conflict: get consent, get support, sort safely and book a crew that works at the person's pace.",
  excerpt: "Hoarding is a mental health condition, not laziness. Here is how families can clear a cluttered home safely, kindly and with the person's agreement.",
  category: "Home & Family",
  primaryKeyword: "hoarder house clean up sydney",
  keywords: ["hoarder house clean up", "how to help a hoarder clean their house", "clearing a hoarder's house", "hoarding clean out sydney", "cluttered home clean up nsw", "hoarding help nsw"],
  published: "2026-12-31",
  updated: "2026-12-31",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "Two NRR crew in black and orange uniforms calmly carrying cardboard boxes out the front door of a Sydney brick house toward the NRR truck parked on the street",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `To clear a hoarder's home, start with the person's consent and a plan they agree to, because a forced clean-out usually fails and can cause real harm. Get support from a GP or psychologist, work room by room, then book a crew for what has been sorted. Removal is priced by truck space: ${p("single")} for a single item, up to ${p("8")} for a full ${FULL_LOAD_M3} m³ truck.`,
  takeaways: [
    "Hoarding disorder is a recognised mental illness. Clearing the home without the person's agreement rarely solves it, and the clutter tends to build up again.",
    "A GP is the best first step. They can refer the person to a psychologist, and cognitive behavioural therapy (CBT) is the recommended treatment.",
    "Work room by room, starting with exits, the kitchen, the bathroom and the bedroom, and let the person make the final call on what goes.",
    "NRR can't take food waste, chemicals, e-waste, medical waste or asbestos, so plan separately for those.",
    `Pricing is a fixed amount for the space in the truck: ${p("2")} for 2 m³, ${p("4")} for 4 m³ and ${p("8")} for a full truck. Larger homes can need more than one truck.`,
  ],
  body: [
    {
      type: "p",
      text: "If someone you love lives in a home so full they can barely move through it, you are probably worried, tired and unsure where to start. This guide covers the practical side: how to approach the person, who can help, how to sort safely and how a removal crew fits in. It is general information, not medical or legal advice.",
    },
    { type: "h2", text: "Is hoarding just being messy?" },
    {
      type: "p",
      text: "No. Hoarding disorder is a recognised mental illness, not laziness or poor housekeeping. [Healthdirect](https://www.healthdirect.gov.au/hoarding-disorder) explains that people with it find it very hard to discard possessions, even ones with little value, and feel real distress at the thought of letting them go. Many do not see it as a problem, and many feel ashamed.",
    },
    {
      type: "p",
      text: "The NSW Office of Local Government describes compulsive hoarding as an identified psychological disorder and disability, and says regulatory action can often only temporarily cover up the underlying issue. That is why a clean-out on its own, without support, often leads to the clutter coming back.",
    },
    { type: "h2", text: "How should I approach someone who hoards?" },
    {
      type: "p",
      text: "Start by listening, not criticising. Healthdirect's advice for family is to avoid harsh language about the home, be patient, encourage the person to get help and keep offering support. It also notes that clearing the clutter yourself usually doesn't fix the problem, because it tends to build up again quickly.",
    },
    {
      type: "list",
      items: [
        "**Talk about safety and goals, not mess.** \"I'd like you to be able to use your kitchen\" lands better than \"this place is a tip\".",
        "**Ask permission for everything.** Agree what you will tackle, and in what order, before you start.",
        "**Never throw things out in secret.** It breaks trust and can make the hoarding worse.",
        "**Go slowly.** One room, or one corner, per session is a real win.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Get support, not just a skip",
      text: "A GP is a good first stop. They can check physical health and refer to a psychologist with experience in hoarding disorder. Healthdirect lists CBT as the recommended treatment. For someone to talk to, Beyond Blue is on 1300 22 4636 and healthdirect's nurse line is on 1800 022 222. If you are worried about immediate danger, call 000.",
    },
    {
      type: "image",
      src: img("crew-sorting-boxes-in-cluttered-room.webp"),
      alt: "NRR crew member in a black and orange uniform kneeling in a Sydney lounge room, sorting items into two boxes marked with a house symbol and a heart symbol",
      caption: "Sorting into clear categories, with the person deciding, keeps control where it belongs.",
    },
    { type: "h2", text: "What are the safety risks in a heavily cluttered home?" },
    {
      type: "p",
      text: "The main risks are falls, blocked exits, fire and hygiene. Each one is a reason to clear key areas first, and each is also an easier conversation than \"get rid of your things\". What a council can do varies, so if the situation is serious, ask your own council's environmental health team what help is available.",
    },
    {
      type: "list",
      items: [
        "**Exits and hallways:** a clear path to the front door matters most if there is a fire or medical emergency.",
        "**Heaters, stoves and power boards:** keep items well away from anything that gets hot, and don't overload power boards.",
        "**Kitchen and bathroom:** being able to cook and wash safely is usually the goal the person cares about most.",
        "**Bedroom:** a clear, usable bed and floor reduces the risk of trips at night.",
        "**Stairs and floors:** anything on stairs is a serious fall risk.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Know what NRR can't take",
      text: "Our crew can't take food or liquid waste, chemicals, gas and oils, e-waste, medical waste, hazardous or contaminated materials, or asbestos. If the home has rotting food, sharps, mould or pest problems, those need to be handled separately, by council guidance or a specialist cleaner, before or after removal. See our full list of [what removalists won't take](/blog/what-rubbish-removalists-wont-take).",
    },
    { type: "h2", text: "How do you sort a hoarder's home without a fight?" },
    {
      type: "p",
      text: "Sort in small, agreed steps, and let the person decide on every item. Pick one area, use a few clearly named categories and keep each session short so nobody gets worn out.",
    },
    {
      type: "steps",
      items: [
        "**Agree the goal for the day,** for example \"clear a path to the bathroom\".",
        "**Set up categories:** keep, donate, recycle, rubbish. Boxes or bags with big labels work well.",
        "**Start with the easy things:** obvious rubbish, empty packaging and broken items, before anything sentimental.",
        "**Keep valuables and paperwork together:** check bags, drawers and pockets for documents, cash and photos before anything leaves.",
        "**Stop when the person says stop.** Finishing on a good note makes the next session easier.",
        "**Move out the rubbish and donations promptly** so they don't drift back into the room.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: take things out the same day",
      text: "Bags and boxes that are sorted but left in the house can easily get opened again and mixed back in. Plan for the removal to happen the same day you sort, or the next, and send donations straight to the charity or collection. Our [donation guide](/blog/donate-furniture-sydney) lists who to call first.",
    },
    { type: "h2", text: "How does a professional clear-out work for a hoarded home?" },
    {
      type: "p",
      text: "You show the crew what is staying and what is going, and they carry out, load and sweep up so the family doesn't have to lift anything. Our [household rubbish removal](/household-rubbish-removal) service works from photos or a walk-through, and if the home belonged to someone who has died, our [deceased estate clearance](/deceased-estate-clearance) service sets aside anything you flag as personal.",
    },
    {
      type: "p",
      text: "Because the crew works to what you point out, keep the person in the loop on the day if they want to be there. If they would rather not watch, agree in advance what is definitely staying and what the crew should check with you first.",
    },
    {
      type: "table",
      caption: `Household removal prices by truck space (a full truck is ${FULL_LOAD_M3} m³)`,
      head: ["Amount to remove", "Fixed price", "Rough idea"],
      rows: [
        ["Single item", p("single"), "One mattress, fridge or couch"],
        ["1 m³", p("1"), "A few furniture items and bags"],
        ["2 m³ (¼ truck)", p("2"), "A small room"],
        ["4 m³ (½ truck)", p("4"), "A studio-sized declutter"],
        ["8 m³ (full truck)", p("8"), "Whole-home clean-out, per truck"],
      ],
    },
    {
      type: "p",
      text: "These are rough guides based on our price list. A heavily cluttered house can need more than one full truck, so send photos for a firm figure, or use the [price estimator](/quote-estimator) to see each size. If you are comparing options, our [cost guide](/blog/rubbish-removal-cost-sydney) explains how truck space is measured.",
    },
    { type: "review", name: "Nathan Nicolas" },
    { type: "h2", text: "Who can help beyond a removal crew?" },
    {
      type: "p",
      text: "The person's GP is the best starting point, and psychologists with hoarding experience offer the treatment most likely to help long term. Your local council's environmental health team can advise if there is a public health or safety concern, and the NSW Office of Local Government points to Catholic Healthcare's hoarding and squalor support services.",
    },
    {
      type: "p",
      text: "If the person is older, My Aged Care may have services for clean-ups and care planning. We could not open their page when writing this, so check [My Aged Care](https://www.myagedcare.gov.au) or call them for what is currently available.",
    },
    {
      type: "image",
      src: img("cleared-room-after-clean-up.webp"),
      alt: "Bright, swept living room with timber floors, one armchair and a single cardboard box by the wall after a clean-up in Sydney",
      caption: "The aim is a safe, usable room, ideally one the person chose to keep.",
    },
    {
      type: "cta",
      title: "A calm, no-judgement clear-out",
      text: "Call or WhatsApp a few photos and tell us what needs to stay. We will give you a fixed price and work around your family's pace.",
    },
  ],
  faqs: [
    {
      q: "Can I clear a hoarder's house without their permission?",
      a: "It is rarely a good idea. Clearing someone's home against their wishes tends to damage trust and the clutter usually returns. If you are worried about safety, speak to their GP or your local council's environmental health team first.",
    },
    {
      q: "Will NRR take everything in a hoarded home?",
      a: "We take most household items, furniture and general rubbish. We can't take food or liquid waste, chemicals, e-waste, medical waste, hazardous or contaminated materials or asbestos, so those need separate arrangements.",
    },
    {
      q: "How much does it cost to clear a hoarder's house in Sydney?",
      a: `We price by the space the items take in the truck, from ${p("single")} for one item to ${p("8")} for a full ${FULL_LOAD_M3} m³ truck. A heavily cluttered home can need more than one truck, so send photos for a firm figure.`,
    },
    {
      q: "Do you donate or recycle what you collect?",
      a: "Yes. We take everything to licensed Sydney facilities, and up to 95% of what we collect is recycled or donated instead of going to landfill.",
    },
    {
      q: "Who should I call first if I am worried about someone?",
      a: "Start with their GP. Beyond Blue (1300 22 4636) and healthdirect's nurse line (1800 022 222) are also available to talk through your options. Call 000 if there is immediate danger.",
    },
  ],
  services: ["household-rubbish-removal", "deceased-estate-clearance", "unwanted-furniture-removal"],
};
