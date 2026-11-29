// A topic map, not a list of articles. Nothing here is published yet, and the
// section says so. Add `href` to a note when it goes live.

export const RESEARCH_NOTE =
  'A topic map. No write-ups are published yet. Each one links here when it goes live.';

export const DOMAINS = [
  {
    id: 'infrastructure',
    name: 'AI infrastructure',
    scope: 'Running agentic workloads reliably across cloud, private cloud and datacenter deployments.',
    questions: ['Deployment parity', 'Reliability of agent runs', 'Enterprise readiness'],
  },
  {
    id: 'agents',
    name: 'Agents',
    scope: 'Agent-to-agent orchestration, multi-agent systems, workflow reasoning and system prompt harnesses.',
    questions: ['Orchestration patterns', 'Prompt harnesses', 'Context intelligence'],
  },
  {
    id: 'mcp',
    name: 'MCP',
    scope: 'Tool contracts, discovery and connector reuse behind Model Context Protocol servers.',
    questions: ['Server design', 'Tool discovery', 'Connector reuse'],
  },
  {
    id: 'governance',
    name: 'Governance',
    scope: 'Identity, authorization and audit for agents, informed by regulated platform work at Dell.',
    questions: ['OAuth and delegation', 'Audit trails', 'SOC 2, HIPAA and GDPR'],
  },
  {
    id: 'developer-platforms',
    name: 'Developer platforms',
    scope: 'APIs, portals, discoverability, documentation, onboarding and evangelism.',
    questions: ['API-first and headless', 'Developer experience', 'Ecosystem adoption'],
  },
  {
    id: 'economics',
    name: 'Economics',
    scope: 'Unit economics of agent workflows and what makes an outcome worth its cost.',
    questions: ['Cost per outcome', 'Model tiering', 'Cost of human review'],
  },
];

export const OUTLINES = [
  { title: 'Designing MCP architecture for enterprise agents', domain: 'MCP' },
  { title: 'From 0 to 1 to 10: scaling two SaaS products', domain: 'Product' },
  { title: 'What developer evangelism taught me about GTM', domain: 'Developer platforms' },
];
