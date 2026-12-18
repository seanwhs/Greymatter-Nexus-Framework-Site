// Deterministic risk classification, mirroring the precedence in NXS-003 §2.
// This powers the interactive demo on the site; it is illustrative, not a
// production policy engine.

export type Tier = "R0" | "R1" | "R2" | "R3" | "R4" | "R5"
export const TIERS: Tier[] = ["R0", "R1", "R2", "R3", "R4", "R5"]

export type Attributes = {
  regulated: boolean
  irreversible: boolean
  selfModification: boolean
  touchesMoney: boolean
  touchesProduction: boolean
  touchesExternal: boolean
  keyStateChange: boolean
  assistantAuthored: boolean
}

export const NO_ATTRIBUTES: Attributes = {
  regulated: false,
  irreversible: false,
  selfModification: false,
  touchesMoney: false,
  touchesProduction: false,
  touchesExternal: false,
  keyStateChange: false,
  assistantAuthored: false,
}

export type Rule = { tier: Tier; text: string }

const RULES: { when: (a: Attributes) => boolean; rule: Rule }[] = [
  {
    when: (a) => a.regulated || a.irreversible,
    rule: { tier: "R5", text: "Regulated or irreversible" },
  },
  {
    when: (a) => a.selfModification,
    rule: { tier: "R4", text: "Platform self-modification" },
  },
  {
    when: (a) => a.touchesMoney || a.touchesProduction,
    rule: { tier: "R3", text: "Money movement or production change" },
  },
  {
    when: (a) => a.touchesExternal || a.keyStateChange,
    rule: { tier: "R2", text: "External communication or key state change" },
  },
  {
    when: (a) => a.assistantAuthored,
    rule: { tier: "R1", text: "Assistant-authored internal draft" },
  },
]

export const AUTHORITY: Record<Tier, string> = {
  R0: "Policy-authorized automation. No human approval at baseline.",
  R1: "Policy-authorized automation. No human approval at baseline.",
  R2: "One eligible human approver, who is not the person who triggered it.",
  R3: "One eligible human approver with domain authority, not the trigger actor.",
  R4: "Two distinct eligible humans, each on a hardware-backed authenticator.",
  R5: "Two distinct eligible humans including a Compliance Officer, on hardware-backed authenticators.",
}

export function classify(a: Attributes): { tier: Tier; matched: Rule[] } {
  const matched = RULES.filter((r) => r.when(a)).map((r) => r.rule)
  if (matched.length === 0) {
    return { tier: "R0", matched: [{ tier: "R0", text: "Read-only or human-authored internal draft" }] }
  }
  // Most severe applicable property wins.
  return { tier: matched[0].tier, matched }
}

export const tierIndex = (t: Tier) => TIERS.indexOf(t)
