// Shipped work. Every claim here comes from the CV or the existing portfolio.
// Where no figure was published, `outcomes` says so instead of inventing one.

export const SYSTEMS = [
  {
    id: 'agent-platform',
    name: 'Agentic automation platform',
    org: 'Automation Anywhere',
    role: 'Associate Director',
    period: '2022 — Now',
    users: ['Enterprise customers', 'Partners', 'Developers'],
    problem:
      'Enable customers, partners and developers to build agentic workflow solutions across enterprise systems, including Salesforce, SAP, Oracle and ServiceNow.',
    architecture: [
      { layer: 'Builders', items: ['Customers', 'Partners', 'Developers'] },
      { layer: 'Interface', items: ['API-first', 'Headless platform capabilities'] },
      { layer: 'Agent platform', items: ['AI Agent Studio', 'MCP', 'Agent-to-agent orchestration', 'Multi-agent systems'] },
      { layer: 'Enterprise systems', items: ['Salesforce', 'SAP', 'Oracle', 'ServiceNow'] },
    ],
    capabilities: [
      'MCP architecture',
      'Agent-to-agent orchestration',
      'Multi-agent systems',
      'AI Agent Studio',
      'LLM-powered workflow reasoning',
      'System prompt harnesses',
      'Enterprise context intelligence',
      'Connector development',
    ],
    ownership: [
      'Vision, roadmap and delivery for two enterprise SaaS products, from 0-to-1 through scale',
      'Led 3 senior product managers and 5 cross-functional engineering teams',
      'Executive demos, analyst briefings, technical advisory councils, developer evangelism, GTM and sales enablement',
    ],
    outcomes: [
      { metric: '0 → 1 → scale', text: 'Two enterprise SaaS products' },
      { text: 'Measurable improvements in platform accuracy, reliability and enterprise readiness. Figures are not published here.' },
    ],
  },
  {
    id: 'cloud-integrations',
    name: 'Cloud Service and integrations portfolio',
    org: 'Automation Anywhere',
    role: 'Associate Director',
    period: '2022 — Now',
    users: ['Enterprise customers', 'Integration builders'],
    problem:
      'Keep integrations, events and authorization consistent across the Cloud Service, private cloud and datacenter deployments.',
    architecture: [
      { layer: 'Integration surface', items: ['Connectors', 'OAuth flows', 'Event-based workflows'] },
      { layer: 'Automation platform', items: ['Automation 360'] },
      { layer: 'Deployments', items: ['Cloud Service', 'Private cloud', 'Datacenter'] },
    ],
    capabilities: ['Connector development', 'OAuth flows', 'Event-based workflows', 'Deployment parity'],
    ownership: [
      'Product ownership of the Cloud Service and integrations portfolio',
      'Ensured parity with private cloud and datacenter deployments',
      'Aligned international expansion with a scalable platform architecture across Engineering, Operations, Legal, Compliance, CX and GTM',
    ],
    outcomes: [{ text: 'Parity maintained between Cloud Service, private cloud and datacenter deployments.' }],
    evidence: {
      src: 'mockups/mock-automation360.jpg',
      alt: 'Automation Anywhere Cloud Service product page',
      caption: 'Public Cloud Service page, current state.',
    },
  },
  {
    id: 'developer-platform',
    name: 'Developer platform and portal',
    org: 'Citrix',
    role: 'Senior Manager, Products',
    period: '2021 — 2022',
    users: ['Developers', 'Partners', 'Marketplace participants'],
    problem:
      'Own the developer platform strategy so developers could discover, understand and adopt Citrix APIs through a single portal.',
    architecture: [
      { layer: 'Audience', items: ['Developers', 'Partners'] },
      { layer: 'Portal', items: ['API discoverability', 'Documentation', 'Onboarding'] },
      { layer: 'Platform', items: ['API Gateway capabilities'] },
      { layer: 'Ecosystem', items: ['Marketplace', 'Evangelism'] },
    ],
    capabilities: [
      'API Gateway capabilities',
      'Developer portal experience',
      'API discoverability',
      'Documentation and onboarding',
      'Ecosystem evangelism',
      'NetScaler and Desktop-as-a-Service developer experience',
    ],
    ownership: [
      'Developer platform strategy across API Gateway, portal, documentation, onboarding and evangelism',
      'Prioritized the roadmap using analytics, customer feedback and partner signals',
      'Connected API capabilities, marketplace adoption and developer engagement into one platform strategy',
    ],
    outcomes: [
      { text: 'Improved developer and marketplace adoption. Figures are not published here.' },
      { text: 'Raised self-service, usability and customer and partner satisfaction for NetScaler and Desktop-as-a-Service.' },
    ],
    evidence: {
      src: 'mockups/mock-citrix.jpg',
      alt: 'Citrix developer documentation home page',
      caption: 'Citrix developer documentation today. The original developer.citrix.com portal is no longer reachable.',
    },
  },
  {
    id: 'partner-portal',
    name: 'Partner self-service portal',
    org: 'Dell',
    role: 'Senior Product Manager',
    period: '2010 — 2021',
    users: ['Channel partners'],
    problem: 'Reduce the time channel partners spent on self-service tasks on partnerdirect.dell.com.',
    architecture: [
      { layer: 'Users', items: ['Channel partners'] },
      { layer: 'Portal', items: ['partnerdirect.dell.com'] },
      { layer: 'Changes', items: ['Workflow simplification', 'Platform enhancements', 'Digital self-service'] },
    ],
    capabilities: ['Workflow simplification', 'Platform enhancements', 'Digital self-service'],
    ownership: ['Product management for partner-facing digital experiences'],
    outcomes: [{ metric: '−50%', text: 'Channel partner self-service time' }],
    evidence: {
      src: 'mockups/mock-dell.jpg',
      alt: 'Dell Technologies partner portal home page',
      caption: 'Current Dell partner portal, shown for context. partnerdirect.dell.com no longer resolves to a portal.',
    },
  },
  {
    id: 'commerce-fulfilment',
    name: 'Commerce and fulfilment platforms',
    org: 'Dell',
    role: 'Senior Product Manager',
    period: '2010 — 2021',
    users: ['Employees', 'B2C customers'],
    problem:
      'Run global enterprise platforms across sales, commerce, CPQ, fulfilment, payments, finance and compliance, and ship them faster.',
    architecture: [
      { layer: 'Front office', items: ['Sales', 'Commerce', 'CPQ'] },
      { layer: 'Order to cash', items: ['Fulfilment', 'Payments', 'Finance'] },
      { layer: 'Controls', items: ['SOC 2', 'HIPAA', 'GDPR'] },
      { layer: 'Delivery', items: ['DevOps', 'Release pipeline'] },
    ],
    capabilities: [
      'Sales-to-fulfilment for third-party vendor SKUs',
      'Day 1 productivity for employees receiving new laptops',
      'DevOps and release efficiency',
    ],
    ownership: [
      'Product management for global enterprise platforms across sales, commerce, CPQ, fulfilment, payments, finance and compliance',
      'Owned third-party SKU sales-to-fulfilment, with SOC 2, HIPAA and GDPR responsibilities',
      'Led DevOps and release efficiency improvements',
    ],
    outcomes: [
      { metric: '2×', text: 'B2C customer satisfaction' },
      { metric: '9 → 2 hrs', text: 'Deployment time' },
    ],
  },
  {
    id: 'regulatory-compliance',
    name: 'Tax and legal compliance platforms',
    org: 'Dell',
    role: 'Senior Product Manager',
    period: '2010 — 2021',
    problem:
      'Convert evolving regulatory requirements into reliable, auditable and scalable platform workflows for each country.',
    architecture: [
      { layer: 'Regulation', items: ['India GST', 'Jakarta TIN', 'Mexico SAT', 'Peru', 'Brazil'] },
      { layer: 'Platform workflows', items: ['Reliable', 'Auditable', 'Scalable'] },
    ],
    capabilities: ['Country-specific capabilities', 'Auditable workflows', 'Legal and global tax domains'],
    ownership: ['Owned complex, regulation-driven product initiatives across legal and global tax domains'],
    outcomes: [{ metric: '5 countries', text: 'India, Indonesia, Mexico, Peru and Brazil' }],
  },
];
