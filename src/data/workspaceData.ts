/**
 * SAMPLE & EDITABLE WORKSPACE DATA
 * Replace placeholder capacities, pricing notes, contact details, and testimonials
 * with verified ERA Workspace CMS / backend values before production launch.
 */

import {
  AMENITY_IMAGES,
  BLOG_IMAGES,
  EVENT_SPACE_IMAGES,
  MEETING_ROOM_IMAGES,
  WHO_WE_SERVE_IMAGES,
  WORKSPACE_IMAGES,
} from "@/data/imageAssets";

export type WorkspaceCategory =
  | "Private Offices"
  | "Managed Offices"
  | "Dedicated Desks"
  | "Flexible Coworking"
  | "Enterprise Suites"
  | "Virtual Office";

export interface WorkspaceItem {
  slug: string;
  title: string;
  category: WorkspaceCategory;
  tagline: string;
  description: string;
  capacityLabel: string;
  pricingNote: string;
  availabilityNote: string;
  image: string;
  features: string[];
  idealFor: string[];
}

export interface MeetingRoomItem {
  slug: string;
  title: string;
  type: "Boardroom" | "Conference Room" | "Discussion Pod";
  description: string;
  capacityLabel: string;
  pricingNote: string;
  availabilityNote: string;
  image: string;
  facilities: string[];
  durations: string[];
}

export interface EventSpaceItem {
  slug: string;
  title: string;
  type: "Event Hall" | "Seminar Space" | "Training Room";
  description: string;
  capacityLabel: string;
  image: string;
  setupOptions: string[];
  features: string[];
}

export interface AmenityItem {
  id: string;
  title: string;
  category: "Connectivity" | "Workspace" | "Hospitality" | "Operations";
  description: string;
  iconName:
    | "Wifi"
    | "Armchair"
    | "ShieldCheck"
    | "Coffee"
    | "Zap"
    | "Printer"
    | "Sparkles"
    | "Users"
    | "Clock"
    | "Leaf";
  image?: string;
}

export interface AudienceSegment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedSpaces: string[];
  highlights: string[];
  image: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: "Workspace Design" | "Productivity" | "Salem Ecosystem" | "Community";
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  content: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  roleLabel: string;
  isSample: true;
}

export interface FaqItem {
  id: string;
  category: "Memberships" | "Tours & Booking" | "Meeting Rooms" | "Facilities";
  question: string;
  answer: string;
}

export const SITE_CONTACT = {
  brandName: "ERA Workspace",
  city: "Salem, Tamil Nadu",
  addressLine: "Salem, Tamil Nadu (Update with verified street address)",
  email: "hello@eraworkspace.in",
  phoneDisplay: "+91 00000 00000 (Sample — update with verified number)",
  whatsappHref:
    "https://wa.me/?text=Hello%20ERA%20Workspace%2C%20I%20would%20like%20to%20enquire%20about%20a%20workspace%20or%20tour.",
  hours: "Monday – Saturday · Business Hours (Confirm on enquiry)",
  isSampleContact: true,
} as const;

export const WORKSPACE_CATEGORIES: WorkspaceCategory[] = [
  "Private Offices",
  "Managed Offices",
  "Dedicated Desks",
  "Flexible Coworking",
  "Enterprise Suites",
  "Virtual Office",
];

