// Every editable content constant for the site. Edit the copy here.

/* eslint-disable */

export const MEDIUMS = {
  umbra: {
    title: 'UMBRA',
    year: 2026,
    medium: 'swift, webkit, cli + mcp',
  },
  sill: {
    title: 'SILL',
    year: 2025,
    medium: 'react, supabase, sensor + ml',
  },
  straits: {
    title: 'STRAITS',
    year: 2025,
    medium: 'ais, timescaledb, webgl',
  },
  bode: {
    title: 'BODE',
    year: 2026,
    medium: 'typescript, react, control theory',
  },
  hera: {
    title: 'HERA',
    year: 2026,
    medium: 'python, sqlite fts5 + vec, ollama',
  },
  iris: {
    title: 'IRIS',
    year: 2026,
    medium: 'python, slack socket mode, macos launchd',
  },
  liminal: {
    title: 'LIMINAL',
    year: 2026,
    medium: 'rust, swift, sqlite',
  },
  hephaestus: {
    title: 'HEPHAESTUS',
    year: 2026,
    medium: 'rust, git worktrees, macos sandboxing',
  },
  idiolect: {
    title: 'IDIOLECT',
    year: 2026,
    medium: 'python, mlx, qwen3 lora',
  },
};

export const ORDER = [
  'umbra',
  'straits',
  'hera',
  'hephaestus',
  'liminal',
  'idiolect',
  'sill',
  'iris',
  'bode',
];

// Optional per-photo captions, keyed by filename. Sparse on purpose — a
// photo with no entry here still shows its palette, dimensions and paired
// frame on the card verso, so there's no obligation to write all forty.
export const PHOTO_CAPTIONS: Record<string, string> = {};

export const ABOUT_TEXT = `Randy is a design oriented engineer studying at the University of British Columbia. Currently focused on making agents feel like real collaborators; the kind you'd actually want to work with. Open to roles starting winter 2027.`;

export const CONTACT = [
  { lab: 'EMAIL', val: 'randyren278@gmail.com', href: 'mailto:randyren278@gmail.com' },
  { lab: 'GITHUB', val: 'randyren278', href: 'https://github.com/randyren278' },
  { lab: 'LINKEDIN', val: '/in/randyren278', href: 'https://linkedin.com/in/randyren278' },
  { lab: 'LOCATION', val: 'VANCOUVER, BC, PT/GMT-8' },
];

const RESUME_VERSION = 'f13a48092e2c';

export const RESUME = {
  name: 'Randy Ren',
  summary:
    'Experience across agent systems, machine learning, infrastructure, and project delivery.',
  pdfHref: `/resume/Randy_Ren_Resume.pdf?v=${RESUME_VERSION}`,
  previewSrc: `/resume/Randy_Ren_Resume-preview.webp?v=${RESUME_VERSION}`,
  downloadHref: `/api/resume/download?v=${RESUME_VERSION}`,
  downloadName: 'Randy_Ren_Resume.pdf',
};

