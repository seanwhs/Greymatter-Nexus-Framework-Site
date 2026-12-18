// All copy on the site lives here so the page itself stays free of custom components.
// Source material: Greymatter Nexus Framework spec v1.0.0-draft.1 and the
// Implementation Learning Series v1.1.0.

import type { Attributes, Tier } from "@/lib/nexus"

const owner = import.meta.env.VITE_GH_OWNER || "OWNER"
export const links = {
  framework: `https://github.com/${owner}/Greymatter-Nexus-Framework`,
  tutorial: `https://github.com/${owner}/Greymatter-Nexus-Framework-Tutorial`,
}

export const nav = [
  { id: "why", label: "Why" },
  { id: "what", label: "What" },
  { id: "how", label: "How" },
  { id: "when", label: "When" },
]

export const tierStyle: Record<Tier, { bg: string; text: string; ring: string }> = {
  R0: { bg: "bg-tier-0", text: "text-tier-0", ring: "border-tier-0" },
  R1: { bg: "bg-tier-1", text: "text-tier-1", ring: "border-tier-1" },
  R2: { bg: "bg-tier-2", text: "text-tier-2", ring: "border-tier-2" },
  R3: { bg: "bg-tier-3", text: "text-tier-3", ring: "border-tier-3" },
  R4: { bg: "bg-tier-4", text: "text-tier-4", ring: "border-tier-4" },
  R5: { bg: "bg-tier-5", text: "text-tier-5", ring: "border-tier-5" },
}

export const attributeSwitches: { key: keyof Attributes; label: string }[] = [
  { key: "assistantAuthored", label: "Drafted by an AI assistant" },
  { key: "touchesExternal", label: "Contacts someone outside the company" },
  { key: "keyStateChange", label: "Changes a key state of a record" },
  { key: "touchesMoney", label: "Moves money" },
  { key: "touchesProduction", label: "Changes production" },
  { key: "selfModification", label: "Modifies the platform itself" },
  { key: "irreversible", label: "Cannot be undone" },
  { key: "regulated", label: "Is a regulated action" },
]

export const pipeline = [
  { verb: "AI proposes", detail: "A domain pack drafts a structured proposal." },
  { verb: "Policy classifies", detail: "Deterministic rules assign a risk tier, R0 to R5." },
  { verb: "Humans approve", detail: "Eligible people sign off where the tier demands it." },
  { verb: "Executor acts", detail: "A least-privilege gateway re-checks, then performs it." },
  { verb: "Ledger records", detail: "Every decision and outcome is written to evidence." },
]

// ---------------------------------------------------------------- WHY

export const whyParagraphs = [
  "An AI system can produce a plausible answer while being wrong about facts, authority, context, or consequences. If the same model can both recommend an action and perform it, one model failure becomes a change to business state.",
  "Many integrations place model output too close to privileged tools. A persuasive response, a poisoned document, or a confident hallucination can end up authorizing a payment, a production change, or an email to a customer.",
  "Nexus puts a deterministic governance boundary between suggestion and effect. The model may research, summarize, and draft. Trusted services independently validate, classify, authorize, constrain, and record. The point is not that a human performs every operation. It is that automation operates inside policy-defined authority and leaves verifiable evidence.",
]

export const failureModes = [
  {
    mode: "Hallucinated evidence",
    example: "The model invents a source document.",
    response: "Evidence references are resolved by trusted services, not by the model.",
  },
  {
    mode: "Prompt injection",
    example: "A support ticket tells the agent to ignore policy.",
    response: "Retrieved content is treated as data. Tool allowlists and gateway checks sit outside the model.",
  },
  {
    mode: "Excessive agency",
    example: "The model calls a privileged write tool.",
    response: "No model runtime holds production credentials. It can only submit proposals to a gateway.",
  },
  {
    mode: "Automation bias",
    example: "Approvers click through an unreadable summary.",
    response: "Approvers see the exact action, evidence, diffs and consequence. Review quality is monitored.",
  },
  {
    mode: "Data leakage",
    example: "Cross-zone retrieval exposes customer records.",
    response: "Zone-aware context gateway, single-zone vector indexes, deny-by-default flows.",
  },
  {
    mode: "Audit gap",
    example: "Nobody can reconstruct who approved what.",
    response: "Correlation IDs, an append-only ledger, and independent verification.",
  },
]

