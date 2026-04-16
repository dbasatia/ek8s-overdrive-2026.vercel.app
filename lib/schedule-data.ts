export type EventType =
  | "leadership"
  | "technical"
  | "workshop"
  | "social"
  | "logistics"
  | "reflection"
  | "wellness";

export interface ScheduleEvent {
  id: string;
  title: string;
  subheading: string;
  description: string;
  speakers?: string[];
  day: number;
  date: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  location: string;
  type: EventType;
  bullets?: string[];
  materialUrl?: string;
  materialLabel?: string;
}

export interface DayInfo {
  day: number;
  date: string;
  dayOfWeek: string;
  location: string;
}

export const OFFSITE_INFO = {
  name: "EK8S Overdrive",
  team: "Enterprise Kubernetes (EK8S)",
  year: 2026,
  dates: "April 20–23, 2026",
  location: "Seattle",
  address: "1191 2nd Ave #900, Seattle, WA 98101, United States",
  startDateTime: new Date("2026-04-20T09:00:00-07:00"), // 9:00 AM PST
};

export const DAYS: DayInfo[] = [
  { day: 1, date: "April 20", dayOfWeek: "Monday", location: "US-Seattle-9F-Pioneer Square" },
  { day: 2, date: "April 21", dayOfWeek: "Tuesday", location: "US-Seattle-9F-Puget Sound" },
  { day: 3, date: "April 22", dayOfWeek: "Wednesday", location: "US-Seattle-9F-Puget Sound" },
  { day: 4, date: "April 23", dayOfWeek: "Thursday", location: "US-Seattle-9F-Pioneer Square" },
];

