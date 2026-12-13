import type { Lang } from '@/i18n/utils';

type Localized = Record<Lang, string>;
type AboutText = string | Localized;

interface DescribedItem {
  title: Localized;
  desc: Localized;
}

type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
type YearMonth = [year: number, month?: Month];
type Period = [start: YearMonth, end?: YearMonth];

export const sectors = {
  defence: { en: 'Defence & aerospace', sv: 'Försvar & flyg' },
  public: { en: 'Public sector', sv: 'Offentlig sektor' },
  advisory: { en: 'IT Advisory', sv: 'IT-rådgivning' },
  telecom: { en: 'Telecom', sv: 'Telekom' },
} satisfies Record<string, Localized>;

interface CareerEntry {
  role: AboutText;
  org: string;
  period: Period;
  sector: keyof typeof sectors;
  summary: Localized;
}

interface EducationEntry {
  degree: Localized;
  org: string;
  period: Period;
  summary: Localized;
}

interface Certification {
  name: AboutText;
    issuer: string;
    year: string;
}

interface SkillGroup {
  group: Localized;
  items: AboutText[];
}

export function aboutText(text: AboutText, lang: Lang): string {
  return typeof text === 'string' ? text : text[lang];
}

const monthNames = {
  en: new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' }),
  sv: new Intl.DateTimeFormat('sv-SE', { month: 'long', timeZone: 'UTC' }),
};
const present = { en: 'Present', sv: 'nu' } satisfies Localized;