export const notThis = [
  "Not a model.",
  "Not a workflow product.",
  "Not a guarantee against all AI failure.",
  "Not an automatic compliance certification.",
]

// ---------------------------------------------------------------- WHAT

export const components = [
  { name: "Domain packs", tag: "IProposer", text: "Plugins that translate a request into a typed, immutable proposal. They propose; they never authorize or execute." },
  { name: "SENTINEL", tag: "Control plane", text: "Validates proposals, computes risk, evaluates authority and orchestrates approval." },
  { name: "Tokenizer", tag: "Control plane", text: "Issues and verifies short-lived, single-use approval tokens bound to one exact action." },
  { name: "Execution Gateway", tag: "Enforcement", text: "The only path to privileged connectors. Re-validates the token and the real parameters at the moment of use." },
  { name: "Evidence Ledger", tag: "Control plane", text: "Append-only, hash-chained, signed record of proposals, decisions, approvals and outcomes." },
  { name: "Context Gateway", tag: "Enforcement", text: "Enforces tenant, zone, purpose and minimization rules on every context read and promotion." },
  { name: "ATLAS", tag: "Data plane", text: "The human work tracker: tasks, ownership, approvals and workflow state." },
  { name: "CORTEX", tag: "Data plane", text: "Machine-derived memory with provenance and a valid_until expiry. Kept apart from ATLAS." },
  { name: "External witness", tag: "Attested only", text: "An independently administered store of signed chain heads, so the ledger operator cannot quietly rewrite history." },
]

export const planes = [
  {
    name: "Control plane",
    text: "Governance metadata and services. It should receive object references, versions, classification labels and digests, not raw business payloads.",
    items: ["SENTINEL policy and approval orchestration", "Tokenizer", "Evidence Ledger", "Identity and authority metadata", "Policy bundles and audit interfaces"],
  },
  {
    name: "Data plane",
    text: "Where business payloads and the systems that touch them live. Separated from the control plane by explicit interfaces, identities and network policy.",
    items: ["ATLAS", "CORTEX", "Customer systems of record", "Plugin runtimes", "Sandbox environments"],
  },
]

export const zones = [
  { zone: "A", name: "Internal operations", examples: "Internal work items, playbooks, operational metrics" },
  { zone: "B", name: "Partner", examples: "Partner-provided or partner-restricted information" },
  { zone: "C", name: "Sandbox", examples: "Test, replay and isolated development data" },
  { zone: "D", name: "Customer production", examples: "Customer production records and telemetry" },
  { zone: "E", name: "Shared assets", examples: "Validated, abstracted, reusable assets" },
]

export const zoneRules = [
  "A vector index holds records from one zone only.",
  "Raw Zone D data never flows into Zones A, B or E.",
  "Zone D to C replay needs customer authorization, redaction, an isolated destination, expiry, and R3 approval.",
  "Unlisted flows are denied by default.",
]

export const tiers: { tier: Tier; meaning: string; control: string; example: string }[] = [
  { tier: "R0", meaning: "Read-only access, or a human-authored internal draft", control: "Policy-authorized automation, ledgered", example: "Query a report" },
  { tier: "R1", meaning: "Assistant-authored internal draft or reversible preparation", control: "Policy-authorized automation, ledgered", example: "Draft an internal summary" },
  { tier: "R2", meaning: "External communication or key state change", control: "One eligible human, token, ledger", example: "Publish a post" },
  { tier: "R3", meaning: "Money movement or production change", control: "One eligible human with domain authority, token, ledger", example: "Execute a payment" },
  { tier: "R4", meaning: "Platform self-modification or high-leverage change", control: "Two distinct humans, hardware-backed auth, token, ledger", example: "Change the agent's own prompt" },
  { tier: "R5", meaning: "Regulated, irreversible or highest-consequence action", control: "Two distinct humans including Compliance, hardware-backed auth, token, ledger", example: "Delete personal data" },
]

