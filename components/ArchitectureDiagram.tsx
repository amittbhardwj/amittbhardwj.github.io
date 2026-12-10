"use client";

interface ArchitectureDiagramProps {
  id: string;
}

export default function ArchitectureDiagram({ id }: ArchitectureDiagramProps) {
  if (id === "montreal-smb-agent-platform") {
    return (
      <svg
        viewBox="0 0 760 162"
        className="w-full h-auto block"
        role="img"
        aria-label="Architecture diagram for the Montreal multi-vertical SMB agent platform"
      >
        <defs>
          <marker
            id="d-arr1"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" />
          </marker>
          <marker
            id="d-arrRed"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <rect x="4" y="10" width="124" height="56" rx="8" fill="rgba(37,99,235,0.16)" stroke="#60a5fa" strokeWidth="1.2" />
        <text x="66" y="29" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#e2e8f0">FR/EN Web &amp; Owner UI</text>
        <text x="66" y="43" textAnchor="middle" fontSize="7.6" fill="#94a3b8">Clinic · Real Estate</text>
        <text x="66" y="55" textAnchor="middle" fontSize="7.6" fill="#94a3b8">Trades · Bookkeeping</text>

        <line x1="128" y1="38" x2="148" y2="38" stroke="#a78bfa" strokeWidth="1.4" markerEnd="url(#d-arr1)" />

        <rect x="150" y="10" width="136" height="56" rx="8" fill="rgba(124,58,237,0.18)" stroke="#a78bfa" strokeWidth="1.2" />
        <text x="218" y="29" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#e2e8f0">HTTP Security Layer</text>
        <text x="218" y="43" textAnchor="middle" fontSize="7.5" fill="#cbd5e1">Host Allowlist · CSP · 32c Token</text>
        <text x="218" y="55" textAnchor="middle" fontSize="7.5" fill="#94a3b8">IP + Daily + Session Rate Limit</text>

        <line x1="286" y1="38" x2="306" y2="38" stroke="#a78bfa" strokeWidth="1.4" markerEnd="url(#d-arr1)" />

        <rect x="308" y="10" width="142" height="56" rx="8" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="379" y="29" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fef3c7">PII &amp; Safety Guard</text>
        <text x="379" y="43" textAnchor="middle" fontSize="7.5" fill="#fde68a">Phone / DOB / RAMQ Scrub</text>
        <text x="379" y="55" textAnchor="middle" fontSize="7.5" fill="#fcd34d">Accent-Folded Triage + Negation</text>

        <line x1="450" y1="38" x2="472" y2="38" stroke="#a78bfa" strokeWidth="1.4" markerEnd="url(#d-arr1)" />

        <rect x="474" y="10" width="140" height="56" rx="8" fill="rgba(124,58,237,0.18)" stroke="#a78bfa" strokeWidth="1.2" />
        <text x="544" y="29" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#e2e8f0">Agent + Budget Gate</text>
        <text x="544" y="43" textAnchor="middle" fontSize="7.5" fill="#cbd5e1">MAX_DAILY_USD Cap</text>
        <text x="544" y="55" textAnchor="middle" fontSize="7.5" fill="#94a3b8">DeepSeek → Grok → Luna / Mock</text>

        <line x1="614" y1="38" x2="634" y2="38" stroke="#a78bfa" strokeWidth="1.4" markerEnd="url(#d-arr1)" />

        <rect x="636" y="10" width="120" height="56" rx="8" fill="rgba(16,185,129,0.15)" stroke="#34d399" strokeWidth="1.2" />
        <text x="696" y="29" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#d1fae5">Tool Executor</text>
        <text x="696" y="43" textAnchor="middle" fontSize="7.5" fill="#a7f3d0">JSON Schema Validated</text>
        <text x="696" y="55" textAnchor="middle" fontSize="7.5" fill="#6ee7b7">Session Ownership IDOR</text>

        <line x1="379" y1="66" x2="379" y2="98" stroke="#f87171" strokeWidth="1.3" strokeDasharray="4,2" markerEnd="url(#d-arrRed)" />
        <text x="386" y="85" fontSize="7.3" fontWeight="600" fill="#f87171">Emergency Bypass</text>

        <rect x="278" y="100" width="198" height="50" rx="8" fill="rgba(239,68,68,0.14)" stroke="#f87171" strokeWidth="1.2" />
        <text x="377" y="119" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fecaca">Deterministic Safety Reply</text>
        <text x="377" y="133" textAnchor="middle" fontSize="7.5" fill="#fca5a5">911 / Clinic Number + Urgent Owner Banner</text>

        <line x1="696" y1="66" x2="696" y2="98" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#d-arr1)" />

        <rect x="504" y="100" width="252" height="50" rx="8" fill="rgba(16,185,129,0.15)" stroke="#34d399" strokeWidth="1.2" />
        <text x="630" y="119" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#d1fae5">Pure Domain Engines → 0600 JSON Store</text>
        <text x="630" y="133" textAnchor="middle" fontSize="7.5" fill="#a7f3d0">Slots · GST/QST · Human Review · Retention TTL · Ledger</text>

        <rect x="4" y="100" width="246" height="50" rx="8" fill="rgba(37,99,235,0.16)" stroke="#60a5fa" strokeWidth="1.2" />
        <text x="127" y="119" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#dbeafe">Owner Console &amp; /privacy (Law 25)</text>
        <text x="127" y="133" textAnchor="middle" fontSize="7.5" fill="#93c5fd">Masked PII · Alert Queue · HMAC Logs · /api/admin/health</text>

        <line x1="278" y1="125" x2="252" y2="125" stroke="#a78bfa" strokeWidth="1.2" markerEnd="url(#d-arr1)" />
        <line x1="504" y1="125" x2="478" y2="125" stroke="#a78bfa" strokeWidth="1.2" markerEnd="url(#d-arr1)" />
      </svg>
    );
  }

  if (id === "transactional-sms-web-agents") {
    return (
      <svg
        viewBox="0 0 760 162"
        className="w-full h-auto block"
        role="img"
        aria-label="Architecture diagram for transactional SMS and web agents with env -i lockdown"
      >
        <defs>
          <marker
            id="d-arr2"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#60a5fa" />
          </marker>
        </defs>

        <rect x="4" y="34" width="134" height="88" rx="8" fill="rgba(37,99,235,0.16)" stroke="#60a5fa" strokeWidth="1.2" />
        <text x="71" y="55" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#dbeafe">Cloudflare Named</text>
        <text x="71" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#dbeafe">Tunnel (*.pbxmtl.ca)</text>
        <text x="71" y="84" textAnchor="middle" fontSize="7.4" fill="#94a3b8">Zero Quick Tunnels</text>
        <text x="71" y="96" textAnchor="middle" fontSize="7.4" fill="#94a3b8">CF-Connecting-IP Limits</text>
        <text x="71" y="108" textAnchor="middle" fontSize="7.4" fill="#93c5fd">127.0.0.1 Only (LAN Refused)</text>

        <line x1="138" y1="78" x2="158" y2="78" stroke="#60a5fa" strokeWidth="1.4" markerEnd="url(#d-arr2)" />

        <rect x="160" y="34" width="126" height="88" rx="8" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="223" y="55" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fef3c7">launchd env -i</text>
        <text x="223" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fef3c7">Process Isolation</text>
        <text x="223" y="84" textAnchor="middle" fontSize="7.4" fill="#fde68a">No ~/.hermes/.env</text>
        <text x="223" y="96" textAnchor="middle" fontSize="7.4" fill="#fde68a">0 LLM Keys in Env</text>
        <text x="223" y="108" textAnchor="middle" fontSize="7.4" fill="#fcd34d">40c chmod-600 Secrets</text>

        <line x1="286" y1="54" x2="314" y2="38" stroke="#60a5fa" strokeWidth="1.4" markerEnd="url(#d-arr2)" />
        <line x1="286" y1="100" x2="314" y2="116" stroke="#60a5fa" strokeWidth="1.4" markerEnd="url(#d-arr2)" />

        <rect x="316" y="8" width="212" height="64" rx="8" fill="rgba(124,58,237,0.18)" stroke="#a78bfa" strokeWidth="1.2" />
        <text x="422" y="25" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#ede9fe">resto-ai-demo (:3078 · Express + node:sqlite)</text>
        <text x="422" y="39" textAnchor="middle" fontSize="7.1" fill="#cbd5e1">QR → CASL Opt-In → Grounded Menu AI (17 Dishes)</text>
        <text x="422" y="51" textAnchor="middle" fontSize="7.1" fill="#cbd5e1">Two-Phase Confirm · Ligature/Allergen Guard</text>
        <text x="422" y="63" textAnchor="middle" fontSize="7.1" fill="#a78bfa">Integer-Cent GST/QST · Delivery Quotes · Law 25 Scrub</text>

        <rect x="316" y="86" width="212" height="64" rx="8" fill="rgba(16,185,129,0.15)" stroke="#34d399" strokeWidth="1.2" />
        <text x="422" y="103" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#d1fae5">barbershop-agent (:8795 · Zero-Dep HTTP)</text>
        <text x="422" y="117" textAnchor="middle" fontSize="7.1" fill="#a7f3d0">SMS Guard (STOP/YES/NO) · Tool-Armed Confirm</text>
        <text x="422" y="129" textAnchor="middle" fontSize="7.1" fill="#a7f3d0">15-Min Slots · 15-Min Waitlist Cascade · DST Quiet Hrs</text>
        <text x="422" y="141" textAnchor="middle" fontSize="7.1" fill="#6ee7b7">Session Ownership · __proto__ Guard · MessageSid</text>

        <line x1="528" y1="40" x2="554" y2="62" stroke="#60a5fa" strokeWidth="1.4" markerEnd="url(#d-arr2)" />
        <line x1="528" y1="118" x2="554" y2="96" stroke="#60a5fa" strokeWidth="1.4" markerEnd="url(#d-arr2)" />

        <rect x="556" y="24" width="200" height="110" rx="8" fill="rgba(255,255,255,0.04)" stroke="#818cf8" strokeWidth="1.2" />
        <text x="656" y="44" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#e2e8f0">Fail-Closed Boot &amp; Monitors</text>
        <text x="656" y="61" textAnchor="middle" fontSize="7.5" fill="#cbd5e1">• Refuses ADMIN_OPEN / short pwd</text>
        <text x="656" y="76" textAnchor="middle" fontSize="7.5" fill="#cbd5e1">• Unsigned SMS webhooks → 404</text>
        <text x="656" y="91" textAnchor="middle" fontSize="7.5" fill="#cbd5e1">• Hourly zero-token safety cron</text>
        <text x="656" y="106" textAnchor="middle" fontSize="7.5" fill="#a78bfa">• 123 unit + 7 Playwright E2E (resto)</text>
        <text x="656" y="121" textAnchor="middle" fontSize="7.5" fill="#34d399">• 87 unit/integration tests (barber)</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 162"
      className="w-full h-auto block"
      role="img"
      aria-label="Architecture diagram for the Hermes self-hosted multi-agent fleet and model router"
    >
      <defs>
        <marker
          id="d-arr3"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="4" y="8" width="130" height="58" rx="8" fill="rgba(37,99,235,0.16)" stroke="#60a5fa" strokeWidth="1.2" />
      <text x="69" y="26" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#dbeafe">Inbound Channels</text>
      <text x="69" y="40" textAnchor="middle" fontSize="7.4" fill="#cbd5e1">Telegram · Bot Chat</text>
      <text x="69" y="52" textAnchor="middle" fontSize="7.4" fill="#94a3b8">Mobile Gateway · Hooks</text>

      <line x1="134" y1="37" x2="154" y2="37" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#d-arr3)" />

      <rect x="156" y="8" width="212" height="58" rx="8" fill="rgba(124,58,237,0.18)" stroke="#a78bfa" strokeWidth="1.2" />
      <text x="262" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ede9fe">hermes-model-router (Per-Turn)</text>
      <text x="262" y="39" textAnchor="middle" fontSize="6.9" fill="#cbd5e1">!tags · 0-Cost Rules (ack/3h) · ~1s Classifier ($0.0001)</text>
      <text x="262" y="51" textAnchor="middle" fontSize="6.9" fill="#a78bfa">15m Quota Guard (50%/60%/90%) · route_ends Cutover</text>

      <line x1="368" y1="37" x2="390" y2="37" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#d-arr3)" />

      <rect x="392" y="8" width="174" height="58" rx="8" fill="rgba(16,185,129,0.15)" stroke="#34d399" strokeWidth="1.2" />
      <text x="479" y="25" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#d1fae5">Multi-Provider Pools</text>
      <text x="479" y="39" textAnchor="middle" fontSize="7.3" fill="#a7f3d0">Default: DeepSeek V4.1 Flash</text>
      <text x="479" y="51" textAnchor="middle" fontSize="7.3" fill="#6ee7b7">Claude Sonnet/Opus · Gemini 4 Neon</text>

      <line x1="566" y1="37" x2="586" y2="37" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#d-arr3)" />

      <rect x="588" y="8" width="168" height="58" rx="8" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" strokeWidth="1.2" />
      <text x="672" y="25" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#fef3c7">hjob Dispatcher (proposed)</text>
      <text x="672" y="39" textAnchor="middle" fontSize="7.3" fill="#fde68a">Tested: 0.2s Return · Webhook</text>
      <text x="672" y="51" textAnchor="middle" fontSize="7.3" fill="#fcd34d">Loud 401/429 Fail · No Swap</text>

      <rect x="4" y="90" width="194" height="60" rx="8" fill="rgba(255,255,255,0.05)" stroke="#94a3b8" strokeWidth="1.2" />
      <text x="101" y="108" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#f8fafc">Unified Cron Ticker (Mac mini)</text>
      <text x="101" y="122" textAnchor="middle" fontSize="7.4" fill="#cbd5e1">24 Homes · 53 Crons (31 Enabled)</text>
      <text x="101" y="135" textAnchor="middle" fontSize="7.4" fill="#94a3b8">Worst Latency: 56.5s / 38 Runs</text>

      <line x1="198" y1="120" x2="218" y2="120" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#d-arr3)" />

      <rect x="220" y="90" width="186" height="60" rx="8" fill="rgba(16,185,129,0.15)" stroke="#34d399" strokeWidth="1.2" />
      <text x="313" y="108" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#d1fae5">Deterministic Wake Gates</text>
      <text x="313" y="122" textAnchor="middle" fontSize="7.4" fill="#a7f3d0">remote_batch_gate.py · Seen-Sets</text>
      <text x="313" y="135" textAnchor="middle" fontSize="7.4" fill="#6ee7b7">0 API Calls When State Unchanged</text>

      <line x1="406" y1="120" x2="426" y2="120" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#d-arr3)" />

      <rect x="428" y="90" width="164" height="60" rx="8" fill="rgba(239,68,68,0.14)" stroke="#f87171" strokeWidth="1.2" />
      <text x="510" y="108" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#fecaca">4 Zero-Token Monitors</text>
      <text x="510" y="122" textAnchor="middle" fontSize="7.3" fill="#fca5a5">Auth 30m · Demos 1h · Disk · Queue</text>
      <text x="510" y="135" textAnchor="middle" fontSize="7.3" fill="#fca5a5">State-Change Only · 3-Strike Debounce</text>

      <line x1="592" y1="120" x2="612" y2="120" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#d-arr3)" />

      <rect x="614" y="90" width="142" height="60" rx="8" fill="rgba(37,99,235,0.16)" stroke="#60a5fa" strokeWidth="1.2" />
      <text x="685" y="108" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#dbeafe">chief Morning Brief</text>
      <text x="685" y="122" textAnchor="middle" fontSize="7.3" fill="#93c5fd">chief_brief_context.py</text>
      <text x="685" y="135" textAnchor="middle" fontSize="7.3" fill="#bfdbfe">Verified: 1 API Call / Run</text>

      <line x1="672" y1="66" x2="672" y2="88" stroke="#34d399" strokeWidth="1.3" markerEnd="url(#d-arr3)" />
    </svg>
  );
}
