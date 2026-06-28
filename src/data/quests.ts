export type Severity = 'critical' | 'high' | 'medium';
export type Stack = 'node' | 'python';

export interface Quest {
  id: string;
  stack: Stack;
  stackLabel: string;
  stackColor: string;
  severity: Severity;
  issueType: string;
  name: string;
  description: string;
  descriptionCode?: string[];
  tasks: { label: string; agent?: boolean }[];
  difficulty: number; // 1-3 filled dots
  time: string;
  xp: number;
  featured?: boolean;
}

export const QUESTS: Quest[] = [
  {
    id: 'checkout-meltdown',
    stack: 'node',
    stackLabel: 'Node.js',
    stackColor: '#7cc242',
    severity: 'critical',
    issueType: 'Flow degradation · post-deploy',
    name: 'The Checkout Meltdown',
    description:
      'P95 on `POST /checkout` jumped **8×** right after the 14:02 deploy. Customers are stranded at payment. Trace it to the one call that regressed.',
    tasks: [
      { label: 'Read forensic' },
      { label: 'Pin the deploy' },
      { label: 'Fix with agent', agent: true },
    ],
    difficulty: 3,
    time: '~6 min',
    xp: 200,
    featured: true,
  },
  {
    id: 'phantom-500s',
    stack: 'python',
    stackLabel: 'Python',
    stackColor: '#ffd24a',
    severity: 'high',
    issueType: 'New error in a function',
    name: 'Phantom 500s',
    description:
      '`charge_order()` started throwing `KeyError` — but only for orders with a gift card. The stack trace lies. The inputs don\'t.',
    tasks: [
      { label: 'Read forensic' },
      { label: 'Spot the bad input' },
      { label: 'Fix with agent', agent: true },
    ],
    difficulty: 2,
    time: '~5 min',
    xp: 150,
  },
  {
    id: 'queue-drain',
    stack: 'node',
    stackLabel: 'Node.js · SQS',
    stackColor: '#7cc242',
    severity: 'high',
    issueType: 'Flow error · queue',
    name: "The Queue That Wouldn't Drain",
    description:
      'The `orders` queue is backing up. The consumer reports success while silently dropping messages. Find what it\'s swallowing.',
    tasks: [
      { label: 'Read forensic' },
      { label: 'Follow the flow' },
      { label: 'Fix with agent', agent: true },
    ],
    difficulty: 2,
    time: '~7 min',
    xp: 150,
  },
  {
    id: 'status-code-smoke',
    stack: 'python',
    stackLabel: 'Python',
    stackColor: '#ffd24a',
    severity: 'medium',
    issueType: 'Unexpected HTTP status',
    name: 'Status Code Smoke',
    description:
      '`GET /account` flips **200 → 403** for ~3% of users. Nothing is logged. The forensic knows exactly who, and why.',
    tasks: [
      { label: 'Read forensic' },
      { label: 'Segment the users' },
      { label: 'Fix with agent', agent: true },
    ],
    difficulty: 1,
    time: '~4 min',
    xp: 100,
  },
  {
    id: 'death-by-thousand-calls',
    stack: 'node',
    stackLabel: 'Node.js',
    stackColor: '#7cc242',
    severity: 'medium',
    issueType: 'SLO violation · N+1',
    name: 'Death by a Thousand Calls',
    description:
      'The `/orders` SLO is breached at P95. One endpoint makes **200 DB calls** where it should make one. A textbook N+1, hiding in plain sight.',
    tasks: [
      { label: 'Read forensic' },
      { label: 'Count the calls' },
      { label: 'Fix with agent', agent: true },
    ],
    difficulty: 2,
    time: '~5 min',
    xp: 120,
  },
  {
    id: 'regression-ghost',
    stack: 'python',
    stackLabel: 'Python',
    stackColor: '#ffd24a',
    severity: 'high',
    issueType: 'Post-deploy regression',
    name: 'The Regression Ghost',
    description:
      'Error rate crept up **0.2%/hr** after release `v2.31`. No single smoking gun — until you diff the behavior against the baseline.',
    tasks: [
      { label: 'Read forensic' },
      { label: 'Diff the baseline' },
      { label: 'Fix with agent', agent: true },
    ],
    difficulty: 3,
    time: '~6 min',
    xp: 180,
  },
];
