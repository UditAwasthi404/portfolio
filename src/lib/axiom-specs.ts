import { allProjects, type EnrichedProject } from "./projects";

export interface AxiomSpec {
  slug: string;
  index: string;
  domain: "SYSTEMS" | "AI / ML" | "DISTRIBUTED" | "INTERFACE";
  equation: string;
  invariant: string;
  primitives: string[];
  bounds: [
    { param: string; value: string },
    { param: string; value: string },
    { param: string; value: string }
  ];
  topology: [string, string, string, string];
}

const SPECS_BY_SLUG: Record<string, Omit<AxiomSpec, "slug" | "index">> = {
  zynon: {
    domain: "DISTRIBUTED",
    equation: "Client(Web, Expo) ⇄ GraphQL/WS Gateway ⇄ FastAPI + Prisma ⇄ PostgreSQL + Redis",
    invariant: "Unified type-safe schema across web, mobile, and AI copilot surfaces inside a Turborepo monorepo.",
    primitives: ["Turborepo DAG", "JWT Refresh Rotation", "WebSocket Pub/Sub", "Prisma ORM"],
    bounds: [
      { param: "SURFACES", value: "4 Apps / 1 Repo" },
      { param: "STATE SYNC", value: "WS < 50ms" },
      { param: "RUNTIME", value: "Next 15 + FastAPI" },
    ],
    topology: ["Next.js / Expo", "API Gateway", "FastAPI AI Core", "Postgres + Redis"],
  },
  kairos: {
    domain: "AI / ML",
    equation: "Capture(Text, Voice, Image) → Embedding(R^d) → Vector Index → Context-Aware LLM Synthesis",
    invariant: "Transforms unstructured personal signals into a queryable semantic memory graph with proactive temporal recall.",
    primitives: ["Dense Vector Search", "Multimodal Ingestion", "Temporal Decay Scoring", "RAG Context Window"],
    bounds: [
      { param: "RETRIEVAL", value: "Top-K Cosine" },
      { param: "MODALITIES", value: "Text · Audio · Img" },
      { param: "STACK", value: "React + FastAPI" },
    ],
    topology: ["Multimodal Input", "Embedding Encoder", "Vector Store", "RAG Synthesis"],
  },
  livescope: {
    domain: "AI / ML",
    equation: "Webcam(FPS) + PCM(16kHz) → [OpenCV + Silero VAD + Whisper] → Llama-3.3-70B → TTS Stream",
    invariant: "Zero-button multimodal loop: voice barge-in interrupts synthesis within a single audio frame.",
    primitives: ["Silero VAD", "Faster-Whisper ASR", "Groq Llama-3.3-70B", "Async WebSocket Duplex"],
    bounds: [
      { param: "INFERENCE", value: "< 450ms E2E" },
      { param: "AUDIO", value: "16kHz PCM Duplex" },
      { param: "VISION", value: "Adaptive Frame Diff" },
    ],
    topology: ["AV Capture", "VAD + Frame Diff", "Whisper + Llama-70B", "Streaming TTS"],
  },
  tinyredis: {
    domain: "SYSTEMS",
    equation: "Socket(TCP:6379) → select() Event Loop → RESP2 State Machine → Dict<Key, Value + TTL>",
    invariant: "Single-threaded non-blocking I/O Multiplexing in C99 eliminates lock contention while guaranteeing O(1) key lookup.",
    primitives: ["POSIX select()/poll()", "RESP2 Zero-Copy Parser", "Open-Addressed Hash Table", "Min-Heap Active TTL"],
    bounds: [
      { param: "LOOKUP", value: "O(1) Amortized" },
      { param: "LANGUAGE", value: "ISO C99 / POSIX" },
      { param: "FOOTPRINT", value: "< 2 MB RSS" },
    ],
    topology: ["TCP Socket :6379", "I/O Multiplexer", "RESP2 Parser", "In-Memory Hash + TTL"],
  },
  "uno-multiplayer": {
    domain: "DISTRIBUTED",
    equation: "PlayerAction(Client) → Socket.io Room → Deterministic FSM(Server) → Delta Broadcast(Clients)",
    invariant: "Server-authoritative finite state machine prevents client-side deck inspection or illegal card transitions.",
    primitives: ["Authoritative FSM", "Socket.io Rooms", "Hidden-Hand Projection", "Turn Timer Interrupts"],
    bounds: [
      { param: "TICK SYNC", value: "< 25ms Delta" },
      { param: "AUTHORITY", value: "100% Server-Side" },
      { param: "PROTOCOL", value: "WebSocket Rooms" },
    ],
    topology: ["Client Intent", "Socket.io Room", "Rule Engine FSM", "Sanitized State"],
  },
  pylotix: {
    domain: "AI / ML",
    equation: "Python AST(Source) → Static CFG + Runtime Trace → LLM Diagnostic → Patch Proposal",
    invariant: "Combines deterministic AST control-flow analysis with LLM reasoning to isolate root causes without hallucinated line numbers.",
    primitives: ["Python ast.NodeVisitor", "Control Flow Graph", "Traceback Slicing", "Automated Diff Gen"],
    bounds: [
      { param: "PARSE", value: "Deterministic AST" },
      { param: "TARGET", value: "Python 3.10+" },
      { param: "OUTPUT", value: "Verified Patch" },
    ],
    topology: ["Source + Traceback", "AST / CFG Analyzer", "LLM Diagnostic", "Minimal Patch"],
  },
  skilltracker: {
    domain: "INTERFACE",
    equation: "SessionLog(Topic, Δt) → SQLite/Local DAG → Streak & Decay Calculus → Analytics View",
    invariant: "Quantifies deliberate engineering practice into mastery velocity curves and spaced-repetition intervals.",
    primitives: ["Time-Series Aggregation", "Mastery Decay Function", "Skill Dependency DAG", "Zero-Latency Local DB"],
    bounds: [
      { param: "STORAGE", value: "Local-First DB" },
      { param: "METRIC", value: "Velocity + Decay" },
      { param: "UI", value: "React + Charts" },
    ],
    topology: ["Practice Session", "Event Ledger", "Decay Engine", "Mastery Curve"],
  },
  "feedrank-ai": {
    domain: "AI / ML",
    equation: "Corpus(N) → Two-Tower Candidate Gen(k≪N) → Cross-Feature Scorer → Diversity Re-Ranker",
    invariant: "Two-stage funnel decouples O(N) vector recall from O(k) heavy neural scoring to hold p99 latency under 30ms.",
    primitives: ["ANN Candidate Recall", "Pointwise/Listwise LTR", "MMR Diversity Penalty", "Feature Store Cache"],
    bounds: [
      { param: "FUNNEL", value: "10k → 200 → 20" },
      { param: "LATENCY", value: "p99 < 30ms" },
      { param: "STACK", value: "Python + FastAPI" },
    ],
    topology: ["Candidate Pool", "ANN Vector Recall", "LTR Neural Scorer", "MMR Re-Ranker"],
  },
  "pgrkam-ai": {
    domain: "AI / ML",
    equation: "CitizenQuery(Punjabi/Hindi/EN) → Multilingual Embedding → Policy Vector DB → Grounded Answer",
    invariant: "Strict citation-bound RAG over official employment schemes prevents hallucinated eligibility rules.",
    primitives: ["Multilingual Embeddings", "Chunk Overlap Indexing", "Resume-to-Job Cosine", "Grounded Prompting"],
    bounds: [
      { param: "LANGUAGES", value: "EN · HI · PA" },
      { param: "RETRIEVAL", value: "Semantic + Lexical" },
      { param: "DOMAIN", value: "Public Portal AI" },
    ],
    topology: ["Multilingual Query", "Hybrid Retriever", "Policy Vector DB", "Grounded Response"],
  },
  "modular-auth": {
    domain: "DISTRIBUTED",
    equation: "Credentials/OAuth → Argon2id/PKCE → Short-Lived JWT(Access) + HttpOnly Rotation(Refresh)",
    invariant: "Refresh-token reuse detection immediately revokes the entire token family upon replay anomaly.",
    primitives: ["Argon2id Hashing", "Token Family Revocation", "RBAC Middleware", "OAuth2 PKCE"],
    bounds: [
      { param: "ACCESS TTL", value: "15m Stateless" },
      { param: "REFRESH", value: "Family Rotation" },
      { param: "COUPLING", value: "Drop-In Module" },
    ],
    topology: ["Auth Request", "Argon2id / PKCE", "Token Family Store", "RBAC Guard"],
  },
  "spotify-clone": {
    domain: "INTERFACE",
    equation: "AudioStream(ByteRange) → HTML5 AudioContext → Queue FSM(Shuffle, Repeat) → Synchronized UI",
    invariant: "Decoupled audio engine singleton maintains gapless playback across client route transitions.",
    primitives: ["Web Audio API", "Circular Doubly-Linked Queue", "Range Request Streaming", "Optimistic Playlist Sync"],
    bounds: [
      { param: "PLAYBACK", value: "Persistent Singleton" },
      { param: "QUEUE", value: "O(1) Skip/Prev" },
      { param: "UI", value: "60fps Seek Bar" },
    ],
    topology: ["Media CDN", "AudioContext Core", "Playlist Queue FSM", "Reactive Controls"],
  },
  "stackoverflow-clone": {
    domain: "DISTRIBUTED",
    equation: "Post(Markdown) + Vote(±1) → Transactional Reputation Ledger → Tag Inverted Index → Ranked Thread",
    invariant: "Idempotent composite-key vote constraints guarantee exact reputation invariants under concurrent upvotes.",
    primitives: ["Inverted Tag Index", "ACID Vote Ledger", "Markdown AST Sanitizer", "Hotness Score Decay"],
    bounds: [
      { param: "VOTING", value: "Idempotent ACID" },
      { param: "SEARCH", value: "Tag + Full-Text" },
      { param: "AUTH", value: "JWT + Reputation" },
    ],
    topology: ["Markdown Post", "Tag Indexer", "Vote Ledger", "Ranked Q&A Thread"],
  },
  "yt-clone": {
    domain: "DISTRIBUTED",
    equation: "Upload(MP4) → FFmpeg Transcode + Thumbnail → Mongo Aggregation Pipeline → Paginated Feed",
    invariant: "Cursor-based MongoDB aggregation pipelines join subscriber graphs and view counts without N+1 queries.",
    primitives: ["Multer + Cloud CDN", "Mongo $lookup Pipelines", "Cursor Pagination", "JWT Channel Guards"],
    bounds: [
      { param: "QUERIES", value: "Single-Pass $lookup" },
      { param: "MEDIA", value: "Chunked Upload" },
      { param: "STACK", value: "Node + MongoDB" },
    ],
    topology: ["Video Upload", "CDN Storage", "Mongo Aggregation", "Stream Player"],
  },
  "border-sentinel-3d": {
    domain: "AI / ML",
    equation: "SensorStream(Radar, Optical) → Threat Classifier → 3D Terrain Projection(Three.js) → Alert Dispatch",
    invariant: "Projects real-time perimeter anomaly vectors onto a 60fps 3D topographic mesh with sub-second alerting.",
    primitives: ["Three.js Heightmap", "Spatial Raycasting", "Anomaly Scoring", "WebSocket Telemetry"],
    bounds: [
      { param: "RENDER", value: "60 FPS WebGL" },
      { param: "RECOGNITION", value: "TechExpo Finalist" },
      { param: "TELEMETRY", value: "Real-Time Stream" },
    ],
    topology: ["Perimeter Sensors", "Anomaly Classifier", "3D Terrain Mesh", "Command Alert"],
  },
  notelyte: {
    domain: "INTERFACE",
    equation: "Keystroke(Block) → Local AST Mutation → Debounced Diff Sync → Instant Command Palette(⌘K)",
    invariant: "Zero-spinner local-first mutations keep typing latency under 4ms regardless of network state.",
    primitives: ["Block Document AST", "Optimistic Local Cache", "Fuzzy Command Index", "Keyboard-First Navigation"],
    bounds: [
      { param: "INPUT LAG", value: "< 4ms Local" },
      { param: "SEARCH", value: "Instant Fuzzy ⌘K" },
      { param: "SYNC", value: "Background Diff" },
    ],
    topology: ["Keystroke Event", "Block AST", "Local Cache", "Background Sync"],
  },
  vibecode: {
    domain: "INTERFACE",
    equation: "EditorBuffer(Monaco) → Language Server / AI Prompt → Sandboxed Execution → Live Preview",
    invariant: "Unifies code editing, AI inline synthesis, and execution feedback inside a single browser viewport.",
    primitives: ["AST Syntax Highlight", "Inline Diff Streaming", "Sandboxed Runner", "Split-Pane Layout"],
    bounds: [
      { param: "EDITOR", value: "Multi-Buffer AST" },
      { param: "AI LOOP", value: "Streaming Diff" },
      { param: "RUNTIME", value: "Browser Sandbox" },
    ],
    topology: ["Code Buffer", "AI Diff Engine", "Sandbox Runner", "Live Output"],
  },
  "todo-desktop": {
    domain: "SYSTEMS",
    equation: "GlobalHotkey(OS) → Native Window IPC → SQLite/JSON Persistence → Sub-10ms Task Commit",
    invariant: "Eliminates browser tab overhead via a lightweight native desktop process with OS-level keyboard hooks.",
    primitives: ["OS Global Shortcut", "IPC Bridge", "Atomic File Write", "Zero-Dependency UI"],
    bounds: [
      { param: "STARTUP", value: "< 80ms Cold" },
      { param: "MEMORY", value: "Minimal Native" },
      { param: "PERSIST", value: "Atomic Local" },
    ],
    topology: ["OS Hotkey", "IPC Channel", "Task State Machine", "Atomic Disk Sync"],
  },
  "the-archive": {
    domain: "INTERFACE",
    equation: "ProjectCorpus(16) × ThemeEngine(Tsushima, Batman, Axiom) → WebGL + Swiss Typography",
    invariant: "One canonical engineering dataset rendered through three orthogonal aesthetic and spatial paradigms.",
    primitives: ["Next.js 16 App Router", "Three.js Procedural 3D", "Multi-Paradigm Context", "Static SSG (58 Routes)"],
    bounds: [
      { param: "PARADIGMS", value: "3 Complete Realms" },
      { param: "ROUTES", value: "58 Static SSG" },
      { param: "ENGINE", value: "React 19 + R3F" },
    ],
    topology: ["Canonical Data", "Realm State Engine", "WebGL / Vector Layer", "58 SSG Routes"],
  },
  "communication-coach-ai": {
    domain: "AI / ML",
    equation: "Speech/YouTube(Transcript) → Prosody & Rhetoric Parser → OpenAI Evaluation → Targeted Drills",
    invariant: "Decomposes spoken explanations into measurable filler-word density, pacing variance, and structural clarity.",
    primitives: ["Transcript Segmentation", "Filler-Word Regex + LLM", "Rhetorical Scoring", "Next 15 Server Actions"],
    bounds: [
      { param: "METRICS", value: "WPM · Clarity · Tone" },
      { param: "INGEST", value: "Voice + YouTube" },
      { param: "STACK", value: "Next 15 + OpenAI" },
    ],
    topology: ["Speech / Video", "Transcript Parser", "Rhetoric Evaluator", "Coaching Drills"],
  },
  "distributed-task-queue": {
    domain: "SYSTEMS",
    equation: "Producer(Job) → Redis Priority ZSET → Worker Pool(BRPOPLPUSH) → Exponential Backoff / DLQ",
    invariant: "At-least-once execution guaranteed via atomic visibility timeouts and dead-letter queue isolation.",
    primitives: ["Redis Atomic Lists/ZSET", "Exponential Jitter Backoff", "Dead-Letter Queue (DLQ)", "Worker Heartbeat Monitor"],
    bounds: [
      { param: "GUARANTEE", value: "At-Least-Once" },
      { param: "RETRY", value: "2^n + Jitter → DLQ" },
      { param: "BROKER", value: "Redis + Python" },
    ],
    topology: ["Job Producer", "Redis Priority ZSET", "Worker Pool", "Commit / DLQ"],
  },
};

export function getAxiomSpec(project: EnrichedProject, idx = 0): AxiomSpec {
  const found = SPECS_BY_SLUG[project.slug];
  if (found) {
    return {
      slug: project.slug,
      index: String(idx + 1).padStart(2, "0"),
      ...found,
    };
  }
  return {
    slug: project.slug,
    index: String(idx + 1).padStart(2, "0"),
    domain: "SYSTEMS",
    equation: `Input(${project.stack[0] || "Source"}) → Core(${project.title}) → Output(Production)`,
    invariant: project.tagline,
    primitives: project.stack.slice(0, 4),
    bounds: [
      { param: "YEAR", value: project.year },
      { param: "STATUS", value: project.status.toUpperCase() },
      { param: "STACK", value: `${project.stack.length} Modules` },
    ],
    topology: [
      project.stack[0] || "Ingestion",
      project.stack[1] || "Core Engine",
      project.stack[2] || "Persistence",
      "Client Output",
    ],
  };
}

export const allAxiomProjects = allProjects.map((p, idx) => ({
  project: p,
  spec: getAxiomSpec(p, idx),
}));