function formatYearMonth([year, month]: YearMonth, lang: Lang): string {
  if (month === undefined) return String(year);
  const name = monthNames[lang].format(new Date(Date.UTC(year, month - 1, 1)));
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${year}`;
}

export function formatPeriod([start, end]: Period, lang: Lang): string {
  return `${formatYearMonth(start, lang)} – ${end ? formatYearMonth(end, lang) : present[lang]}`;
}

export const traits: DescribedItem[] = [
  {
    title: { en: 'Seeing the whole system', sv: 'Se helheten' },
    desc: {
      en: 'Before changing one part of a system, I want to know who relies on it and what else will change.',
      sv: 'Innan vi ändrar en del av ett system vill jag veta vilka som använder den och vad mer som påverkas.',
    },
  },
  {
    title: { en: 'Building to learn', sv: 'Bygga för att förstå' },
    desc: {
      en: 'Give me a rough sketch or a simple prototype and I’ll have better questions to ask.',
      sv: 'En enkel skiss eller prototyp hjälper mig att ställa bättre frågor.',
    },
  },
  {
    title: { en: 'Finding the right people', sv: 'Få med rätt personer' },
    desc: {
      en: 'I want the person who makes the decision and the person who lives with it in the same conversation.',
      sv: 'Jag vill att den som fattar beslutet och den som ska leva med det får prata med varandra.',
    },
  },
  {
    title: { en: 'Following through', sv: 'Följa upp' },
    desc: {
      en: 'I’m curious about what happens a few weeks after launch, when the team has moved on and the new routine is put to the test.',
      sv: 'Jag är nyfiken på vad som händer några veckor efter lanseringen, när teamet har gått vidare och den nya rutinen sätts på prov.',
    },
  },
  {
    title: { en: 'Spotting patterns', sv: 'Känna igen mönster' },
    desc: {
      en: 'When several teams describe the same delay in different words, I look at what happens between them.',
      sv: 'När flera team beskriver samma väntan med olika ord tittar jag på vad som händer mellan dem.',
    },
  },
  {
    title: { en: 'Making a start', sv: 'Våga börja' },
    desc: {
      en: 'When we’re unsure, I like to find a small step we can take and agree on what would make us change course.',
      sv: 'När vi är osäkra vill jag hitta ett litet steg vi kan ta och komma överens om vad som skulle få oss att tänka om.',
    },
  },
];

export const proofPoints: DescribedItem[] = [
  {
    title: { en: 'What keeps coming back?', sv: 'Vad återkommer?' },
    desc: {
      en: 'If a release stalls twice, I want to trace the last handover. Which decision were we waiting for? Who could make it?',
      sv: 'Om två releaser i rad kör fast vill jag gå igenom den senaste överlämningen. Vilket beslut väntade vi på? Vem kunde fatta det?',
    },
  },
  {
    title: { en: 'What needs to start now?', sv: 'Vad behöver börja nu?' },
    desc: {
      en: 'I work backwards from the deadline. A test environment that takes twelve weeks to prepare can change what we need to do on Monday.',
      sv: 'Jag räknar bakåt från leveransdagen. Om det tar tolv veckor att få en testmiljö på plats kan det ändra vad vi behöver göra redan på måndag.',
    },
  },
  {
    title: { en: 'Who will use it?', sv: 'Vem ska använda det?' },
    desc: {
      en: 'I ask someone who does the work to walk me through a real example. The interesting part is often the step they’ve had to invent themselves.',
      sv: 'Jag ber någon som gör jobbet att visa ett riktigt exempel. Det mest intressanta är ofta det steg som personen själv har fått hitta på.',
    },
  },
];

export const forwardItems: Localized[] = [
  { en: 'Technical strategy and systems change', sv: 'Teknisk strategi och systemförändring' },
  { en: 'Leading change across teams', sv: 'Leda förändringar som berör flera team' },
  { en: 'Platform and architecture ownership', sv: 'Plattforms- och arkitekturansvar' },
  { en: 'In time, a business of my own', sv: 'På sikt en egen verksamhet' },
];

export const timeline: CareerEntry[] = [
  {
    role: 'IT Object Leader',
    org: 'Saab',
    period: [[2026, 6]],
    sector: 'defence',
    summary: {
      en: 'Leads the governance and development of specialised IT environments in the defence industry, aligning priorities, architecture, security, lifecycle management, and delivery in a high-assurance setting.',
      sv: 'Ansvarar för styrning och vidareutveckling av specialiserade IT-miljöer i försvarsindustrin. Samordnar prioriteringar, arkitektur, säkerhet, livscykel och leverans i en verksamhet med höga krav på robusthet och kontroll.',
    },
  },
  {
    role: { en: 'Team & Project Manager', sv: 'Team- & projektledare' },
    org: 'Domstolsverket',
    period: [[2025, 10], [2026, 6]],
    sector: 'public',
    summary: {
      en: 'Managed and prioritised mission-critical digital platforms with long-term impact on organisational stability. Responsible for governance, architecture decisions, risk management, and roadmap in high-security environments.',
      sv: 'Förvaltade och prioriterade verksamhetskritiska digitala plattformar med långsiktig påverkan på organisationens stabilitet. Ansvarade för styrning, arkitekturval, riskhantering och roadmap i komplexa miljöer med höga krav på säkerhet och tillgänglighet.',
    },
  },
  {
    role: { en: 'Co-owner', sv: 'Delägare' },
    org: 'Norumi AB',
    period: [[2025, 1]],
    sector: 'advisory',
    summary: {
      en: 'Co-founded Norumi to advise organisations on AI, automation and IT platforms.',
      sv: 'Var med och grundade Norumi för att ge råd om AI, automatisering och IT-plattformar.',
    },
  },
  {
    role: { en: 'Team & Project Manager', sv: 'Team- & projektledare' },
    org: 'Domstolsverket',
    period: [[2023, 5], [2025, 10]],
    sector: 'public',
    summary: {
      en: 'Led teams across digital platforms and identity & access management (IAM). Coordinated delivery in environments with strict security, compliance, and continuity requirements.',
      sv: 'Ledde team inom digitala plattformar och identitets- och åtkomsthantering (IAM). Samordning och leverans i miljöer med höga krav på säkerhet, efterlevnad och kontinuitet.',
    },
  },
  {
    role: { en: 'Team Lead & Systems Engineer', sv: 'Teamledare & systemtekniker' },
    org: 'Domstolsverket',
    period: [[2021, 4], [2023, 5]],
    sector: 'public',
    summary: {
      en: 'Combined technical ownership with team leadership and improvement work. Drove stability, standardisation, and efficiency across digital services.',
      sv: 'Kombinerade tekniskt ansvar med teamledning och förbättringsarbete. Bidrog till ökad stabilitet, standardisering och effektivitet i digitala lösningar.',
    },
  },
  {
    role: { en: 'Junior Systems Engineer', sv: 'Junior systemtekniker' },
    org: 'Domstolsverket',
    period: [[2020, 8], [2021, 4]],
    sector: 'public',
    summary: {
      en: 'Operations, troubleshooting, and development of core IT services. Built foundations in information security and system management within a large public-sector organisation.',
      sv: 'Drift, felsökning och vidareutveckling av centrala IT-tjänster. Byggde grund inom informationssäkerhet och systemförvaltning i en komplex offentlig organisation.',
    },
  },
  {
    role: { en: 'Network Technician / Engineer', sv: 'Nätverkstekniker / ingenjör' },
    org: 'Telia Company',
    period: [[2018], [2019]],
    sector: 'telecom',
    summary: {
      en: 'Network delivery for international enterprise customers with strict security and uptime requirements.',
      sv: 'Nätverksleverans för internationella företagskunder med höga krav på säkerhet och tillgänglighet.',
    },
  },
];

export const education: EducationEntry[] = [
  {
    degree: { en: "Bachelor's: IT Infrastructure & Network Design", sv: 'Kandidatexamen: IT-infrastruktur & nätverksdesign' },
    org: 'Jönköping University (JTH)',
    period: [[2017], [2020]],
    summary: {
      en: 'Cross-disciplinary programme spanning IT management, network and server design, and applied IT development. Depth in network architecture, virtualisation, cloud (Azure, AWS), infrastructure (VMware, Linux, Windows Server), and Python.',
      sv: 'Tvärdisciplinär utbildning: IT Management, nätverks- och serverdesign samt verksamhetsnära IT-utveckling. Fördjupning i nätverksarkitektur, virtualisering, molntjänster (Azure, AWS), IT-infrastruktur (VMware, Linux, Windows Server) och Python.',
    },
  },
];

export const certifications: Certification[] = [
  { name: 'CCNA Routing and Switching: Introduction to Networks', issuer: 'Cisco', year: '2017' },
  { name: 'CCNA Routing and Switching: Routing and Switching Essentials', issuer: 'Cisco', year: '2018' },
  { name: 'Professional Scrum Master I (PSM I)', issuer: 'Scrum.org', year: '2019' },
  { name: 'Python Advanced', issuer: 'Programing Hub', year: '2020' },
  { name: 'Fundamentals of Business Certificate', issuer: 'Smartly (Pedago LLC)', year: '2020' },
  {
    name: { en: 'ISO/IEC 27001 Research Publication', sv: 'ISO/IEC 27001 — kandidatuppsats (publikation)' },
    issuer: 'Jönköping University · Secify',
    year: '2020',
  },
];

export const skills: SkillGroup[] = [
  {
    group: { en: 'Delivery & Methods', sv: 'Leverans & metodik' },
    items: ['Program Management', 'Agile / SAFe', 'PRINCE2', 'Risk Management', 'Change Management'],
  },
  {
    group: { en: 'Leadership & Strategy', sv: 'Ledarskap & strategi' },
    items: ['Technical Leadership', 'Stakeholder Management', 'IT Strategy', 'Digital Transformation', 'Team Building'],
  },
  {
    group: { en: 'Technology & Platforms', sv: 'Teknik & plattformar' },
    items: ['AI / ML Solutions', 'Enterprise Architecture', 'Cloud & On-Premises', 'Platform Operations', 'Systems Integration'],
  },
  {
    group: { en: 'Languages', sv: 'Språk' },
    items: [
      { en: 'Swedish — native', sv: 'Svenska — modersmål' },
      { en: 'English — C2', sv: 'Engelska — C2' },
      { en: 'Spanish — A1', sv: 'Spanska — A1' },
    ],
  },
];