export const WORKSPACES: WorkspaceItem[] = [
  {
    slug: "private-executive-office",
    title: "Private Executive Office",
    category: "Private Offices",
    tagline: "Enclosed acoustic suites built for focused leadership and growing teams.",
    description:
      "Glass-fronted private offices combining acoustic privacy with natural daylight, ergonomic furniture, and direct access to shared lounges and meeting suites.",
    capacityLabel: "Configurable team sizes (Confirm on tour)",
    pricingNote: "Custom monthly quote upon enquiry",
    availabilityNote: "Enquiry required for current suite availability",
    image: WORKSPACE_IMAGES.privateExecutiveOffice.url,
    features: [
      "Lockable glass-partitioned suite",
      "Ergonomic workstations & chairs",
      "Dedicated high-speed Wi-Fi & power",
      "Access to pantry, lounge & reception",
    ],
    idealFor: ["Founders & leadership teams", "Client-facing practices", "Growing startups"],
  },
  {
    slug: "managed-team-office",
    title: "Managed Office Suite",
    category: "Managed Offices",
    tagline: "Turnkey, customized floorplates operated end-to-end for your organization.",
    description:
      "Tailored workspace layouts designed around your team's workflow, branding, and security requirements—without long-term real estate overhead.",
    capacityLabel: "Custom layout by headcount (Sample)",
    pricingNote: "Tailored proposal upon enquiry",
    availabilityNote: "Enquiry required",
    image: WORKSPACE_IMAGES.managedTeamOffice.url,
    features: [
      "Custom desk & cabin configuration",
      "Dedicated reception & facility support",
      "Unified utilities, housekeeping & IT",
      "Scalable terms as your team grows",
    ],
    idealFor: ["SMEs", "Regional branch offices", "Scaling product teams"],
  },
  {
    slug: "dedicated-desk-studio",
    title: "Dedicated Desk",
    category: "Dedicated Desks",
    tagline: "Your own permanent desk in a calm, architecturally curated coworking floor.",
    description:
      "Leave your monitor and daily essentials at a reserved workstation with lockable storage, ergonomic seating, and full community amenities.",
    capacityLabel: "Individual reserved workstation",
    pricingNote: "Monthly membership — enquire for rates",
    availabilityNote: "Enquiry required",
    image: WORKSPACE_IMAGES.dedicatedDeskStudio.url,
    features: [
      "Reserved personal desk & ergonomic chair",
      "Lockable under-desk storage pedestal",
      "Enterprise-grade Wi-Fi & power backup",
      "Priority access to meeting room bookings",
    ],
    idealFor: ["Remote engineers", "Consultants", "Independent designers"],
  },
  {
    slug: "flexible-coworking-pass",
    title: "Flexible Coworking",
    category: "Flexible Coworking",
    tagline: "Drop-in seating across open lounges and collaborative work zones.",
    description:
      "Designed for professionals who value flexibility—plug in from thoughtfully lit open desks, quiet corners, or collaborative tables whenever you need a productive base.",
    capacityLabel: "Open-seating access (Individual)",
    pricingNote: "Day & monthly passes — enquire for options",
    availabilityNote: "Enquiry required",
    image: WORKSPACE_IMAGES.flexibleCoworkingPass.url,
    features: [
      "Open architectural lounge & hot desks",
      "High-speed internet & power outlets",
      "Complimentary pantry beverages",
      "Community networking & events access",
    ],
    idealFor: ["Freelancers", "Visiting founders", "Hybrid professionals"],
  },
  {
    slug: "enterprise-hub-suite",
    title: "Enterprise Workspace",
    category: "Enterprise Suites",
    tagline: "Private enterprise wings with dedicated meeting zones and IT readiness.",
    description:
      "Purpose-built enterprise environments in Salem offering operational reliability, acoustic separation, and executive-grade hospitality for established teams.",
    capacityLabel: "Multi-team custom floorplan (Sample)",
    pricingNote: "Enterprise proposal upon consultation",
    availabilityNote: "Enquiry required",
    image: WORKSPACE_IMAGES.enterpriseHubSuite.url,
    features: [
      "Private access-controlled work wing",
      "Dedicated conference & huddle zones",
      "Managed reception & visitor handling",
      "Custom SLA & facility management",
    ],
    idealFor: ["Enterprise satellite hubs", "IT & consulting firms", "Regional headquarters"],
  },
  {
    slug: "virtual-office-presence",
    title: "Virtual Office",
    category: "Virtual Office",
    tagline: "A credible business presence with mail handling and on-demand meeting access.",
    description:
      "Establish a professional Salem business presence with reception support, mail & courier management, and access to physical meeting rooms when hosting clients.",
    capacityLabel: "Business address & mail service",
    pricingNote: "Annual / quarterly plans — enquire for details",
    availabilityNote: "Enquiry required",
    image: WORKSPACE_IMAGES.virtualOfficePresence.url,
    features: [
      "Professional business address support",
      "Mail & parcel reception handling",
      "On-demand meeting room booking access",
      "Front-desk guest greeting when on-site",
    ],
    idealFor: ["Remote-first companies", "New ventures", "Out-of-city businesses"],
  },
  {
    slug: "hybrid-team-pod",
    title: "Hybrid Team Studio",
    category: "Flexible Coworking",
    tagline: "Dedicated project pods for hybrid sprints, workshops, and team days.",
    description:
      "A collaborative studio zone tailored for distributed teams gathering in person for sprint planning, product reviews, and cross-functional workdays.",
    capacityLabel: "Team pod seating (Confirm on enquiry)",
    pricingNote: "Daily & weekly team passes — enquire",
    availabilityNote: "Enquiry required",
    image: WORKSPACE_IMAGES.hybridTeamPod.url,
    features: [
      "Collaborative team table & ergonomic chairs",
      "High-speed Wi-Fi & presentation display",
      "Whiteboard & breakout lounge access",
      "Complimentary coffee & reception support",
    ],
    idealFor: ["Hybrid product teams", "Project sprint groups", "Visiting consultants"],
  },
];

