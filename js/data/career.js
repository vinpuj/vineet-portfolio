// Five stages. Stage dates are the employer's tenure from the CV, so stages that
// share an employer share dates. No split within a tenure is implied.

export const CAREER = [
  {
    stage: 'Enterprise Systems',
    org: 'Dell',
    period: '2010 — 2021',
    points: [
      'Global enterprise platforms, with regulation-driven tax and legal capabilities across five countries',
      'DevOps and release efficiency, 9 → 2 hrs deployment time',
    ],
    system: 'regulatory-compliance',
  },
  {
    stage: 'Commerce and Partner Platforms',
    org: 'Dell',
    period: '2010 — 2021',
    points: [
      'Sales, commerce, CPQ, fulfilment, payments and finance',
      'Partner self-service time −50%, B2C customer satisfaction 2×',
    ],
    system: 'partner-portal',
  },
  {
    stage: 'Developer Platforms',
    org: 'Citrix',
    period: '2021 — 2022',
    points: ['API Gateway, developer portal, discoverability, documentation and onboarding', 'Ecosystem evangelism'],
    system: 'developer-platform',
  },
  {
    stage: 'Automation',
    org: 'Automation Anywhere',
    period: '2022 — Now',
    points: [
      'Connectors, event-based workflows and OAuth flows',
      'Parity across Cloud Service, private cloud and datacenter',
    ],
    system: 'cloud-integrations',
  },
  {
    stage: 'Agent Infrastructure',
    org: 'Automation Anywhere',
    period: '2022 — Now',
    points: ['MCP, multi-agent systems and agent-to-agent orchestration', 'API-first and headless platform capabilities'],
    system: 'agent-platform',
    current: true,
  },
];