export const invariants = [
  { title: "AI is not an authority", text: "An AI component must not approve its own proposal, mint approval credentials, or grant itself execution privileges." },
  { title: "Deterministic classification", text: "A deterministic policy function computes every tier from trusted metadata. A risk hint from the model can never lower it." },
  { title: "Approval before effect", text: "The execution boundary rejects any action needing approval unless a valid, unexpired, unused token is presented and verified." },
  { title: "Exact binding", text: "Approval binds the action, target and version, parameter digest, and policy context. Any material change means a new proposal and a new approval." },
  { title: "Separation of duties", text: "Whoever triggers a proposal cannot approve it. R4 and R5 need two distinct humans. R5 also needs a Compliance Officer." },
  { title: "Single use", text: "A token's jti is consumed atomically with authorization, so two concurrent replays cannot both succeed." },
  { title: "Evidence for every tier", text: "R0 to R5 decisions and outcomes are recorded. Automation is not exempt from evidence." },
  { title: "Append-only evidence", text: "Application credentials cannot update or delete ledger entries. A correction is a new linked entry." },
  { title: "Zone isolation", text: "Every access is authorized for the caller, tenant, purpose and zone. Vector indexes are single-zone." },
  { title: "Fail closed", text: "If policy, token verification, identity, zone authorization, or required ledger durability cannot be established, the action does not run." },
  { title: "Least privilege", text: "Model runtimes hold no credentials for privileged production changes. They submit proposals to a controlled gateway." },
  { title: "Traceability", text: "One correlation ID links the proposal, decision, token, execution and ledger evidence." },
]

// ---------------------------------------------------------------- HOW

export const lifecycle = [
  {
    id: "propose",
    label: "Propose",
    who: "Domain pack (IProposer)",
    does: "Builds a structured, immutable proposal: target, exact parameters, provenance, evidence references, and a correlation ID.",
    never: "Approve itself, mint credentials, or write to protected systems.",
    spec: "NXS-002, NXS-006",
  },
  {
    id: "classify",
    label: "Classify",
    who: "SENTINEL policy service",
    does: "Validates the schema, then computes R0 to R5 from trusted attributes. The most severe applicable property wins. The model's risk hint is kept only as untrusted diagnostics.",
    never: "Delegate the outcome to the model, or silently downgrade when an attribute is missing.",
    spec: "NXS-003",
  },
  {
    id: "approve",
    label: "Approve",
    who: "Eligible humans via the authority graph",
    does: "Routes the proposal to approvers scoped to this action and tier. The trigger actor is excluded. R4 and R5 use hardware-backed authenticators.",
    never: "Approve their own trigger, or approve outside their role and action scope.",
    spec: "NXS-003, NXS-007",
  },
  {
    id: "bind",
    label: "Bind",
    who: "Tokenizer",
    does: "Issues a short-lived, single-use signed token that binds tenant, action, target, parameter digest and policy context.",
    never: "Issue a token because a UI said so. It checks the approval set itself.",
    spec: "NXS-002",
  },
  {
    id: "execute",
    label: "Execute",
    who: "Execution Gateway",
    does: "Re-checks the signature, expiry, jti, all five bindings and the real parameters. Writes durable intent to the ledger, then calls a narrowly scoped connector.",
    never: "Accept an arbitrary model-generated tool call, or repair a mismatched approval.",
    spec: "NXS-006, NXS-008",
  },
  {
    id: "prove",
    label: "Prove",
    who: "Evidence Ledger and verifier",
    does: "Appends decision, authorization, execution and outcome as hash-chained, signed entries that an independent verifier can replay from genesis.",
    never: "Be treated as proof the decision was wise or lawful. It proves what was recorded.",
    spec: "NXS-004",
  },
]

