// All public-site copy and contact details live here, so wording changes don't touch layout code.

export const TAGLINE = "Smart solutions. Real results.";

export const CONTACT = {
  phoneDisplay: "+234 818 8255 882",
  phoneHref: "tel:+2348188255882",
  whatsappHref:
    "https://wa.me/2348188255882?text=Hi%20Ultimate%20Consult%2C%20I%20checked%20out%20your%20website%20and%20I%27m%20interested%20in%20your%20consultation%20services.%20Could%20you%20please%20share%20more%20details%3F",
  email: "hello@ultimateconsult.com.ng",
  emailHref:
    "mailto:hello@ultimateconsult.com.ng?subject=Inquiry%20from%20Website&body=Hi%20Ultimate%20Consult%2C%0A%0AI%20checked%20out%20your%20website%20and%20I%27m%20interested%20in%20your%20consultation%20services.%20Could%20you%20please%20share%20more%20details%3F%0A%0ABest%20regards",
};

// TODO(founder): replace `photo` with an imported image once one is supplied, and extend `bio`
// with the founder's own details. Until then the card shows initials.
export const FOUNDER = {
  name: "Jelilat Balogun",
  credential: "FCA",
  initials: "JB",
  role: "Founder & Lead Consultant",
  photo: null,
  linkedin: "https://www.linkedin.com/in/jelilat-balogun-fca-lead-consultant-at-ultimate-consult-3669b5450",
  bio: [
    "Jelilat Balogun is a chartered accountant with over 15 years of experience in accounting, financial management, reporting, taxation, internal controls and cost management.",
    "Across that career, Jelilat has set up accounting departments from scratch, improved financial reporting, strengthened internal controls and helped owners make decisions from reliable numbers. Ultimate Consult brings that same experience to small and medium-sized businesses.",
  ],
  stats: [
    { figure: "15+", label: "years in accounting and finance" },
    { figure: "FCA", label: "Fellow Chartered Accountant" },
  ],
};

export const MISSION =
  "To bridge the gap between business operations and effective financial management, with practical solutions that promote accountability, profitability and sustainable growth.";

export const VALUES = ["Integrity", "Accuracy", "Support", "Professionalism"];

export const PROBLEMS = [
  {
    title: "Your books are months behind",
    desc: "Receipts in a drawer, bank statements nobody has reconciled, and no clear answer to what the business actually made.",
  },
  {
    title: "Tax deadlines keep you up at night",
    desc: "Returns go in late or not at all, penalties build up, and every letter from the tax office feels like bad news.",
  },
  {
    title: "Sales look fine, but cash is always tight",
    desc: "Money comes in and still runs out, and there's no budget or forecast to show you where it goes.",
  },
  {
    title: "No one owns the finance function",
    desc: "The business has grown, but there are no controls, no procedures and no reports, so decisions run on gut feeling.",
  },
];

// Icons are lucide component names, resolved in the Services section.
export const SERVICES = [
  {
    key: "accounting",
    title: "Accounting & bookkeeping",
    desc: "An accounting function built properly from the start, then kept up to date every month.",
    items: [
      "Bookkeeping and bank reconciliations",
      "Financial statements and management reports",
      "Accounting systems set-up and implementation",
      "Payroll processing",
    ],
  },
  {
    key: "tax",
    title: "Tax compliance",
    desc: "Returns prepared correctly and filed on time, so penalties stop being a cost of doing business.",
    items: [
      "VAT, PAYE and company income tax returns",
      "A filing calendar so no deadline is missed",
      "Audit and tax-audit coordination",
      "Business and CAC registration support",
    ],
  },
  {
    key: "management",
    title: "Financial management",
    desc: "Control over where money goes, with the structure to keep it that way as you grow.",
    items: [
      "Budgeting and forecasting",
      "Cash-flow management",
      "Cost control and expense reviews",
      "Internal controls and standard operating procedures",
    ],
  },
  {
    key: "advisory",
    title: "Business advisory",
    desc: "A finance partner to think with when big decisions come up.",
    items: [
      "Financial analysis and performance reviews",
      "Business process improvement",
      "Risk management",
      "Decision support for growth and investment",
    ],
  },
];

export const STEPS = [
  {
    title: "Book a consultation",
    desc: "Tell us about your business and where your finances stand today. We'll come back to you to arrange a conversation.",
  },
  {
    title: "We review and set up",
    desc: "We go through your records, catch up on anything overdue, and put the right structure and controls in place.",
  },
  {
    title: "Reports and returns, on schedule",
    desc: "You get clear monthly reports, returns filed on time, and advice whenever a decision comes up.",
  },
];