export const EVENT_TYPE_CONFIG: Record<EventType, { label: string; color: string; bgClass: string; textClass: string }> = {
  leadership: {
    label: "Leadership / Strategy",
    color: "var(--event-leadership)",
    bgClass: "bg-event-leadership",
    textClass: "text-event-leadership",
  },
  technical: {
    label: "Technical Deep Dive",
    color: "var(--event-technical)",
    bgClass: "bg-event-technical",
    textClass: "text-event-technical",
  },
  workshop: {
    label: "Workshop / Breakout / Jam",
    color: "var(--event-workshop)",
    bgClass: "bg-event-workshop",
    textClass: "text-event-workshop",
  },
  social: {
    label: "Meals / Social",
    color: "var(--event-social)",
    bgClass: "bg-event-social",
    textClass: "text-event-social",
  },
  logistics: {
    label: "Logistics / Travel",
    color: "var(--event-logistics)",
    bgClass: "bg-event-logistics",
    textClass: "text-event-logistics",
  },
  reflection: {
    label: "Reflection / Retro / Write-up",
    color: "var(--event-reflection)",
    bgClass: "bg-event-reflection",
    textClass: "text-event-reflection",
  },
  wellness: {
    label: "Wellness / Team Connection",
    color: "var(--event-wellness)",
    bgClass: "bg-event-wellness",
    textClass: "text-event-wellness",
  },
};

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  // Day 1 - Monday, April 20
  {
    id: "d1-coffee-walk",
    title: "Coffee Walk & Connection",
    subheading: "Start the day with movement and conversation",
    description: "Kick off the offsite with a relaxed morning coffee walk. This is an opportunity to stretch your legs, grab a coffee, and reconnect with teammates before diving into the day's sessions.",
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "8:30 AM",
    endTime: "9:30 AM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "wellness",
  },
  {
    id: "d1-opening",
    title: "Opening & Intent",
    subheading: "Setting the stage for a productive offsite",
    description: "Ravi and Melissa open the offsite by framing the purpose and expected outcomes. This session establishes why the offsite matters, what success looks like after three days, and sets the psychological safety norms for all discussions.",
    speakers: ["Ravi Sharma", "Melissa Chapman"],
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "9:30 AM",
    endTime: "10:00 AM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "leadership",
    bullets: [
      "Why this offsite matters",
      "What success looks like after 3 days",
      "Psychological safety norms: disagree respectfully, assume positive intent, no hierarchy in brainstorming",
    ],
  },
  {
    id: "d1-team-values",
    title: "Team Values & Being G.R.A.T.E.",
    subheading: "Defining how we operate and collaborate",
    description: "A deep dive into the EK8S operating model, ways of working, and ownership frameworks. This session covers when and how we say 'no' or 'not now', and includes focused discussions on intake channels, JIRA best practices, and time-off policies.",
    speakers: ["Ravi Sharma"],
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "10:00 AM",
    endTime: "11:00 AM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "leadership",
    bullets: [
      "Operating model and ways of working",
      "When do we say 'no / not now'",
      "Ownership model for changes (e.g., production changes → PRE Team)",
      "Intake channels: ticket vs chat (Pradeep Sethia / Dilpreet)",
      "JIRA practices and effective reporting (Dilpreet)",
      "PTO and time-off requests (Dilpreet)",
    ],
  },
  {
    id: "d1-platform-product",
    title: "Platform as Product Discussion",
    subheading: "Shaping the EK8S identity through product thinking",
    description: "Boris leads a discussion on EK8S identity and what it means to think about platforms as products. Introduces key frameworks: A.B.P. (Always Be Platforming), D.E.M.O. (Don't Explain, Make Them Observe), and S.P.I.N. (Situation, Pain, Impact, Now what?).",
    speakers: ["Boris Cosic", "Pradeep Sethia"],
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "11:00 AM",
    endTime: "12:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "leadership",
    bullets: [
      "EK8S identity and what makes us unique",
      "A.B.P. — Always Be Platforming",
      "D.E.M.O. — Don't Explain, Make Them Observe",
      "S.P.I.N. — Situation, Pain, Impact, Now what?",
    ],
  },
  {
    id: "d1-lunch",
    title: "Uber Eats Lunch Group Order",
    subheading: "Team lunch break",
    description: "Take a break and refuel with a group lunch order. This is a chance to continue conversations from the morning sessions in a more relaxed setting.",
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "12:00 PM",
    endTime: "1:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "social",
  },
  {
    id: "d1-roadmap",
    title: "2026 Roadmap & KPIs / Deep Dive of Q2 Plans",
    subheading: "Aligning on strategic priorities and quarterly objectives",
    description: "Pradeep presents the 2026 roadmap and key performance indicators, with a detailed dive into Q2 plans. This session ensures the entire team is aligned on strategic direction and near-term deliverables.",
    speakers: ["Pradeep Sethia"],
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "1:00 PM",
    endTime: "3:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "leadership",
    bullets: [
      "2026 strategic roadmap overview",
      "Key Performance Indicators (KPIs)",
      "Q2 plans deep dive",
      "15–20 minute break included",
    ],
  },
  {
    id: "d1-eks-technical",
    title: "EKS Technical Discussion",
    subheading: "Deep dive into platform architecture and capabilities",
    description: "A technical discussion covering multi-cloud Kubernetes strategies, cost optimization, resource utilization, disaster recovery, and upcoming platform features.",
    speakers: ["Boris Cosic", "Matthew Zandstra", "Luis Masaya", "Maaz Ghani"],
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "3:00 PM",
    endTime: "4:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "technical",
    bullets: [
      "Multi-cloud Kubernetes (Boris Cosic / Matthew Zandstra)",
      "Cost optimization / resource utilization (Luis Masaya / Maaz Ghani)",
      "Disaster recovery on platform (Boris Cosic)",
      "New features discussion (Team)",
    ],
  },
  {
    id: "d1-happy-hour",
    title: "Team Happy Hour & Dinner",
    subheading: "Celebrate day one with the team",
    description: "Wind down after a productive first day with drinks and dinner together. An opportunity to build connections outside of work discussions.",
    day: 1,
    date: "April 20",
    dayOfWeek: "Monday",
    startTime: "4:00 PM",
    endTime: "7:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "social",
  },

  // Day 2 - Tuesday, April 21
  {
    id: "d2-melissa-icebreaker",
    title: "Melissa Session + Icebreaker",
    subheading: "Team connection and energy boost",
    description: "Start day two with a session from Melissa followed by an icebreaker activity led by Dilpreet. This helps re-energize the team and set a collaborative tone for the day.",
    speakers: ["Melissa Chapman", "Dilpreet"],
    day: 2,
    date: "April 21",
    dayOfWeek: "Tuesday",
    startTime: "9:30 AM",
    endTime: "10:00 AM",
    location: "US-Seattle-9F-Puget Sound",
    type: "wellness",
    bullets: [
      "30-minute session with Melissa Chapman",
      "15-minute icebreaker led by Dilpreet",
    ],
  },
  {
    id: "d2-ai-future",
    title: "AI and How It Will Shape Our Future for EK8S",
    subheading: "Exploring AI's role in platform engineering",
    description: "Boris leads a forward-looking discussion on how AI will transform EK8S. Topics include Agentic Kubernetes, n8n workflow automation, FinOps with AI cost governance, and organizational direction on AI. Features a guest appearance from Nitin Singhal sharing leadership perspective and AI Jam results.",
    speakers: ["Boris Cosic", "Nitin Singhal"],
    day: 2,
    date: "April 21",
    dayOfWeek: "Tuesday",
    startTime: "10:00 AM",
    endTime: "11:00 AM",
    location: "US-Seattle-9F-Puget Sound",
    type: "leadership",
    bullets: [
      "Agentic Kubernetes",
      "n8n workflow automation",
      "FinOps + AI cost governance",
      "Guest speaker: leadership perspective on AI",
      "Team meetup with Nitin Singhal on organizational AI direction",
      "30-minute AI Jam results readout from Nitin Singhal (Sr PE)",
    ],
  },
  {
    id: "d2-subagents",
    title: "Subagents on Kagent",
    subheading: "Live demonstration of Kubernetes agents",
    description: "Matthew presents a live demo of Subagents running on Kagent, showcasing the latest developments in Kubernetes automation and agent-based infrastructure management.",
    speakers: ["Matthew Zandstra"],
    day: 2,
    date: "April 21",
    dayOfWeek: "Tuesday",
    startTime: "11:00 AM",
    endTime: "12:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "technical",
    bullets: [
      "Live demo of Subagents on Kagent",
      "15–20 minute break and/or icebreaker included",
    ],
  },
  {
    id: "d2-lunch",
    title: "Uber Eats Lunch Group Order",
    subheading: "Team lunch break",
    description: "Refuel and recharge with a group lunch order before the afternoon jam sessions.",
    day: 2,
    date: "April 21",
    dayOfWeek: "Tuesday",
    startTime: "12:00 PM",
    endTime: "1:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "social",
  },
  {
    id: "d2-voc-external",
    title: "Voice of Customer / Pain Point Jam (External)",
    subheading: "Learning from our partner teams",
    description: "An interactive session with invited partner teams from Retail and Digital to understand their top friction points with EK8S and what 'great' would look like from their perspective.",
    speakers: ["Matthew Zandstra", "Pradeep Sethia"],
    day: 2,
    date: "April 21",
    dayOfWeek: "Tuesday",
    startTime: "1:00 PM",
    endTime: "2:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "workshop",
    bullets: [
      "Invite 2–3 partner teams (Retail / Digital)",
      "Discuss top 3 friction points with EK8S",
      "Define what 'great' would look like",
      "Potential invitees: Mahesh, Anirban Nag, Anji Reddy Lella, Jessica Valentine, Devanshi Mehta, Ram Puthenveedu, Harshil Desai, Nikitha Guduru",
      "Consider breakout rooms for focused discussion",
    ],
  },
  {
    id: "d2-pain-internal",
    title: "Pain Point Jam (Internal)",
    subheading: "Identifying and prioritizing our platform challenges",
    description: "A team exercise to surface and discuss real problems in the platform. The team will use sticky notes to vote and prioritize the most critical issues to address.",
    speakers: ["Matthew Zandstra"],
    day: 2,
    date: "April 21",
    dayOfWeek: "Tuesday",
    startTime: "2:00 PM",
    endTime: "3:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "workshop",
    bullets: [
      "Team exercise to surface real platform problems",
      "Open discussion of pain points",
      "Sticky note prioritization voting",
      "Decide on key issues to address",
    ],
  },
  {
    id: "d2-outing",
    title: "Offsite Exploration / Team Outing",
    subheading: "Discovering Seattle together",
    description: "Take a break from sessions to explore Seattle as a team. Activities include a Lightrail trip to University Village, a visit to a Mexican restaurant near the lake, and a stop at the Lululemon store.",
    day: 2,
    date: "April 21",
    dayOfWeek: "Tuesday",
    startTime: "3:00 PM",
    endTime: "4:00 PM",
    location: "Seattle",
    type: "social",
    bullets: [
      "Lightrail to University Village",
      "Mexican restaurant near the lake",
      "Lululemon store visit",
    ],
  },

  // Day 3 - Wednesday, April 22
  {
    id: "d3-yoga",
    title: "Team Yoga",
    subheading: "Morning wellness and mindfulness",
    description: "Start day three with a team yoga session to energize the body and clear the mind before diving into the day's activities.",
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "8:05 AM",
    endTime: "8:55 AM",
    location: "US-Seattle-9F-Puget Sound",
    type: "wellness",
  },
  {
    id: "d3-hackathon",
    title: "Hackathon Lite: Double AI Jam (AI + Automation)",
    subheading: "Hands-on problem solving with AI and automation",
    description: "A collaborative hackathon where team members pair up to solve pain points identified on Day 2. The goal is to build tools or solutions using automation and AI, with a focus on n8n to reduce time to market. Melissa Chapman joins to see the outcomes showcased by the team.",
    speakers: ["Melissa Chapman"],
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "10:00 AM",
    endTime: "12:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "workshop",
    bullets: [
      "Pair up to solve pain points from Day 2",
      "Build a tool or solve a problem using automation/AI",
      "Leverage n8n to reduce time to market",
      "1–2 hours of focused building time",
      "Melissa Chapman joins for outcome showcase",
    ],
  },
  {
    id: "d3-lunch",
    title: "Uber Eats Lunch Group Order + Walk to the Beach",
    subheading: "Lunch and waterfront stroll",
    description: "Combine lunch with a walk to the beach for some fresh air and scenic views before the afternoon sessions.",
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "12:00 PM",
    endTime: "1:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "social",
  },
  {
    id: "d3-platform-journey",
    title: "Platform Engineering: A Year From Now Journey",
    subheading: "Envisioning the future of EK8S",
    description: "Maaz leads a forward-looking session on where platform engineering will be in one year. This session helps the team align on long-term vision and the steps needed to get there.",
    speakers: ["Maaz Ghani"],
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "1:00 PM",
    endTime: "2:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "leadership",
  },
  {
    id: "d3-operations",
    title: "Operations",
    subheading: "Operational excellence and process improvement",
    description: "A collaborative discussion on operational practices, led by Ramninder, Maaz, and Luis. The team will explore ways to improve day-to-day operations and reliability.",
    speakers: ["Ramninder Kaur", "Maaz Ghani", "Luis Masaya"],
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "2:00 PM",
    endTime: "2:30 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "leadership",
    materialUrl: "/talks/iac-operations",
    materialLabel: "IaC/Operations Presentation",
  },
  {
    id: "d3-iac",
    title: "IaC",
    subheading: "Infrastructure as Code usability and abstractions",
    description: "A technical deep dive into Infrastructure as Code practices, focusing on the usability journey and creating cleaner abstractions. Includes discussion on onboarding experiences like working with secops.",
    speakers: ["Ramninder Kaur", "Maaz Ghani", "Luis Masaya"],
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "2:30 PM",
    endTime: "3:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "technical",
    bullets: [
      "Usability journey",
      "Cleaner abstractions",
      "Example: onboarding with secops",
    ],
    materialUrl: "/talks/iac-operations",
    materialLabel: "IaC/Operations Presentation",
  },
  {
    id: "d3-onboarding",
    title: "How to Simplify EK8S Onboarding Experience / Better Developer Experience",
    subheading: "Making EK8S more accessible to new users",
    description: "A workshop focused on improving the onboarding experience for EK8S users. The team will brainstorm and prototype solutions for a better developer experience.",
    speakers: ["Pradeep Sethia", "Matthew Zandstra", "Maaz Ghani", "Luis Masaya"],
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "3:00 PM",
    endTime: "4:00 PM",
    location: "US-Seattle-9F-Puget Sound",
    type: "workshop",
  },
  {
    id: "d3-bowling",
    title: "Team Bowling & Dinner",
    subheading: "Evening fun and team bonding",
    description: "Cap off day three with team bowling and dinner. A fun evening to celebrate the progress made during the offsite and strengthen team bonds.",
    day: 3,
    date: "April 22",
    dayOfWeek: "Wednesday",
    startTime: "4:00 PM",
    endTime: "8:00 PM",
    location: "Seattle",
    type: "social",
  },

  // Day 4 - Thursday, April 23
  {
    id: "d4-icebreaker",
    title: "Icebreaker",
    subheading: "Final day energy boost",
    description: "A quick 15-minute icebreaker to energize the team for the final day of the offsite.",
    day: 4,
    date: "April 23",
    dayOfWeek: "Thursday",
    startTime: "8:30 AM",
    endTime: "8:45 AM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "wellness",
  },
  {
    id: "d4-tinker-morning",
    title: "Coffee & Tinker Morning (Problem Statement TBD)",
    subheading: "Collaborative exploration and knowledge sharing",
    description: "A relaxed morning of coffee and hands-on tinkering. The team will explore various topics including GitHub Copilot usage in VS Code, SDLC practices, and collaborative problem-solving.",
    speakers: ["Boris Cosic", "Dilpreet", "Maaz Ghani", "Matthew Zandstra", "Luis Masaya", "Pradeep Sethia", "Ramninder Kaur", "Ravi Sharma"],
    day: 4,
    date: "April 23",
    dayOfWeek: "Thursday",
    startTime: "10:00 AM",
    endTime: "12:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "workshop",
    bullets: [
      "How we use GitHub Copilot in VS Code — Maaz Ghani",
      "SDLC practices — Matthew Zandstra",
      "Participants: Sophia, Luis Masaya, Roger, Elaine, Boris Cosic, Pradeep Sethia, Dilpreet, Ramninder Kaur, Ravi Sharma",
      "15 minutes in-person format",
    ],
  },
  {
    id: "d4-lunch",
    title: "Uber Eats Lunch Group Order",
    subheading: "Final team lunch",
    description: "The last group lunch of the offsite. Take time to reflect on the week and enjoy one more meal together before wrapping up.",
    day: 4,
    date: "April 23",
    dayOfWeek: "Thursday",
    startTime: "12:00 PM",
    endTime: "1:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "social",
  },
  {
    id: "d4-retro",
    title: "Workshop Retrospective & Write-up for Leadership",
    subheading: "Capturing learnings and next steps",
    description: "The final session of the offsite focuses on reflecting on the week's discussions, decisions, and action items. The team will collaborate on a write-up for leadership summarizing key outcomes and commitments.",
    day: 4,
    date: "April 23",
    dayOfWeek: "Thursday",
    startTime: "1:00 PM",
    endTime: "2:00 PM",
    location: "US-Seattle-9F-Pioneer Square",
    type: "reflection",
  },
];

export function getEventsForDay(day: number): ScheduleEvent[] {
  return SCHEDULE_EVENTS.filter((event) => event.day === day).sort((a, b) => {
    const timeA = parseTime(a.startTime);
    const timeB = parseTime(b.startTime);
    return timeA - timeB;
  });
}

function parseTime(timeStr: string): number {
  const [time, period] = timeStr.split(" ");
  const [hours, minutes] = time.split(":").map(Number);
  let h = hours;
  if (period === "PM" && hours !== 12) h += 12;
  if (period === "AM" && hours === 12) h = 0;
  return h * 60 + minutes;
}