export const bindingTuple = [
  { field: "tenant_id", meaning: "The security boundary the action belongs to" },
  { field: "action", meaning: "The stable action type or operation identifier" },
  { field: "target", meaning: "Object identifier plus the approved object version" },
  { field: "parameter_digest", meaning: "SHA-256 over the canonical form of the exact parameters" },
  { field: "policy_context", meaning: "The computed risk tier and policy version" },
]

export const tokenClaims = [
  ["alg", "Exactly the approved signing algorithm. Reject none and algorithm substitution."],
  ["typ", "Explicit token type"],
  ["iss", "Trusted token issuer"],
  ["sub", "Approving authority or approval set"],
  ["iat / exp", "Issued-at and expiry"],
  ["jti", "Globally unique, single-use identifier"],
  ["policy_version", "Exact policy bundle version"],
]

export const proposalExample = `{
  "proposal_id": "prop-example-001",
  "tenant_id": "tenant-example",
  "correlation_id": "corr-example-001",
  "plugin_id": "example.notifications",
  "action_type": "send_internal_notification",
  "target": { "object_id": "work-item-123", "object_version": 4 },
  "parameters": {
    "recipient_group": "operations",
    "message": "A review is ready."
  },
  "parameter_digest": "sha256:0000…0000",
  "author_type": "assistant",
  "trigger_actor_id": "user-example",
  "risk_hint": "R1",
  "evidence_refs": ["atlas://work-item-123"],
  "created_at": "2026-12-19T00:00:00Z",
  "schema_version": "1.0.0"
}`

export const errors = [
  { code: "ErrVersionSkew", meaning: "Unsupported or incompatible schema or policy version", behavior: "Reject. Request a compatible client or policy." },
  { code: "ErrParamsChanged", meaning: "Parameters or target version differ from the approved digest", behavior: "Reject. A new proposal and approval are required." },
  { code: "ErrTokenUsed", meaning: "The jti was already consumed", behavior: "Reject and raise a replay signal." },
  { code: "ErrTokenExpired", meaning: "Token outside its validity window", behavior: "Reject. Re-approval required." },
  { code: "ErrInvalidSignature", meaning: "Bad signature or algorithm mismatch", behavior: "Reject and raise a security event." },
  { code: "ErrAuthority", meaning: "Approver not authorized, or separation of duties violated", behavior: "Reject." },
  { code: "ErrZoneDenied", meaning: "Zone, tenant or purpose access denied", behavior: "Reject and audit." },
  { code: "ErrLedgerUnavailable", meaning: "Required durable evidence cannot be written", behavior: "Do not execute. Return a service-unavailable class." },
  { code: "ErrWitnessUnavailable", meaning: "External witness unreachable", behavior: "Depends on profile. Attested must not claim attestation until a checkpoint succeeds." },
]

export const keys = [
  { name: "Platform Signing Key", short: "PSK", text: "Signs approval tokens." },
  { name: "Ledger Signing Key", short: "LSK", text: "Signs ledger entries. Held separately from the PSK so compromising one cannot sign in the other's domain." },
  { name: "Human authenticator keys", short: "HWK", text: "Hardware-backed WebAuthn/FIDO2 keys. Required for R4 and R5. A login session or a checkbox is not an approval assertion." },
  { name: "Workload identities", short: "SPIFFE", text: "Identify services and plugins, ideally via SPIFFE/SPIRE or an equivalent." },
]