export const PLATE_DATA = {
  umbra: {
    title: 'Umbra',
    meta: [
      { lab: 'YEAR', val: '2026' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'AGENTS · BROWSER · MACOS' },
    ],
    links: [{ lab: 'CODE', href: 'https://github.com/randyren278/umbra' }],
    essay: [
      'A browser for agents that leaves my screen alone. Umbra keeps signed-in tabs alive between commands, so an agent can read a page, click through it, and come back later in the same session.',
      'I built it in Swift on native WebKit, with a command-line interface and MCP server sharing the same browser. It stays out of the way until I need to sign in or take over a page.',
    ],
  },
  sill: {
    title: 'Sill',
    meta: [
      { lab: 'YEAR', val: '2025' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'WEB · HARDWARE · ML' },
    ],
    links: [
      { lab: 'LIVE', href: 'https://pleasepleasepleasewater.me' },
      { lab: 'CODE', href: 'https://github.com/randyren278/sill' },
    ],
    essay: [
      "A dynamic and proactive app to track the status of my plants. I water, edit, and add them; everyone else gets a read-only view and can sign up for a single daily email that says what's thirsty. The stack is made up of the following: React and Vite on the front, Supabase for the data, and scheduled functions that assemble the digest and send it through Resend each morning.",
      "There's a feedback loop under the reminder. A humidity sensor on the sill sends readings to a Mac mini I keep running at home as a server, and a machine-learning model I trained on that history sets how often each plant actually needs water. The timing follows the room instead of a fixed schedule, so it shifts on its own when the air dries out or the days get longer.",
    ],
  },
  straits: {
    title: 'Straits',
    meta: [
      { lab: 'YEAR', val: '2025' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'DATA · GEO · WEB' },
    ],
    links: [
      { lab: 'LIVE', href: 'https://straits.randyren.org' },
      { lab: 'CODE', href: 'https://github.com/randyren278/straits' },
    ],
    essay: [
      'I built this during the 2026 Middle East tensions to follow oil tankers through the Persian Gulf, Strait of Hormuz, Red Sea, and Suez Canal. One dashboard: live vessel positions, sanctions flags, route anomalies. I posted it to Reddit when the news cycle picked up and peaked with a few thousand users. It ran for about a month before the always-on hosting got too expensive to justify. Rather than pull it down, I rebuilt it to run for almost nothing, and it is still live.',
      'The live feed comes from a Mac at home. Every ten minutes a launchd process fires to hold a socket open. It streams about ninety seconds of AIS, keeps the latest fix per vessel, writes it to the database, scores the anomalies, drops anything older than a week, and quits. Essentially turning my Mac into a server.',
    ],
  },
  bode: {
    title: 'Bode',
    meta: [
      { lab: 'YEAR', val: '2026' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'CONTROL THEORY · WEB' },
    ],
    links: [
      { lab: 'LIVE', href: 'https://bode.randyren.org' },
      { lab: 'CODE', href: 'https://github.com/randyren278/bodeplotapprox' },
    ],
    essay: [
      "I kept getting Bode plot asymptotic approximations wrong in Circuits II. The gain and phase sketches are mechanical once you see the pattern in a transfer function's poles and zeros, but I could not figure it out to save my life. So instead I built a program that does it for me.",
      "It started as a MATLAB script leaning on the Symbolic Math and Control System toolboxes, then I ported it line-for-line into a TypeScript and React app so anyone can open it in a browser. Now you can estimate bode plots to your heart's content!",
    ],
  },
  hera: {
    title: 'Hera',
    meta: [
      { lab: 'YEAR', val: '2026' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'AGENTS · MEMORY · RETRIEVAL' },
    ],
    links: [{ lab: 'CODE', href: 'https://github.com/randyren278/hera' }],
    essay: [
      'A second brain that reads itself back to you. Hera sits underneath every Claude Code session I run, in any directory. When I type a question the vault searches itself against the prompt and puts the three most relevant pages in front of the model before the answer starts. When the session ends it distills what we worked out back into pages, and flags anything that contradicts what it already believed instead of quietly overwriting it. I never file anything. It closes the loop end to end, agentically.',
      'The intelligence comes from a few things. Every page an answer cites gets recorded, so the vault learns which of its own pages are load-bearing; the ones that keep earning citations rise to the top of future searches and the ones that never do age out to an archive. Underneath is one SQLite file, keyword search and local embeddings fused into a single ranking, and plain Markdown on disk. Nothing leaves the machine.',
    ],
  },
  iris: {
    title: 'Iris',
    meta: [
      { lab: 'YEAR', val: '2026' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'AGENTS · SLACK · AUTOMATION' },
    ],
    links: [{ lab: 'CODE', href: 'https://github.com/randyren278/iris' }],
    essay: [
      "Iris is a private Slack DM to an assistant that runs on my Mac. It holds a normal conversation, does bounded read-only research when asked, and remembers only the claims I've explicitly confirmed. When a coding task comes up in plain English, it proposes the exact project and task, then waits for me to approve it in the same thread before anything starts.",
      "Everything runs local-first through launchd and Slack's Socket Mode, so there's no public endpoint to secure. The approval boundary is the whole point: the general agent can think and draft as much as it wants, but a session only spawns after I say go, in the thread where I said it.",
    ],
  },
  liminal: {
    title: 'Liminal',
    meta: [
      { lab: 'YEAR', val: '2026' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'SYSTEMS · SENSING · PRIVACY' },
    ],
    links: [{ lab: 'CODE', href: 'https://github.com/randyren278/liminal' }],
    essay: [
      "Liminal reads a Mac's camera, microphone, Wi-Fi structure, and Bluetooth proximity and turns them into derived observations: pose, not pixels; audio features, not recordings. Those observations feed a transparent occupancy belief and a readable memory timeline you can page through in the terminal.",
      "Raw video and audio never touch the ledger. Only what's derived from them gets written to SQLite. The sensing pipeline is Rust; the macOS camera and audio capture is Swift. Splitting it that way makes the line between 'sensor read' and 'derived fact' a real process boundary, not just a promise in the code.",
    ],
  },
  hephaestus: {
    title: 'Hephaestus',
    meta: [
      { lab: 'YEAR', val: '2026' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'AGENTS · EVALUATION · RUST' },
    ],
    links: [{ lab: 'CODE', href: 'https://github.com/randyren278/hephaestus' }],
    essay: [
      "Hephaestus treats an agent like a genome: every change is a candidate that has to earn its way past an incumbent inside a protected arena before it's promoted. An authority layer of executable rules decides what's even allowed to run, a ledger records every event as evidence, and the evaluator that scores a match is itself pinned and hashed so a candidate can't quietly change what counts as winning.",
      'Each evaluation runs both genomes through separately supervised processes in private, pinned Git worktrees with hard wall-clock and output limits, then returns only the aggregate the world is allowed to see. One Rust workspace, one crate per responsibility: authority and laws, the canonical event ledger, immutable genome identities, the daemon and CLI, and the sandboxed runtime.',
    ],
  },
  idiolect: {
    title: 'Idiolect',
    meta: [
      { lab: 'YEAR', val: '2026' },
      { lab: 'ROLE', val: 'EVERYTHING' },
      { lab: 'CLIENT', val: 'SELF' },
      { lab: 'DISCIPLINE', val: 'ML · FINE-TUNING · LOCAL-FIRST' },
    ],
    links: [{ lab: 'CODE', href: 'https://github.com/randyren278/idiolect' }],
    essay: [
      "Every text I've ever sent sits in a SQLite database on my Mac: 655,538 of them, going back to 2020. Idiolect pulls them out, turns them into a training corpus, and fine-tunes a model on the result: not a chatbot with a personality prompt bolted on, but a model that learned, from a quarter million examples, that I answer in 17 characters and almost never use a period.",
      "Extraction, the corpus, and evaluation all run locally through MLX. Training ran there too, until a full pass would have taken about fifty hours. The fine-tune itself now runs as a cloud job over a scrubbed corpus, and the weights come straight back. They're never published.",
    ],
  },
};
