/**
 * CENTRALIZED LOCAL IMAGE ASSET MAPPING
 * All 25 photographs were visually audited and stored locally in /public/images/
 * for zero external hotlink failures and consistent aspect-ratio framing.
 * Note: HeroSection.tsx retains its dedicated 150-frame PNG sequence (/frames/frame_0001.png - 0150.png).
 */

export const FALLBACK_IMAGE = "/images/coworking-daylight.jpg";

/** Subtle warm-cream SVG blur placeholder matching #EDE7DA */
export const WARM_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjRURFN0RBIi8+PC9zdmc+";

export const WORKSPACE_IMAGES = {
  privateExecutiveOffice: {
    url: "/images/private-office.jpg",
    alt: "Enclosed private executive office with warm cream walls, desk, and window",
  },
  managedTeamOffice: {
    url: "/images/coworking-overview.jpg",
    alt: "Fully furnished managed office floor with modular workstations and lounge seating",
  },
  dedicatedDeskStudio: {
    url: "/images/workstations-row.jpg",
    alt: "Individual dedicated office workstations with acoustic dividers and ergonomic chairs",
  },
  flexibleCoworkingPass: {
    url: "/images/coworking-daylight.jpg",
    alt: "Bright daylight-filled coworking floor with open desks and window seating",
  },
  enterpriseHubSuite: {
    url: "/images/lobby-atrium.jpg",
    alt: "Architectural enterprise lobby and lounge with timber walls and indoor greenery",
  },
  virtualOfficePresence: {
    url: "/images/reception-lounge.jpg",
    alt: "Modern reception desk and welcome lounge for business presence",
  },
  hybridTeamPod: {
    url: "/images/team-hybrid.jpg",
    alt: "Collaborative hybrid team studio with laptops around a warm wooden table",
  },
} as const;

export const MEETING_ROOM_IMAGES = {
  glassBoardroom: {
    url: "/images/boardroom-glass.jpg",
    alt: "Glass-enclosed executive boardroom with conference table and black chairs",
  },
  strategyConferenceSuite: {
    url: "/images/conference-window.jpg",
    alt: "Corner executive conference room with floor-to-ceiling windows",
  },
  executiveDiscussionPod: {
    url: "/images/meeting-pod-round.jpg",
    alt: "Quiet round-table meeting pod with frosted glass partition and timber ceiling",
  },
} as const;

export const EVENT_SPACE_IMAGES = {
  seminarHall: {
    url: "/images/auditorium-hall.jpg",
    alt: "Tiered wood-paneled seminar and auditorium hall with balcony seating",
  },
  trainingStudio: {
    url: "/images/boardroom-long.jpg",
    alt: "Corporate training and conference room with projection screen and long table",
  },
  eventLounge: {
    url: "/images/seminar-screen.jpg",
    alt: "Bright presentation and seminar room with screen and leather seating",
  },
} as const;

export const AMENITY_IMAGES = {
  fiberWifi: {
    url: "/images/workstations-ergonomic.jpg",
    alt: "Ergonomic workstation with monitor, keyboard, and natural window light",
  },
  ergonomicSeating: {
    url: "/images/lounge-sofa.jpg",
    alt: "Warm leather breakout seating and marble table with indoor plants",
  },
  acousticCabins: {
    url: "/images/meeting-pod-round.jpg",
    alt: "Sound-dampened meeting room with frosted glass walls and round table",
  },
  pantryCoffee: {
    url: "/images/pantry-espresso.jpg",
    alt: "Modern office pantry coffee bar with commercial espresso machine and cups",
  },
  concierge: {
    url: "/images/reception-lounge.jpg",
    alt: "Welcoming front-desk reception counter with warm stone wall and lounge sofa",
  },
  biophilicDesign: {
    url: "/images/biophilic-window.jpg",
    alt: "Sunlit window workstation paired with lush indoor greenery",
  },
} as const;

export const WHO_WE_SERVE_IMAGES = {
  startups: {
    url: "/images/team-startup.jpg",
    alt: "Startup founders collaborating with laptops and notebooks in warm sunlight",
  },
  freelancers: {
    url: "/images/biophilic-window.jpg",
    alt: "Quiet sunlit window desk ideal for independent freelancers and creators",
  },
  entrepreneurs: {
    url: "/images/team-entrepreneurs.jpg",
    alt: "Entrepreneurs working together on laptops at a modern office table",
  },
  smes: {
    url: "/images/team-sme.jpg",
    alt: "SME leadership and team reviewing strategy documents around a wooden table",
  },
  enterprises: {
    url: "/images/boardroom-glass.jpg",
    alt: "Glass-enclosed enterprise boardroom and executive conference table",
  },
  remoteTeams: {
    url: "/images/meeting-glass-team.jpg",
    alt: "Remote and hybrid team meeting inside a bright glass-walled office",
  },
} as const;

export const BLOG_IMAGES = {
  architecturalCalm: {
    url: "/images/corridor-suites.jpg",
    alt: "Architectural office corridor with warm wood paneling and indirect lighting",
  },
  salemDestination: {
    url: "/images/lobby-atrium.jpg",
    alt: "Modern corporate lobby atrium representing growing regional business hubs",
  },
  privateVsCoworking: {
    url: "/images/executive-suite.jpg",
    alt: "Minimalist architectural executive desk with concrete accent wall",
  },
  clientMeeting: {
    url: "/images/conference-window.jpg",
    alt: "Executive conference room overlooking the city for client meetings",
  },
} as const;

export const GALLERY_IMAGES = [
  {
    src: "/images/reception-lounge.jpg",
    caption: "Reception & Welcome Lounge",
  },
  {
    src: "/images/coworking-daylight.jpg",
    caption: "Daylight-Filled Coworking Floor",
  },
  {
    src: "/images/workstations-ergonomic.jpg",
    caption: "Dedicated Ergonomic Workstations",
  },
  {
    src: "/images/boardroom-glass.jpg",
    caption: "Acoustic Glass Boardroom Suite",
  },
  {
    src: "/images/pantry-espresso.jpg",
    caption: "Minimalist Pantry & Coffee Bar",
  },
  {
    src: "/images/lounge-sofa.jpg",
    caption: "Warm Breakout & Lounge Seating",
  },
] as const;

export const PAGE_FEATURE_IMAGES = {
  whySalem: {
    url: "/images/window-lounge.jpg",
    alt: "Bright modern workspace floor with curved window lounge seating",
  },
  bookATour: {
    url: "/images/reception-lounge.jpg",
    alt: "ERA Workspace reception desk and welcome lounge",
  },
} as const;