export const MEETING_ROOMS: MeetingRoomItem[] = [
  {
    slug: "era-glass-boardroom",
    title: "The Glass Boardroom",
    type: "Boardroom",
    description:
      "An acoustically framed glass conference suite suited for executive reviews, investor pitches, and client presentations.",
    capacityLabel: "Boardroom seating (Confirm capacity on enquiry)",
    pricingNote: "Hourly & half-day rates upon enquiry",
    availabilityNote: "Enquiry required to confirm slot",
    image: MEETING_ROOM_IMAGES.glassBoardroom.url,
    facilities: [
      "Large presentation display",
      "High-speed Wi-Fi & power hub",
      "Acoustic glass enclosure",
      "Beverage & hospitality service",
    ],
    durations: ["1 Hour", "2 Hours", "Half Day", "Full Day"],
  },
  {
    slug: "strategy-conference-suite",
    title: "Strategy Conference Room",
    type: "Conference Room",
    description:
      "Balanced lighting, clean marble-and-timber finishes, and seamless AV connectivity for team sprints and workshops.",
    capacityLabel: "Mid-sized conference layout (Sample)",
    pricingNote: "Hourly & daily rates upon enquiry",
    availabilityNote: "Enquiry required to confirm slot",
    image: MEETING_ROOM_IMAGES.strategyConferenceSuite.url,
    facilities: [
      "4K display & HDMI/wireless casting",
      "Whiteboard & ideation wall",
      "Ergonomic conference seating",
      "Reception guest check-in",
    ],
    durations: ["1 Hour", "2 Hours", "Half Day", "Full Day"],
  },
  {
    slug: "executive-discussion-pod",
    title: "Executive Discussion Pod",
    type: "Discussion Pod",
    description:
      "Quiet, focused room tailored for interviews, one-on-one consultations, and confidential calls.",
    capacityLabel: "Small group / 1-on-1 setup (Sample)",
    pricingNote: "Hourly booking upon enquiry",
    availabilityNote: "Enquiry required to confirm slot",
    image: MEETING_ROOM_IMAGES.executiveDiscussionPod.url,
    facilities: [
      "Sound-dampened interior",
      "Dedicated Wi-Fi & charging ports",
      "Natural & warm indirect lighting",
      "On-demand coffee service",
    ],
    durations: ["1 Hour", "2 Hours", "Half Day"],
  },
];

