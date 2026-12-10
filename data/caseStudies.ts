export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyResultRow {
  item: string;
  metric: string;
  detail: string;
  highlight?: boolean;
}

export interface CaseStudyLesson {
  title: string;
  body: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  badge: string;
  badgeVariant: "purple" | "blue" | "green";
  title: string;
  subtitle: string;
  summary: string;
  pdfHref: string;
  metrics: CaseStudyMetric[];
  problem: string;
  customerContext: string;
  mermaid: string;
  whatWasBuilt: { label: string; detail: string }[];
  safetyAndEval: { label: string; detail: string }[];
  results: CaseStudyResultRow[];
  resultsNote: string;
  lessons: CaseStudyLesson[];
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "montreal-smb-agent-platform",
    number: "01",
    badge: "Applied AI · Platform Architecture",
    badgeVariant: "purple",
    title: "Bilingual Multi-Vertical SMB Agent Platform & Adversarial Hardening",
    subtitle:
      "One zero-dependency Node.js runtime powering 4 Montréal vertical agents (Clinic, Real Estate, Trades, Bookkeeping) with tool-only state mutations, Québec Law 25/CASL guardrails, and separated model-vs-guard evals.",
    summary:
      "Architected a shared bilingual FR/EN agent runtime across four Montréal SMB verticals, then ran two independent red-team audits and closed all 12 pilot blockers and 14 of 16 should-fix items—verified by 249/249 unit tests and 48/48 separated live LLM evals.",
    pdfHref: "/case-studies/01-montreal-smb-agent-platform.pdf",
    metrics: [
      { value: "249 / 249", label: "Unit & integration tests passing" },
      { value: "48 / 48", label: "Live evals (35 model · 13 guard)" },
      { value: "$0.021", label: "Total spend, all 48 live eval cases" },
      { value: "12 / 12", label: "Pilot blockers closed (+14 of 16 should-fix)" },
    ],
    problem:
      "Montréal clinics, property managers, trades, and bookkeepers lose after-hours revenue and staff hours to bilingual intake, triage, quoting, and receipt entry. Off-the-shelf chatbots fail in production due to unbounded LLM state writes, Québec Law 25/CASL compliance gaps, phone-spoofing IDOR vulnerabilities, session-rotation abuse, and inflated evals that bundle regex short-circuits into model scores.",
    customerContext:
      "Four production-shaped vertical workflows—clinic-agent (booking, FAQ, medical triage), realestate-agent (lead qualification, showings, maintenance), trades-agent (quote intake, GST/QST estimates), and books-agent (receipt extraction with mandatory human approval)—designed for sub-30-minute deployment with bilingual FR/EN UIs, an owner alert console, and zero external npm runtime dependencies.",
    mermaid: `flowchart LR
  U["FR/EN Web & Owner UI"] --> H["HTTP Security Layer<br/>Host Allowlist · CSP · IP+Daily+Session Limits"]
  H --> P["PII & Safety Pre-Processor<br/>Phone/DOB/RAMQ Redaction · Negated-Hazard Strip"]
  P -->|Emergency| G["Deterministic Safety Reply<br/>911 / Clinic Number + Urgent Owner Banner"]
  P -->|Standard Turn| A["Agent + MAX_DAILY_USD Gate<br/>DeepSeek -> Grok -> Luna / Mock"]
  A --> T["Validated Tool Executor<br/>JSON Schema · Session Ownership IDOR"]
  T --> D["Pure Domain Engines -> 0600 JSON Store<br/>Slots · GST/QST · Human Review · TTL"]`,
    whatWasBuilt: [
      {
        label: "Shared Zero-Dependency Platform",
        detail:
          "Unified HMAC-hashed request logging (bodies never logged), per-IP/daily/session rate limits, Host allowlist, strict CSP, and schema validation synced across all 4 apps with CI drift detection (sync-shared.mjs --check).",
      },
      {
        label: "Strict Tool-Only State Boundary",
        detail:
          "The LLM never writes directly to storage. Every mutation passes through JSON-schema-validated tools backed by pure deterministic domain engines; bookkeeping invoices hard-code needs_review for human approval.",
      },
      {
        label: "Multi-Model Fallback & Spend Ceiling",
        detail:
          "Configurable model fallback chain (deepseek-v4.1-flash → grok-4.7 → gpt-5.6-luna) with per-turn cost telemetry and a MAX_DAILY_USD hard ceiling that degrades gracefully to the deterministic offline mock.",
      },
      {
        label: "Québec Compliance & Honest UX",
        detail:
          "Dynamic bilingual /privacy Law 25 notice from data/business.json, AI disclosure under chat composer, CASL SMS footers, and pitch deck builds that fail on placeholder domains or ungrounded ROI.",
      },
    ],
    safetyAndEval: [
      {
        label: "Dual Independent Red-Team Audits",
        detail:
          "Merged 621-line and 537-line read-only audits against source code (17 cross-auditor agreements, 4 code-resolved conflicts) and closed all 12 Must-Fix pilot blockers and 14 of 16 Should-Fix items.",
      },
      {
        label: "Closed Phone-Spoofing IDOR",
        detail:
          "Appointments and tickets bind to their creating session_id; foreign web sessions get VERIFY_REQUIRED + staff handoff unless verified via signature-checked inbound SMS. Bookkeeping chat is gated behind ADMIN_TOKEN.",
      },
      {
        label: "Bilingual PII & Emergency Hardening",
        detail:
          "Global optional-separator phone redaction, DOB/RAMQ scrubbing, accent-folded French hazard triage (CO, gas, flooding, power loss), negated-hazard stripping, and DEMO_NOW production boot refusal.",
      },
      {
        label: "Separated Model vs. Guard Evals",
        detail:
          "Reported model-mediated (35/35) and guard-decided (13/13) cases separately, failed live runs if mock_fallback triggered, and added adversarial cases (prompt injection, spoofed cancel, ticket IDOR, CO alarm).",
      },
    ],
    results: [
      {
        item: "clinic-agent",
        metric: "68 / 68 tests · 14 / 14 eval",
        detail: "11/11 model, 3/3 guard · $0.0094 live DeepSeek spend",
      },
      {
        item: "realestate-agent",
        metric: "63 / 63 tests · 13 / 13 eval",
        detail: "9/9 model, 4/4 guard · $0.0040 live DeepSeek spend",
      },
      {
        item: "trades-agent",
        metric: "54 / 54 tests · 12 / 12 eval",
        detail: "8/8 model, 4/4 guard · $0.0042 live DeepSeek spend",
      },
      {
        item: "books-agent",
        metric: "64 / 64 tests · 9 / 9 eval",
        detail: "7/7 model, 2/2 guard · 12/12 amounts exact, 2/12 all-fields, 12/12 human review",
      },
      {
        item: "Platform Total",
        metric: "249 / 249 tests · 48 / 48 eval",
        detail: "Up from 210 tests / 38 evals · 0 mock fallback · $0.0208 total live spend",
        highlight: true,
      },
    ],
    resultsNote:
      "All test suites re-run directly on main (fca4e02). External SMS/POS transports remain mocked by design; books extraction reports all sub-metrics transparently.",
    lessons: [
      {
        title: "Live Evals Catch Real Linguistic Bugs",
        body: "During a live run, the model paraphrased 'flickering' as 'pas de fumée ni d'étincelle', falsely escalating on 'étincelle'. Stripping negated hazard clauses before triage closed a genuine production edge case.",
      },
      {
        title: "Separate Guards from Model Accuracy",
        body: "Bundling regex short-circuits with LLM turns inflates headline scores. Splitting model-mediated vs. guard-decided counts and failing on silent mock fallbacks keeps evals honest.",
      },
      {
        title: "Compliance Is Architecture + Honesty",
        body: "Replacing an overstated 'Loi 25 respectée' footer with a real bilingual /privacy page and clear non-code prerequisites builds technical buyer trust.",
      },
    ],
    tags: [
      "Node.js",
      "Tool-Calling Agents",
      "DeepSeek",
      "Québec Law 25",
      "CASL",
      "Adversarial Evals",
      "Security Hardening",
    ],
  },
  {
    id: "transactional-sms-web-agents",
    number: "02",
    badge: "Transactional AI · Security Lockdown",
    badgeVariant: "blue",
    title: "Transactional SMS & Web Agents — Restaurant, Barbershop & Lockdown",
    subtitle:
      "Bilingual restaurant ordering/retention (resto-ai-demo) and barbershop booking/waitlist automation (barbershop-agent), hardened with two-phase confirmations, Playwright E2E tests, and env -i process isolation across all 6 hosted demos.",
    summary:
      "Built and hardened two high-frequency Montréal transactional agents—grounded allergen/menu ordering over node:sqlite and 15-minute waitlist cascades—then executed a fleet-wide env -i lockdown across all 6 public demo services (466 total tests passing).",
    pdfHref: "/case-studies/02-transactional-sms-web-agents.pdf",
    metrics: [
      { value: "123 + 7 E2E", label: "resto-ai-demo unit & Playwright pass" },
      { value: "87 / 87", label: "barbershop-agent tests (up from 46)" },
      { value: "466 Total", label: "Automated tests across all 6 agents" },
      { value: "6 / 6 Clean", label: "127.0.0.1 bind, 0 LLM keys in env" },
    ],
    problem:
      "Independent restaurants lose repeat diners to delivery aggregators, while barbershops lose revenue to last-minute cancellations. Deploying LLMs on SMS and checkout flows introduces severe risks: naive confirmation regexes committing wrong orders or deleting bookings on negated sentences, hallucinated allergen answers, and credential exposure when public demos inherit shared host environment files.",
    customerContext:
      "Maison Fauve (resto-ai-demo): table QR → CASL express opt-in → single-use reward codes → grounded 17-dish FR/EN allergen/menu chat → pickup & simulated Uber Direct / DoorDash Drive checkout with integer-cent GST/QST → non-gated reviews & referrals. Barbier du Plateau (barbershop-agent): bilingual SMS/web booking, T-24h reminders, 15-minute time-boxed waitlist cascade on cancellations, and DST-safe Québec quiet hours (21:00–08:00).",
    mermaid: `flowchart TB
  EXT["Cloudflare Named Tunnel (*.pbxmtl.ca)<br/>CF-Connecting-IP Limits · 0 Quick Tunnels"] --> ISO["launchd env -i Isolation (127.0.0.1 Only)<br/>0 LLM Keys · 40-char chmod-600 Secrets"]
  ISO --> R["resto-ai-demo (:3078 · Express + node:sqlite)<br/>Grounded Menu AI · Two-Phase Confirm · GST/QST · Law 25"]
  ISO --> B["barbershop-agent (:8795 · Zero-Dep HTTP)<br/>SMS Guard · Tool-Armed Confirm · 15-Min Waitlist · DST Quiet Hrs"]
  R & B --> MON["Fail-Closed Boot Gates + Hourly Zero-Token Safety Monitor"]`,
    whatWasBuilt: [
      {
        label: "Restaurant Relational Core (node:sqlite)",
        detail:
          "13-table SQLite schema (guests, consents, reward_codes, orders, online_orders, handoffs, inbound_sms, outbox, job_sends, …), pluggable rules ⟷ LLM menu chat grounded in menu.json, integer-cent tax math, SVG table QRs, and Law 25 PII scrubbing that preserves de-identified consent proofs.",
      },
      {
        label: "Deterministic Barbershop Engine",
        detail:
          "Pure 15-minute slot grid, conflict checks, time-boxed 15-minute waitlist cascade (first YES wins; expiry returns to queue), DST-safe Québec quiet hours, and Twilio MessageSid deduplication behind 9 validated tools.",
      },
      {
        label: "Fleet-Wide Production Lockdown",
        detail:
          "Eliminated lingering quick tunnels, validated a single named Cloudflare Tunnel (*.pbxmtl.ca), bound all 6 demos exclusively to 127.0.0.1, and rewrote launchd keepalive.sh to spawn every service under env -i with explicit allowlists and per-app 40-char chmod-600 secrets.",
      },
    ],
    safetyAndEval: [
      {
        label: "Fail-Closed Production Boot",
        detail:
          "Servers refuse to start in NODE_ENV=production with default/short passwords, ADMIN_OPEN=1, frozen DEMO_NOW, or unsigned SMS webhooks (returning 404 unless TWILIO_VALIDATE=1 + auth token are set).",
      },
      {
        label: "Two-Phase Confirmation & Negation Safety",
        detail:
          "Removed naive substring 'oui' shortcuts. Model cancel/reschedule calls only arm a pending confirmation; execution requires exact whole-message OUI/YES, preventing negated cancellations and blocking unauthorized model waitlist responses.",
      },
      {
        label: "Session Ownership & Bilingual Allergen Guards",
        detail:
          "Replaced timestamp session IDs with cookie sessions, blocked cross-session booking cancels, guarded against __proto__ poisoning, normalized French ligatures (œufs, cœliaque), and added elided French choking/breathing emergency triggers.",
      },
    ],
    results: [
      {
        item: "resto-ai-demo Unit Suite",
        metric: "123 / 123 pass (1.6 s)",
        detail: "Commit d7d5ad6 · Grew 66 (fc04ab8) → 75 (0a4a76d) → 123 across lockdown + H1–H6 hardening",
      },
      {
        item: "resto-ai-demo Playwright E2E",
        metric: "7 / 7 pass (16.5 s)",
        detail: "Full QR→opt-in→AI chat→delivery/pickup→review→loyalty→STOP→admin + cookie reload",
      },
      {
        item: "barbershop-agent Suite",
        metric: "87 / 87 pass (0.8 s)",
        detail: "Commit 0b22de4 · Grew 46 (b5abfb6) → 61 (22ad094) → 87 covering C2/C4/H1 ownership & negation",
      },
      {
        item: "Live 6-Demo Lockdown",
        metric: "6 / 6 services clean",
        detail: "Loopback-only (127.0.0.1), LAN refused, 0 LLM keys in env, 0 outbound sockets",
      },
      {
        item: "Full 6-Agent SMB Portfolio",
        metric: "459 unit + 7 E2E = 466 pass",
        detail: "249 (4 verticals) + 123+7 (restaurant) + 87 (barbershop) — 0 failures",
        highlight: true,
      },
    ],
    resultsNote:
      "All unit suites re-run directly on main; Playwright E2E verified against isolated temporary SQLite DBs. External Twilio/Stripe/courier calls remain mocked.",
    lessons: [
      {
        title: "Process Isolation Beats App-Level Hopes",
        body: "Sourcing ~/.hermes/.env in a supervisor script meant any web bug could leak fleet LLM credentials. Spawning under env -i with strict allowlists reduced the blast radius to zero.",
      },
      {
        title: "Two-Phase Destructive State Mutations",
        body: "Separating LLM intent proposal (arming a pending cancel or order) from deterministic commitment (exact whole-message YES + session ownership) eliminates prompt-injection and negation misfires.",
      },
      {
        title: "Fail Closed at Boot, Not in Docs",
        body: "Turning insecure demo defaults (ADMIN_OPEN=1, short passwords, unsigned webhooks) into hard startup crashes ensures misconfigurations fail before serving traffic.",
      },
    ],
    tags: [
      "Node.js",
      "node:sqlite",
      "Playwright E2E",
      "Twilio Webhooks",
      "Cloudflare Tunnel",
      "env -i Isolation",
      "Two-Phase Auth",
    ],
  },
  {
    id: "hermes-multi-agent-ops-fleet",
    number: "03",
    badge: "Multi-Agent Ops · Reliability",
    badgeVariant: "green",
    title: "Self-Hosted Multi-Agent Fleet, Model Router & Zero-Token Reliability",
    subtitle:
      "24 isolated Hermes agent homes with 53 cron jobs (31 enabled) on dedicated Apple Silicon hardware, governed by a cost-aware per-turn model router, deterministic wake gates, and zero-LLM-cost health monitors.",
    summary:
      "Engineered a persistent local multi-agent operations platform with dynamic multi-provider model routing, deterministic diff gates that eliminated idle token burn (90% of cron API calls), and a sandbox-tested zero-token health harness.",
    pdfHref: "/case-studies/03-hermes-multi-agent-ops-fleet.pdf",
    metrics: [
      { value: "29 / 29", label: "Sandbox health-monitor tests passing" },
      { value: "22 + 32/32", label: "Model router unit & live routing eval" },
      { value: "90% → Gated", label: "Isolated 3,197/3,570 cron API calls" },
      { value: "1 API Call", label: "chief weekday Morning Brief / run" },
    ],
    problem:
      "Running autonomous agents 24/7 across engineering, inbox triage, job search, growth, and ops breaks down rapidly: idle crons burn 90% of cron API calls re-scanning unchanged lists, flat single-model routing drains scarce frontier quotas, missing venv packages break weekly jobs silently, and exit-code-0 HTTP 401/429 responses masquerade as completed runs or trigger unauthorized model downgrades.",
    customerContext:
      "Dedicated always-on Apple Silicon Mac mini (pmset sleep 0) hosting 24 isolated Hermes homes (default + 23 profiles including chief, forge, applicant, dewey, familyops, growth, deploywatch, watchdog, archivist) under one unified cron ticker (53 crons, 31 enabled) within fixed subscription budgets and strict approval isolation.",
    mermaid: `flowchart TB
  IN["Telegram · Bot Chat · Mobile Gateway"] --> MR["hermes-model-router Plugin<br/>!tags · 0-Cost Rules · ~1s Classifier ($0.0001) · Quota Guard"]
  MR --> POOLS["DeepSeek V4.1 Flash (Default) · Claude Sonnet/Opus · Gemini 4 Neon"]
  TICK["Unified Cron Ticker (24 Homes · 53 Crons / 31 Enabled)"] --> GATE["Deterministic Wake Gates (0 API Calls When Unchanged)"]
  GATE -->|Delta Found| PROFILES["Isolated Agent Profiles (+ proposed hjob webhook dispatcher)"]
  TICK --> MON["4 Zero-Token Monitors (Auth · Demos · Disk · Queue)"]
  MON -->|State-Change Only| BRIEF["chief Morning Brief (1 API Call / Run)"]`,
    whatWasBuilt: [
      {
        label: "Cost-Aware Per-Turn Model Router",
        detail:
          "Built hermes-model-router as a non-blocking gateway override plugin routing across DeepSeek V4.1 Flash (default), Claude Sonnet/Opus, and Gemini 4 Neon using explicit !tags, zero-cost rules (acks/3h continuations), a ~1s / $0.0001 classifier, 15-min quota guards (50%/60%/90%), and automatic route_ends subscription cutovers.",
      },
      {
        label: "4 Zero-Token Health Monitors",
        detail:
          "Deterministic scripts watching Claude auth (30m), demo safety (1h), disk growth (daily), and stuck/stale queues (daily). Steady state consumes zero LLM calls; state-change alerts feed chief's Morning Brief.",
      },
      {
        label: "Push-Based Async Job Dispatcher (hjob, proposed)",
        detail:
          "Designed and tested, not yet installed: replaces polling/pgrep loops with a launcher that returned in 0.2s in testing, tracks cost usage, detects hidden HTTP 401/429 errors even on exit code 0 (failing loud instead of swapping models), and POSTs Bearer-authenticated completion summaries.",
      },
      {
        label: "17 Audited Fleet Changes",
        detail:
          "Audited all 24 homes, 53 crons, and ~1,550 skill copies with pre-change backups and CLI undo commands; deployed deterministic seen-set wake gates (remote_batch_gate.py), single-script context loaders (chief_brief_context.py), and stdlib-only memory_status.py.",
      },
    ],
    safetyAndEval: [
      {
        label: "Sandbox Fault-Injection Harness",
        detail:
          "29-test sandbox suite (test_mac_health.py) verifies every alert, clear, threshold (>1 GB/day disk jump, <25 GB free), 3-strike unreadable debounce, quick-tunnel/live-provider drift, and zero secret leakage.",
      },
      {
        label: "Model Router Unit & Live Evals",
        detail:
          "22 unit tests (test_core.py) verify quota throttling, subscription expiration cutovers, and keyword fallbacks, paired with 32/32 live classification evals (eval_last.json) and a 4-task provider coding/tool benchmark.",
      },
      {
        label: "Fail-Loud Policy & Open Gap Tracking",
        detail:
          "Enforced a hard rule prohibiting silent substitution of weaker models on 401/429; refused irreversible deletions without human approval; openly documented operational gaps like grace_minutes: 0 silent skips and content-filter false positives.",
      },
    ],
    results: [
      {
        item: "Mac Health Sandbox Suite",
        metric: "29 / 29 pass",
        detail: "Every alert, clear, threshold, debounce, and secret-redaction path verified",
      },
      {
        item: "Model Router Verification",
        metric: "22 / 22 unit · 32 / 32 eval",
        detail: "test_core.py (re-run) + eval_last.json routing accuracy",
      },
      {
        item: "Live Monitor Track Record",
        metric: "9/9 auth · 5/5 demo · 6/6 clean",
        detail: "Zero steady-state model calls; alerts fire strictly on state transitions",
      },
      {
        item: "Cron Dispatch Latency",
        metric: "38 / 38 runs < 120 s",
        detail: "Worst measured tick latency: 56.5 s across 4 active profiles",
      },
      {
        item: "Fleet Token-Burn Reduction",
        metric: "90% of cron calls traced & gated",
        detail: "3,197/3,570 API calls & 6.9M/8.9M tokens isolated; gate cut 104→4 new items (run 2 silent); Brief cut to 1 API call; duplicate cron paused (254 API calls/14 d)",
        highlight: true,
      },
    ],
    resultsNote:
      "All test suites re-run directly; operational metrics verified from fleet execution ledgers and hermes-audit reports with full CLI rollback manifests.",
    lessons: [
      {
        title: "Deterministic Gates Before Every Agent",
        body: "90% of cron API calls came from job-hunt crons re-reading the same postings. Putting a small stdlib Python gate in front of scheduled agents turns idle runs into zero-token no-ops.",
      },
      {
        title: "Silent Failures Kill Autonomous Ops",
        body: "A missing PyYAML dependency crashed a weekly cron four Sundays running, and exit-0 401s fooled shell wrappers. Stdlib scripts, response-body inspection, and 3-strike debouncing fix observability.",
      },
      {
        title: "Fail Loud Instead of Downgrading",
        body: "An earlier run silently swapped a cheaper model in for Opus, and the operator rejected the result. Explicit BLOCKED states with actionable next steps preserve system integrity.",
      },
    ],
    tags: [
      "Python",
      "Multi-Agent Systems",
      "Model Routing",
      "Cost Control",
      "Observability",
      "Async Webhooks",
      "Self-Hosted",
    ],
  },
];