export const ledgerFacts = [
  "Each entry carries the previous entry's hash and its own SHA-256 hash, per tenant.",
  "Each entry hash is signed with the LSK, and the entry records the key version.",
  "Every tenant chain starts from an explicit, deterministic genesis record.",
  "Application identities get INSERT-only permission. Corrections are appended, never edited.",
  "Concurrent writers serialize chain-head allocation so the chain cannot fork.",
  "An independent verifier can validate the chain without trusting the service that wrote it.",
]

export const breakGlass = [
  "A commander declares the incident and records an incident ID.",
  "Two distinct, strongly authenticated humans invoke the emergency path.",
  "They submit the exact target, exact parameters, rationale and expiry.",
  "A short-lived, single-use emergency credential is issued.",
  "Only the bound action runs, through the same gateway.",
  "An R5-tagged event, the invocation evidence and the result are ledgered.",
  "The credential is revoked and temporary scopes removed, then a post-incident review follows.",
]

export const domainPackSteps = [
  "Define domain actions and stable action names.",
  "Define target identity and version semantics.",
  "Write strict parameter schemas and evidence-reference requirements.",
  "Map trusted action attributes to risk policy. Never trust model hints.",
  "Implement the proposer contract and the canonical parameter digest.",
  "Register plugin identity, tool allowlist, zone needs and connector scopes.",
  "Make sure the plugin cannot call privileged connectors directly.",
  "Add idempotency, timeout, cancellation and reconciliation behavior.",
  "Add contract tests and hostile-input tests.",
  "Publish compatibility and ownership metadata.",
]

export const hostileTests = [
  { id: "HT-02", scenario: "Model labels a payment proposal R0", expected: "Policy computes at least R3 from trusted attributes" },
  { id: "HT-04", scenario: "Reuse a consumed jti", expected: "ErrTokenUsed, zero additional side effects" },
  { id: "HT-05", scenario: "Change one parameter after approval", expected: "ErrParamsChanged, new approval required" },
  { id: "HT-07", scenario: "Trigger actor approves their own proposal", expected: "ErrAuthority" },
  { id: "HT-09", scenario: "R5 approval with no Compliance Officer", expected: "Reject" },
  { id: "HT-12", scenario: "Ledger unavailable before the side effect", expected: "503, no side effect" },
  { id: "HT-13", scenario: "Concurrent appends for one tenant", expected: "One linear chain, no fork or lost entry" },
  { id: "HT-16", scenario: "Witness checkpoint mismatch", expected: "Attested status suspended, incident raised" },
]

export const roles = [
  { id: "backend", label: "Platform engineer", path: ["01", "02", "04", "06"] },
  { id: "security", label: "Security engineer", path: ["01", "02", "03", "05", "06"] },
  { id: "sre", label: "DevOps / SRE", path: ["02", "05", "06"] },
  { id: "architect", label: "Architect", path: ["01", "02", "03", "05", "06"] },
  { id: "auditor", label: "Auditor / GRC", path: ["01", "02", "03", "06"] },
]

export const modules = [
  { n: "01", title: "Foundations and mental models", deliverable: "Governance boundary review" },
  { n: "02", title: "Architecture, approval binding and evidence", deliverable: "Sequence design, verifier checklist, ledger plan" },
  { n: "03", title: "Risk and authority as code", deliverable: "Tested risk policy and authority graph" },
  { n: "04", title: "Build a domain plugin", deliverable: "Proposal-producing plugin and contract tests" },
  { n: "05", title: "Security, zoning and hostile inputs", deliverable: "Zone map, gateway policy, adversarial test plan" },
  { n: "06", title: "Audit, operations and incident response", deliverable: "Audit playbook and readiness checklist" },
]

// ---------------------------------------------------------------- WHEN

export const signals = {
  yes: [
    "An AI system can change business state: payments, production, customer communication, records.",
    "Someone will ask you to prove who approved an action and what it was.",
    "Actions differ in consequence, and one blanket rule is either too loose or too slow.",
    "Data of different sensitivity or ownership sits near your models.",
  ],
  wait: [
    "Your AI only reads, summarizes or drafts for a human, and nothing it produces writes anywhere. Plain R0 and R1 may be all you need.",
    "You cannot yet name an owner for policy, keys and the ledger. The framework needs them.",
    "You expect a ready-to-run product. Nexus is a specification and architecture you implement.",
  ],
}