export const EVENT_SPACES: EventSpaceItem[] = [
  {
    slug: "architectural-seminar-hall",
    title: "Seminar & Townhall Space",
    type: "Seminar Space",
    description:
      "Adaptable open-plan floor area suited for founder meetups, product launches, and leadership townhalls.",
    capacityLabel: "Flexible seating layout (Confirm on enquiry)",
    image: EVENT_SPACE_IMAGES.seminarHall.url,
    setupOptions: ["Theatre seating", "U-shape", "Open networking"],
    features: [
      "Modular furniture arrangement",
      "Presentation screen & audio support",
      "Dedicated guest reception desk",
      "Catering & refreshment coordination",
    ],
  },
  {
    slug: "corporate-training-studio",
    title: "Corporate Training Room",
    type: "Training Room",
    description:
      "Structured classroom-style environment designed for team onboarding, skill workshops, and certification sessions.",
    capacityLabel: "Workshop / classroom layout (Sample)",
    image: EVENT_SPACE_IMAGES.trainingStudio.url,
    setupOptions: ["Classroom", "Collaborative pods", "Boardroom"],
    features: [
      "Ergonomic seating & power at desks",
      "High-speed Wi-Fi for all attendees",
      "Whiteboard & visual display setup",
      "Breakout lounge access",
    ],
  },
  {
    slug: "curated-event-lounge",
    title: "Community Event Hall",
    type: "Event Hall",
    description:
      "Warm, architectural hospitality setting for evening panels, design showcases, and ecosystem gatherings in Salem.",
    capacityLabel: "Custom event configuration (Sample)",
    image: EVENT_SPACE_IMAGES.eventLounge.url,
    setupOptions: ["Panel talk", "Reception mixer", "Workshop"],
    features: [
      "Signature ERA entrance & lobby",
      "Ambient architectural lighting",
      "On-site hospitality coordination",
      "Accessible ground/elevator entry",
    ],
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: "fiber-wifi",
    title: "Enterprise-Grade Wi-Fi",
    category: "Connectivity",
    description:
      "Redundant, high-speed wireless and wired connectivity engineered for uninterrupted video calls and cloud workflows.",
    iconName: "Wifi",
    image: AMENITY_IMAGES.fiberWifi.url,
  },
  {
    id: "ergonomic-seating",
    title: "Ergonomic Workstations",
    category: "Workspace",
    description:
      "Thoughtfully proportioned desks and supportive task chairs built for comfortable, sustained deep work.",
    iconName: "Armchair",
    image: AMENITY_IMAGES.ergonomicSeating.url,
  },
  {
    id: "acoustic-cabins",
    title: "Acoustic Glass Cabins",
    category: "Workspace",
    description:
      "Double-glazed architectural partitions that preserve visual openness while keeping conversations private.",
    iconName: "ShieldCheck",
    image: AMENITY_IMAGES.acousticCabins.url,
  },
  {
    id: "pantry-coffee",
    title: "Pantry & Refreshments",
    category: "Hospitality",
    description:
      "Dedicated refreshment bar stocked with coffee, tea, and filtered water for members and visiting guests.",
    iconName: "Coffee",
    image: AMENITY_IMAGES.pantryCoffee.url,
  },
  {
    id: "power-backup",
    title: "Power & Climate Control",
    category: "Operations",
    description:
      "Continuous power backup and zoned air conditioning so your workday stays consistent in every season.",
    iconName: "Zap",
  },
  {
    id: "printing-mail",
    title: "Printing & Mail Handling",
    category: "Operations",
    description:
      "Shared multifunction print station, scanning, and front-desk parcel reception for everyday business ease.",
    iconName: "Printer",
  },
  {
    id: "concierge",
    title: "Front-Desk Concierge",
    category: "Hospitality",
    description:
      "Warm, professional visitor greeting and operational support from the moment your clients step through the doors.",
    iconName: "Sparkles",
    image: AMENITY_IMAGES.concierge.url,
  },
  {
    id: "biophilic-design",
    title: "Biophilic Architecture",
    category: "Workspace",
    description:
      "Indoor greenery, warm marble surfaces, and indirect architectural lighting crafted to reduce visual fatigue.",
    iconName: "Leaf",
    image: AMENITY_IMAGES.biophilicDesign.url,
  },
];

