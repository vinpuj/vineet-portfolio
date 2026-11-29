// Topology for the hero. Illustrative: it shows how the pieces relate, not any
// specific deployment. Names come from the CV and from the brief.

export const TOPOLOGY = {
  actors: ['Users', 'Developers', 'Partners', 'Agents'],
  platform: {
    label: 'Platform services',
    services: ['APIs', 'OAuth', 'Event workflows', 'MCP', 'Connectors'],
    runtime: 'Kubernetes',
  },
  systems: ['Salesforce', 'SAP', 'Oracle', 'ServiceNow'],
  description:
    'Illustrative topology. Users, developers, partners and agents reach platform services made of APIs, OAuth, event workflows, MCP and connectors, running on Kubernetes, which connect to enterprise systems such as Salesforce, SAP, Oracle and ServiceNow.',
};

export const ABOUT = {
  narrative: [
    'I am a product manager in Bengaluru working on the platform layer that lets enterprises run AI agents against the systems they already have.',
    'Over a decade at Dell, Citrix and Automation Anywhere, from regulated commerce and partner platforms, to developer platforms, to agentic automation.',
    'I also co-founded Twenty Hampers, a gifting business in Bengaluru (2016 — 2019) that partnered with Dunzo, Swiggy and Zomato and grew 10% year on year.',
  ],
  focus: ['Agentic AI and automation', 'Platform and integrations', 'GTM and developer evangelism', '0 → 1 → scale products'],
  fluent: [
    'MCP and multi-agent systems',
    'Connector development',
    'System prompt harnesses',
    'Enterprise context intelligence',
    'Sales enablement',
    'Customer success',
  ],
  venture: { name: 'Twenty Hampers', href: 'https://twentyhampers.com/' },
};

export const CONTACT = [
  { label: 'Email', value: 'vinpuj@gmail.com', href: 'mailto:vinpuj@gmail.com' },
  { label: 'Phone', gate: true },
  { label: 'LinkedIn', value: 'linkedin.com/in/vineetpujari', href: 'https://www.linkedin.com/in/vineetpujari', external: true },
  { label: 'GitHub', value: 'github.com/vinpuj', href: 'https://github.com/vinpuj', external: true },
  { label: 'X', value: '@vineetpujari', href: 'https://x.com/vineetpujari', external: true },
];

export const TWITTER_HANDLE = 'vineetpujari';

// The phone number is encrypted with a key derived from the answer, so it is not
// in the source as plain text. This is a speed bump for casual visitors, not
// security: the answer space is tiny and the code is public.
export const PHONE_GATE = {
  question: 'Quick question first: which iPhone does Vineet still carry?',
  hint: 'It launched in 2015, and there is an S in its name.',
  salt: "wwHAI5Y/7sKHVj9bf8jI6w==",
  iv: "Q/s4qKKB6C5RHaKp",
  iterations: 150000,
  data: "0JIAjHbymFP5jcX4cLRQgzYGDDTNFhC9dUwir3DctDx2ZNAkkKW1Dmi4PAnH",
};
