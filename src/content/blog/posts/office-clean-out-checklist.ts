import { formatQuote, PRICE_GUIDE, quoteFor, type VolumeId } from "@/content/site";
import type { BlogPost } from "../types";

const slug = "office-clean-out-checklist";
const img = (name: string) => `/images/blog/${slug}/${name}`;
// Every price comes from the price list in src/content/site.ts, so this post updates itself when prices change.
const C = "commercial-rubbish-removal" as const;
const p = (vol: VolumeId) => formatQuote(quoteFor(C, vol));
const defit = PRICE_GUIDE.flatMap((g) => g.items).find((i) => i.label === "Light office defit")?.price ?? "a per m² rate";

export const post: BlogPost = {
  slug,
  title: "Office Clean-Out Checklist: Moving or Ending a Lease",
  h1: "Office Clean-Out Checklist for a Move or Lease End",
  description: `A step-by-step office clean-out checklist for Sydney businesses: what to sell, recycle or shred, building rules, and what it costs, from ${p("2")}.`,
  excerpt: "Moving office or handing back a lease? A week-by-week checklist for clearing desks, workstations, files and e-waste, with building rules, make good and prices.",
  category: "Business & Building",
  primaryKeyword: "office clean out checklist",
  keywords: [
    "office clean out",
    "office clear out sydney",
    "office move checklist",
    "end of lease office clean up",
    "office make good",
    "office furniture disposal",
  ],
  published: "2026-12-11",
  updated: "2026-12-11",
  author: "nrr-crew",
  cover: {
    src: img(`${slug}-cover.webp`),
    alt: "NRR crew clearing desks, monitors and boxed files from a Sydney office during an office clean-out before a move",
    width: 1440,
    height: 810,
  },
  ogImage: img(`${slug}-og.jpg`),
  answer: `Start an office clean-out four to six weeks before you move or hand back the keys. List every item, decide what moves, what is sold or donated, and what goes to rubbish. Book the building's lift and loading dock, shred files and recycle e-waste, then clear the rest in one pickup. A 2 m³ office load costs ${p("2")} with NRR.`,
  takeaways: [
    "Start four to six weeks out. Lease end dates do not move, and lift and loading dock bookings fill up.",
    "Read your lease's make good clause first. It decides whether you also remove partitions, cabling and signage.",
    "Sort into four groups: moving with you, sell or donate, secure shredding and e-waste, and rubbish.",
    "Most buildings want removals before 9am, after 5pm or on weekends. Ask building management early.",
    `A small office of desks, chairs and boxes is usually 2 to 4 m³ (${p("2")} to ${p("4")}). Larger defits are priced per m² of floor.`,
  ],
  body: [
    { type: "h2", text: "When should I start an office clean-out?" },
    {
      type: "p",
      text: "Start four to six weeks before your move date or lease end. That gives you time to sell furniture, book the building's lift, organise secure shredding and still finish a few days early. Leave it to the final week and you end up paying for a rushed clear-out, or worse, paying the landlord to finish it after you have gone.",
    },
    {
      type: "table",
      caption: "A six-week office clean-out timeline",
      head: ["When", "What to do"],
      rows: [
        ["6 weeks out", "Read the lease's make good clause. Walk the office with a floor plan and list every desk, chair, cabinet and device."],
        ["5 weeks out", "Decide what moves to the new office. Ask staff to tag personal items and clear their own desks."],
        ["4 weeks out", "List furniture for sale or contact charities. Book secure document shredding and e-waste recycling."],
        ["3 weeks out", "Ask building management for the lift, loading dock and approved removal hours. Book your rubbish removal."],
        ["2 weeks out", "Archive or shred old files. Wipe and remove computers, phones and printers."],
        ["Final week", "Removalist moves what you keep. The crew clears everything else, dismantles workstations and sweeps up."],
        ["Handover", "Walk through with the agent or landlord. Take dated photos of every empty room."],
      ],
    },
    {
      type: "p",
      text: "If you are only clearing old furniture and keeping the office, two weeks is usually enough. Book the pickup for a quiet afternoon or a Saturday so it does not interrupt the team.",
    },
    { type: "h2", text: "What does make good mean when I leave an office?" },
    {
      type: "p",
      text: "Make good is the part of a commercial lease that says what condition the premises must be in when you hand them back. Some leases only ask for the office to be empty and clean. Others ask you to remove everything you installed, such as workstations, partitions, data cabling, signage and kitchenette joinery, and return it to the original shell.",
    },
    {
      type: "p",
      text: "Read the clause before you plan anything else, because it decides how big the job is. If the wording is unclear, ask the agent in writing what they expect at handover, and keep the reply.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Check the lease, not the checklist",
      text: "Every commercial lease is different, and make good obligations can be expensive if you get them wrong. If there is any doubt about what you must remove or restore, ask your property lawyer or the leasing agent before the handover date. This checklist covers the clearing; it is not legal advice.",
    },
    { type: "h2", text: "What should be on an office clean-out checklist?" },
    {
      type: "p",
      text: "Work through the office one zone at a time and sort every item into one of four groups: moving with you, sell or donate, secure disposal, and rubbish. Labelling each item with a coloured sticker saves arguments on the day, because the crew and the furniture removalist can see at a glance what goes where.",
    },
    {
      type: "list",
      items: [
        "**Workstations and desks.** Decide what moves to the new layout. Old workstations and cubicles usually need dismantling before they will fit in a lift. Book [office cubicle removal](/office-cubicle-removal) if partitions are bolted together.",
        "**Chairs and meeting rooms.** Broken or worn chairs, boardroom tables, whiteboards and old screens.",
        "**Filing and storage.** Empty every filing cabinet, compactus and storeroom. Check the back of shelves for files that still need shredding.",
        "**Kitchen and breakroom.** Old fridges, microwaves, crockery, chairs and the cupboard of mugs. Clean out the fridge before pickup day.",
        "**IT and electronics.** Computers, monitors, printers, phones, cables and old servers. These need data wiped and recycling (see below).",
        "**Reception and signage.** Reception desks, display units, artwork and wall signs, if your lease says signage must go.",
        "**Storage cage or basement.** The space everyone forgets. Building managers often find it full after the tenant has left.",
      ],
    },
    {
      type: "image",
      src: img("office-workstations-dismantled-for-removal.webp"),
      alt: "NRR crew dismantling office cubicle partitions with a drill in a Sydney office overlooking the Harbour Bridge",
      caption: "Workstations are taken apart on site so they fit in the lift and the truck.",
    },
    { type: "h2", text: "What do I do with confidential files and old computers?" },
    {
      type: "p",
      text: "Confidential paperwork and anything that stores data needs its own secure disposal, not a general rubbish pickup. Client files, payroll records and old hard drives can hold personal information, and your business is responsible for it until it is destroyed.",
    },
    {
      type: "steps",
      items: [
        "**Keep what you must.** Check how long your accountant needs financial records kept before you shred anything. Archive those, or scan them.",
        "**Shred the rest securely.** Use a document destruction service that gives you a certificate of destruction. Many supply locked bins a week before the move.",
        "**Wipe every device.** Have your IT provider wipe or remove the drives in computers, laptops, phones, printers and photocopiers, which often store copies of scanned documents.",
        "**Recycle the e-waste.** TVs, computers and monitors can be recycled free through the national television and computer recycling scheme, and many IT recyclers collect from businesses.",
      ],
    },
    {
      type: "p",
      text: "Once the files are shredded and the devices wiped, the empty filing cabinets, desks and shelving can go in the rubbish pickup. Our guide to [what rubbish removalists won't take](/blog/what-rubbish-removalists-wont-take) lists the other items that need their own disposal route.",
    },
    { type: "h2", text: "How do I plan around building rules and lifts?" },
    {
      type: "p",
      text: "Ask building management for their rules as early as you can, because they decide when and how the clear-out can happen. Most Sydney office buildings, especially in the CBD, North Sydney and Parramatta, only allow bulky removals outside business hours and through the goods lift.",
    },
    {
      type: "list",
      items: [
        "**Approved hours.** Usually before 9am, after 5pm or on weekends.",
        "**Lift booking.** The goods lift often has to be booked, and protected with padding, for a set time.",
        "**Loading dock.** Find out the clearance height and whether the truck needs a time slot.",
        "**Paperwork.** Some buildings ask for the removalist's public liability insurance certificate and a list of the crew before the day.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "From the crew: send us the building's rules with your photos",
      text: "The office jobs that run late are the ones where we find out on the day that the goods lift is booked by someone else, or the dock is too low for the truck. Send us the building's move rules and a few photos when you book. We will bring the right size truck, the insurance certificate and enough crew to fit inside the time slot, and dismantle the workstations upstairs so the lift runs are quick.",
    },
    {
      type: "image",
      src: img("cleared-office-floor-ready-for-lease-handover.webp"),
      alt: "NRR crew member checking an empty, swept commercial space in Sydney before the end of lease handover",
      caption: "Walk the empty space before handover and take dated photos of every room.",
    },
    { type: "h2", text: "How much does an office clean-out cost in Sydney?" },
    {
      type: "p",
      text: "For a clear-out of furniture and rubbish, the price depends on how much space it takes in the truck. Every price includes the crew, carrying from your floor, dismantling where needed, loading, transport and tip fees, and it is agreed before work starts.",
    },
    {
      type: "table",
      caption: "National Rubbish Removal commercial prices, Sydney metro, including labour, loading and disposal fees",
      head: ["Typical office clean-out", "Load size", "Price"],
      rows: [
        ["A few desks, chairs and boxes", "2 m³, a quarter truck", p("2")],
        ["A small office of 5 to 10 desks, chairs and cabinets", "4 m³, half a truck", p("4")],
        ["A full floor of furniture or a storeroom clear-out", "8 m³, a full truck", p("8")],
        ["Light office defit (workstations, partitions, carpet tiles)", "Priced by floor area", `${defit}`],
      ],
    },
    {
      type: "p",
      text: `Send photos or a floor plan for a fixed price, or check the [price estimator](/quote-estimator) for a quick guide. For the details of what changes a quote, see [how much rubbish removal costs in Sydney](/blog/rubbish-removal-cost-sydney).`,
    },
    { type: "review", name: "Eli Ng" },
    { type: "h2", text: "Should I hire a skip bin or a crew for an office clean-out?" },
    {
      type: "p",
      text: "For most offices a crew is the better choice. A skip needs somewhere to sit, which most commercial buildings do not have, and a street placement needs a council permit. Your staff would still have to carry desks and filing cabinets down in the lift. A crew does the carrying, dismantling and loading in one visit, out of hours if needed, and leaves the floor swept.",
    },
    {
      type: "p",
      text: "Book [office rubbish removal](/office-rubbish-removal) for furniture, files and general office waste, or [office cubicle removal](/office-cubicle-removal) when workstations need dismantling. If you are handing the whole space back, our [end of lease rubbish removal](/end-of-lease-rubbish-removal) covers the final clear-out, and the [skip bin vs rubbish removal](/blog/skip-bin-vs-rubbish-removal-sydney) guide compares the costs in more detail.",
    },
    {
      type: "cta",
      title: "Clear the office before handover",
      text: "Send photos or a floor plan for a fixed price. We work before or after business hours, dismantle workstations and sweep up when we finish.",
    },
  ],
  faqs: [
    {
      q: "Can you clear the office after hours or on a weekend?",
      a: "Yes. Most buildings ask for removals outside business hours, so we regularly work early mornings, evenings and Saturdays. Tell us the building's approved times when you book.",
    },
    {
      q: "Do you dismantle workstations and cubicles?",
      a: "Yes. The crew brings the tools to take apart desks, partitions and pedestals on site so they fit in the lift and the truck.",
    },
    {
      q: "Do you shred confidential documents?",
      a: "No. Confidential files should go to a certified document destruction service that gives you a certificate. Once they are shredded, we can take the empty filing cabinets and shelving.",
    },
    {
      q: "Can you take old computers and printers?",
      a: "Wipe or remove the drives first, then recycle the devices through an e-waste program or IT recycler. Ask us when you book, as e-waste is handled separately from general rubbish.",
    },
    {
      q: "Can good office furniture be reused instead of dumped?",
      a: "Yes. Clean, working desks and chairs are worth selling or offering to charities and community groups first. When we collect, items in good condition are set aside for reuse where possible and the rest is sorted for recycling.",
    },
    {
      q: "Do you provide a certificate of insurance for the building?",
      a: "Yes. Many building managers ask for the removalist's public liability certificate before the day. Ask when you book and we will send it.",
    },
  ],
  services: ["office-rubbish-removal", "office-cubicle-removal"],
};