export const WHO_WE_SERVE: AudienceSegment[] = [
  {
    id: "startups",
    title: "Startups",
    subtitle: "Move fast without fixed lease lock-ins",
    description:
      "Launch with a credible office address, scale desks as you hire, and host investors in glass-framed boardrooms.",
    recommendedSpaces: ["Private Executive Office", "Dedicated Desk"],
    highlights: ["Flexible growth path", "Investor-ready meeting rooms", "Zero setup friction"],
    image: WHO_WE_SERVE_IMAGES.startups.url,
  },
  {
    id: "freelancers",
    title: "Freelancers & Creators",
    subtitle: "Structure and calm beyond the home desk",
    description:
      "Trade café distractions for ergonomic seating, reliable Wi-Fi, and a community of ambitious independent builders.",
    recommendedSpaces: ["Flexible Coworking", "Dedicated Desk"],
    highlights: ["Quiet focus zones", "Reliable video-call connectivity", "Professional client hosting"],
    image: WHO_WE_SERVE_IMAGES.freelancers.url,
  },
  {
    id: "entrepreneurs",
    title: "Entrepreneurs",
    subtitle: "A space that reflects your ambition",
    description:
      "Welcome partners and clients into an architectural environment designed for clarity, credibility, and momentum.",
    recommendedSpaces: ["Private Executive Office", "The Glass Boardroom"],
    highlights: ["Signature reception", "Confidential meeting pods", "Curated peer network"],
    image: WHO_WE_SERVE_IMAGES.entrepreneurs.url,
  },
  {
    id: "smes",
    title: "SMEs & Growing Teams",
    subtitle: "Turnkey operations under one roof",
    description:
      "Eliminate facility headaches with managed housekeeping, utilities, security, and ready-to-use team suites.",
    recommendedSpaces: ["Managed Office Suite", "Private Executive Office"],
    highlights: ["Single predictable operation", "Dedicated team zones", "On-demand training rooms"],
    image: WHO_WE_SERVE_IMAGES.smes.url,
  },
  {
    id: "enterprises",
    title: "Enterprises",
    subtitle: "Regional hubs built to corporate standards",
    description:
      "Establish satellite offices or project war-rooms in Salem with access control, IT readiness, and managed hospitality.",
    recommendedSpaces: ["Enterprise Workspace", "Managed Office Suite"],
    highlights: ["Custom floor configurations", "Managed front-desk operations", "Executive boardrooms"],
    image: WHO_WE_SERVE_IMAGES.enterprises.url,
  },
  {
    id: "remote-teams",
    title: "Remote & Hybrid Teams",
    subtitle: "Where distributed colleagues reconnect",
    description:
      "Give hybrid employees a consistent local base for deep work, sprint planning, and in-person collaboration days.",
    recommendedSpaces: ["Flexible Coworking", "Strategy Conference Room"],
    highlights: ["Bookable sprint rooms", "Dedicated desks for regulars", "Seamless AV setup"],
    image: WHO_WE_SERVE_IMAGES.remoteTeams.url,
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "designing-calm-architectural-workspaces",
    title: "Why Architectural Calm Fuels Deep Work",
    category: "Workspace Design",
    readTime: "4 min read",
    publishedLabel: "Editorial · Sample",
    excerpt:
      "How warm materials, acoustic zoning, and indirect lighting shape focus far better than loud, over-stimulated offices.",
    image: BLOG_IMAGES.architecturalCalm.url,
    content: [
      "Modern professionals spend thousands of hours inside their work environments, yet many offices still feel either sterile or visually chaotic. At ERA Workspace, material warmth and spatial clarity are treated as productivity tools.",
      "Warm cream stone, natural timber accents, and soft indirect lighting reduce visual glare and create an atmosphere that feels composed from the moment you arrive.",
      "By separating collaborative lounges from acoustic glass meeting rooms and focused desk rows, teams can shift between deep individual work and high-trust conversations without friction.",
    ],
  },
  {
    slug: "salem-emerging-business-destination",
    title: "Why More Teams Are Building from Salem",
    category: "Salem Ecosystem",
    readTime: "5 min read",
    publishedLabel: "Editorial · Sample",
    excerpt:
      "Exploring how regional connectivity, educational talent, and modern managed offices are supporting founders in Salem.",
    image: BLOG_IMAGES.salemDestination.url,
    content: [
      "As hybrid work matures across India, founders and regional enterprises are looking beyond congested metros for operational bases that offer stability, talent retention, and thoughtful infrastructure.",
      "Salem's commercial ecosystem—anchored by manufacturing, textiles, education, and growing digital services—creates natural demand for executive-grade coworking and managed office spaces.",
      "Having a turnkey workspace removes months of fit-out delays, allowing local entrepreneurs and visiting teams to focus immediately on customers and execution.",
    ],
  },
  {
    slug: "choosing-between-private-office-and-coworking",
    title: "Private Office vs. Dedicated Desk: Choosing Your Fit",
    category: "Productivity",
    readTime: "4 min read",
    publishedLabel: "Editorial · Sample",
    excerpt:
      "A practical framework for founders and remote professionals deciding between enclosed suites and open coworking.",
    image: BLOG_IMAGES.privateVsCoworking.url,
    content: [
      "Choosing the right workspace format comes down to three factors: call frequency, team confidentiality, and how often you host clients in person.",
      "Solo specialists and remote engineers often thrive at a Dedicated Desk—gaining a permanent monitor setup and community energy without paying for unused square footage.",
      "Teams of two or more, or client-facing practices handling sensitive discussions, benefit from an enclosed Private Office with acoustic separation and dedicated storage.",
    ],
  },
  {
    slug: "anatomy-of-productive-client-meeting",
    title: "The Anatomy of a High-Trust Client Meeting",
    category: "Community",
    readTime: "3 min read",
    publishedLabel: "Editorial · Sample",
    excerpt:
      "From front-desk arrival to AV reliability, small spatial details quietly shape how clients perceive your brand.",
    image: BLOG_IMAGES.clientMeeting.url,
    content: [
      "Before a presentation slide ever appears on screen, your client has already formed an impression from the entrance, the greeting at reception, and the acoustic comfort of the room.",
      "Dedicated meeting suites eliminate the background noise of cafés and the technical hiccups of improvised setups—letting your ideas take center stage.",
    ],
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "The calm architectural interior and quiet meeting rooms make hosting clients effortless. It feels like a thoughtfully run private office rather than a noisy coworking floor.",
    authorLabel: "Member Feedback (Sample)",
    roleLabel: "Founder · Consulting Practice",
    isSample: true,
  },
  {
    id: "t2",
    quote:
      "Moving our team into a managed suite saved us months of fit-out coordination. Everything from Wi-Fi to reception works seamlessly from day one.",
    authorLabel: "Member Feedback (Sample)",
    roleLabel: "Operations Lead · Growing SME",
    isSample: true,
  },
  {
    id: "t3",
    quote:
      "Having a dedicated desk in a warm, well-lit space completely changed my daily focus compared to working from home.",
    authorLabel: "Member Feedback (Sample)",
    roleLabel: "Independent Product Designer",
    isSample: true,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Tours & Booking",
    question: "How do I schedule a tour of ERA Workspace?",
    answer:
      "You can submit a request through our Book a Tour page or the Booking Flow. Select your preferred date and time slot, and our team will confirm your visit directly.",
  },
  {
    id: "faq-2",
    category: "Memberships",
    question: "What workspace formats are available at ERA Workspace?",
    answer:
      "We offer Private Offices, Managed Offices, Dedicated Desks, Flexible Coworking, Enterprise Suites, and Virtual Office plans, alongside bookable meeting and event spaces.",
  },
  {
    id: "faq-3",
    category: "Tours & Booking",
    question: "Is availability confirmed immediately when I submit a form?",
    answer:
      "Submitting a form records your enquiry request. Our workspace team reviews room or suite availability and follows up with you directly to confirm your slot or membership.",
  },
  {
    id: "faq-4",
    category: "Meeting Rooms",
    question: "Can non-members book meeting or conference rooms?",
    answer:
      "Yes, external teams and visiting professionals can enquire to book our boardrooms, conference suites, and training spaces by the hour, half day, or full day.",
  },
  {
    id: "faq-5",
    category: "Facilities",
    question: "What amenities are included with a workspace membership?",
    answer:
      "Memberships include high-speed Wi-Fi, ergonomic seating, power backup, climate control, pantry refreshments, front-desk reception support, and access to shared lounges.",
  },
  {
    id: "faq-6",
    category: "Memberships",
    question: "Can we scale from a few desks to a larger private suite?",
    answer:
      "Yes. Teams can start with flexible or dedicated desks and transition into private or managed office suites as headcount grows.",
  },
];
