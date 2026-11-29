// Conceptual explorations. These are design thinking, not descriptions of shipped
// systems or of any employer's architecture. No figures, no claims of scale.

export const LAB_NOTE =
  'Conceptual explorations. They are design thinking, not descriptions of systems I shipped or of any employer’s architecture.';

export const LAB = [
  {
    id: 'control-plane',
    title: 'Agent control plane',
    thesis: 'Agents need a place where identity, policy and audit live, separate from where the work runs.',
    diagram: {
      type: 'lanes',
      label: 'Control plane above data plane',
      lanes: [
        { name: 'Control plane', items: ['Agent registry', 'Policy', 'Identity', 'Audit'] },
        { name: 'Data plane', items: ['Agents', 'Tools', 'Enterprise systems'] },
      ],
    },
    considerations: [
      'A registry of agents and the tools each one may call',
      'Policy decided outside the agent’s prompt',
      'An audit trail that survives hand-offs between agents',
      'The ability to pause or revoke an agent without a redeploy',
    ],
    question: 'Where does policy end and agent judgment begin?',
  },
  {
    id: 'mcp',
    title: 'MCP connectivity',
    thesis: 'MCP gives agents one way to discover and call tools. The product decision is what sits behind each server.',
    diagram: {
      type: 'pipeline',
      label: 'Agent to MCP server to enterprise system',
      steps: [
        { label: 'Agent', sub: 'MCP client' },
        { label: 'MCP server', sub: 'Tools and resources' },
        { label: 'Enterprise system', sub: 'Salesforce, SAP, Oracle, ServiceNow' },
      ],
    },
    considerations: [
      'Tool contracts treated as versioned interfaces',
      'Reusing existing connectors behind MCP servers versus building new ones',
      'Limiting what an agent can discover, not only what it can call',
      'Behavior when a downstream system is slow or unavailable',
    ],
    question: 'Which connectors earn an MCP server, and which stay internal?',
  },
  {
    id: 'authorization',
    title: 'Authorization',
    thesis: 'An agent either acts for a user or as its own principal. Each choice changes what OAuth scopes, consent and audit must mean.',
    diagram: {
      type: 'lanes',
      label: 'Two identity models for an agent',
      lanes: [
        { name: 'On behalf of a user', items: ['User consent', 'Delegated token', 'User-scoped action'] },
        { name: 'As its own principal', items: ['Service identity', 'Scoped credential', 'Background action'] },
      ],
    },
    considerations: [
      'Delegated tokens for actions a person should be accountable for',
      'Service identities for unattended work',
      'Least-privilege scopes per tool, not per agent',
      'Token lifetime and revocation for long-running tasks',
    ],
    question: 'How does consent work when an agent chains several tools?',
  },
  {
    id: 'events',
    title: 'Event-driven automation',
    thesis: 'Events start work that nobody is watching, so retries, ordering and hand-off to people have to be designed in.',
    diagram: {
      type: 'pipeline',
      label: 'Event to action with human review',
      steps: [
        { label: 'Event', sub: 'Source system' },
        { label: 'Trigger', sub: 'Rules' },
        { label: 'Workflow', sub: 'Steps' },
        { label: 'Agent step', sub: 'Reasoning' },
        { label: 'Action', sub: 'Or human review' },
      ],
    },
    considerations: [
      'Idempotent actions, so a retry is safe',
      'Ordering guarantees for events about the same record',
      'A defined path for events that keep failing',
      'Human approval before high-impact actions',
    ],
    question: 'Which steps may an agent take without a person in the loop?',
  },
  {
    id: 'economics',
    title: 'AI economics',
    thesis: 'The number that matters is cost per successful outcome, not cost per token.',
    diagram: {
      type: 'formula',
      label: 'Cost per successful outcome',
      lhs: 'Cost per outcome',
      terms: ['Model calls', 'Tool calls', 'Retries', 'Human review'],
      divisor: 'Successful outcomes',
    },
    considerations: [
      'Match the model tier to the step, not to the whole workflow',
      'Count retries and failed runs, they cost the same as good ones',
      'Include the cost of human review in the unit',
      'Reuse context where the platform allows it',
    ],
    question: 'What does a failed run cost compared with a manual one?',
  },
];