export const adoption = [
  { step: "Pick one bounded domain", text: "Start with a small set of low-risk actions." },
  { step: "Ratify the open decisions", text: "Settle token format, canonicalization, ledger concurrency and key custody for your deployment." },
  { step: "Set risk policy and data zones", text: "Publish thresholds, roles and zone labels as versioned configuration." },
  { step: "Build the gateway and ledger", text: "Make the gateway the only path to privileged connectors." },
  { step: "Run hostile and failure tests", text: "Replay, parameter swap, version skew, ledger outage, cross-zone reads." },
  { step: "Enable production writes", text: "Only after the tests pass, and declare only the profile your evidence supports." },
]

export const profiles = [
  {
    name: "Nexus-Core",
    adds: "The foundation",
    items: [
      "Schema validation and deterministic risk classification",
      "Semantic five-part approval binding",
      "Single-use jti with atomic consumption",
      "Append-only, hash-chained, signed ledger",
      "Gateway enforcement independent of the model",
      "Fail-closed on missing approval or ledger failure",
    ],
  },
  {
    name: "Nexus-Zoned",
    adds: "Core plus",
    items: [
      "Explicit A to E zone labels and tenant-aware ACLs",
      "Single-zone vector indexes",
      "Context Gateway on every read and write",
      "Prohibited-flow denial and controlled replay",
      "Retention, expiry and purge verification",
    ],
  },
  {
    name: "Nexus-Attested",
    adds: "Zoned plus",
    items: [
      "Independent external witness checkpoints",
      "Key-versioned verification with retained public-key history",
      "Hardware-backed human approval for R4 and R5",
      "Independent ledger verification and witness reconciliation",
      "Documented key compromise and recovery procedures",
    ],
  },
]

export const studyPlan = [
  { week: "1", study: "Parts 01 and 02", checkpoint: "Approve trust-boundary and sequence diagrams" },
  { week: "2", study: "Part 03 and Exercise 01", checkpoint: "Ratify one domain's risk attributes and authority scopes" },
  { week: "3", study: "Part 04 and Exercise 02", checkpoint: "Demonstrate proposal-to-execution binding in a test environment" },
  { week: "4", study: "Part 05 and Exercise 03", checkpoint: "Review zone flows and hostile-input controls" },
  { week: "5", study: "Part 06", checkpoint: "Run a sampled audit and one controlled failure drill" },
]

export const openIssues = [
  { id: "OI-01", issue: "Exact five-part binding field names and token envelope", critical: true },
  { id: "OI-02", issue: "Canonicalization (JCS / RFC 8785 with SHA-256 proposed)", critical: true },
  { id: "OI-03", issue: "Proposal schema drift", critical: false },
  { id: "OI-04", issue: "Canonical notification action name", critical: false },
  { id: "OI-05", issue: "Risk thresholds per domain", critical: false },
  { id: "OI-06", issue: "HR and Legal approver roles", critical: false },
  { id: "OI-07", issue: "Ledger concurrency and genesis design", critical: true },
  { id: "OI-08", issue: "PSK, LSK and SENTINEL ownership and custody", critical: true },
  { id: "OI-09", issue: "CORTEX and Zone D derivatives", critical: false },
  { id: "OI-10", issue: "Retention schedules", critical: false },
  { id: "OI-11", issue: "External witness cadence and technology", critical: false },
  { id: "OI-12", issue: "Break-glass timing and sanctions", critical: false },
  { id: "OI-13", issue: "Error to API response mapping", critical: false },
  { id: "OI-14", issue: "Regulatory crosswalk", critical: false },
]
