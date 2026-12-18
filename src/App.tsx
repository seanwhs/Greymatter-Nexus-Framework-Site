import { useState } from "react"
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Github,
  Menu,
  Moon,
  ShieldAlert,
  Sun,
  X,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  adoption,
  attributeSwitches,
  bindingTuple,
  breakGlass,
  components,
  domainPackSteps,
  errors,
  failureModes,
  hostileTests,
  invariants,
  keys,
  ledgerFacts,
  lifecycle,
  links,
  modules,
  nav,
  notThis,
  openIssues,
  pipeline,
  planes,
  profiles,
  proposalExample,
  roles,
  signals,
  studyPlan,
  tierStyle,
  tiers,
  tokenClaims,
  whyParagraphs,
  zoneRules,
  zones,
} from "@/content"
import {
  AUTHORITY,
  NO_ATTRIBUTES,
  TIERS,
  classify,
  tierIndex,
  type Attributes,
  type Tier,
} from "@/lib/nexus"

const sectionShell = "border-t-4 border-foreground"
const sectionGrid =
  "mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14 lg:py-28"
const sectionWord =
  "text-7xl font-extrabold tracking-tighter sm:text-8xl"
const sectionQuestion = "mt-3 max-w-[16rem] font-serif text-lg text-muted-foreground"
const h3 = "text-2xl font-bold tracking-tight sm:text-3xl"
const prose = "max-w-[62ch] font-serif text-lg leading-relaxed"

export default function App() {
  const { theme, setTheme } = useTheme()
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  const [attrs, setAttrs] = useState<Attributes>(NO_ATTRIBUTES)
  const [hint, setHint] = useState<Tier>("R0")
  const [role, setRole] = useState("backend")

  const { tier, matched } = classify(attrs)
  const computedIndex = tierIndex(tier)
  const hintIndex = tierIndex(hint)
  const activeRole = roles.find((r) => r.id === role) ?? roles[0]

  return (
    <TooltipProvider delayDuration={150}>
      {/* ------------------------------------------------------------ HEADER */}
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              alt=""
              className="size-7 rounded-sm"
            />
            <span>Greymatter Nexus</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <Button key={n.id} variant="ghost" size="sm" asChild>
                <a href={`#${n.id}`}>{n.label}</a>
              </Button>
            ))}
            <Separator orientation="vertical" className="mx-2 h-5" />
            <Button variant="outline" size="sm" asChild>
              <a href={links.framework} target="_blank" rel="noreferrer">
                <Github /> Spec
              </a>
            </Button>
          </nav>

          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Toggle
                  aria-label="Dark mode"
                  pressed={isDark}
                  onPressedChange={(p) => setTheme(p ? "dark" : "light")}
                >
                  {isDark ? <Moon /> : <Sun />}
                </Toggle>
              </TooltipTrigger>
              <TooltipContent>
                Toggle theme <Kbd>D</Kbd>
              </TooltipContent>
            </Tooltip>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>Greymatter Nexus</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                  {nav.map((n) => (
                    <SheetClose key={n.id} asChild>
                      <Button variant="ghost" className="justify-start text-lg" asChild>
                        <a href={`#${n.id}`}>{n.label}</a>
                      </Button>
                    </SheetClose>
                  ))}
                  <Button variant="outline" className="mt-4" asChild>
                    <a href={links.framework} target="_blank" rel="noreferrer">
                      <Github /> Specification
                    </a>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="top">
        {/* -------------------------------------------------------------- HERO */}
        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:pt-24">
          <div className="flex flex-col">
            <h1 className="text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-7xl">
              A model can suggest anything. It can authorize nothing.
            </h1>
            <p className={`${prose} mt-8 text-muted-foreground`}>
              Greymatter Nexus is a governed AI execution architecture. AI researches and proposes.
              Deterministic policy, accountable humans, a constrained executor and an evidence
              ledger decide what actually happens.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a href="#why">
                  <BookOpen /> Start with why
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={links.framework} target="_blank" rel="noreferrer">
                  <Github /> Read the specification <ArrowUpRight />
                </a>
              </Button>
            </div>

            <ol className="mt-14 grid gap-x-6 gap-y-5 sm:grid-cols-5">
              {pipeline.map((p) => (
                <li key={p.verb} className="border-t-2 border-foreground pt-3">
                  <p className="font-bold leading-tight">{p.verb}</p>
                  <p className="mt-1.5 text-sm leading-snug text-muted-foreground">{p.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Interactive policy engine */}
          <Card className="self-start border-2 border-foreground/80 shadow-none">
            <CardHeader>
              <CardTitle className="text-xl">Try the policy engine</CardTitle>
              <CardDescription>
                Switch on what the action does. The tier is computed from these facts. What the
                model claims about its own risk never enters the calculation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                {attributeSwitches.map((s) => (
                  <div key={s.key} className="flex items-center gap-3">
                    <Switch
                      id={`attr-${s.key}`}
                      checked={attrs[s.key]}
                      onCheckedChange={(v) => setAttrs((a) => ({ ...a, [s.key]: v }))}
                    />
                    <Label htmlFor={`attr-${s.key}`} className="leading-snug">
                      {s.label}
                    </Label>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2.5">
                <Label id="hint-label">What the model claims (risk_hint)</Label>
                <ToggleGroup
                  type="single"
                  variant="outline"
                  size="sm"
                  value={hint}
                  onValueChange={(v) => v && setHint(v as Tier)}
                  aria-labelledby="hint-label"
                >
                  {TIERS.map((t) => (
                    <ToggleGroupItem key={t} value={t} className="font-mono">
                      {t}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>

              <div
                aria-live="polite"
                className={`rounded-md border-2 p-5 ${tierStyle[tier].ring}`}
              >
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Computed tier</p>
                    <p className={`text-7xl font-extrabold leading-none tracking-tighter ${tierStyle[tier].text}`}>
                      {tier}
                    </p>
                  </div>
                  <ul className="space-y-1 text-right text-sm">
                    {matched.map((m) => (
                      <li key={m.text} className={m.tier === tier ? "font-semibold" : "text-muted-foreground"}>
                        {m.text}{" "}
                        <span className="font-mono text-xs">{m.tier}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Progress
                  className="mt-4 h-1.5"
                  value={((computedIndex + 1) / TIERS.length) * 100}
                  style={{ "--primary": `var(--tier-${computedIndex})` } as React.CSSProperties}
                  aria-label="Severity"
                />
                <p className="mt-4 text-sm leading-relaxed">
                  <span className="font-semibold">Authority: </span>
                  {AUTHORITY[tier]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {hintIndex < computedIndex
                    ? `The model said ${hint}. That hint is untrusted and cannot lower the tier, so policy still computes ${tier}.`
                    : hintIndex > computedIndex
                      ? `The model said ${hint}. It is kept for diagnostics only and labelled untrusted. Policy computed ${tier}.`
                      : `The model's hint of ${hint} happens to match. It would have made no difference either way.`}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* --------------------------------------------------------------- WHY */}
        <section id="why" className={sectionShell}>
          <div className={sectionGrid}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className={sectionWord}>Why</h2>
              <p className={sectionQuestion}>Why does a governed execution layer exist?</p>
            </div>

            <div className="min-w-0 space-y-20">
              <div className="space-y-6">
                <h3 className={h3}>The risk is proximity</h3>
                {whyParagraphs.map((p) => (
                  <p key={p} className={prose}>
                    {p}
                  </p>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Six ways AI integrations go wrong, and the structural answer to each</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Failure mode</TableHead>
                      <TableHead>What it looks like</TableHead>
                      <TableHead>Nexus response</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {failureModes.map((f) => (
                      <TableRow key={f.mode} className="align-top">
                        <TableCell className="whitespace-normal font-semibold">{f.mode}</TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">{f.example}</TableCell>
                        <TableCell className="whitespace-normal">{f.response}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <blockquote className="max-w-[40ch] border-l-4 border-primary pl-6 font-serif text-2xl italic leading-snug sm:text-3xl">
                If any answer is “the model decides,” the boundary is not yet designed.
                <footer className="mt-3 font-sans text-sm not-italic text-muted-foreground">
                  Tutorial Part 01, design review
                </footer>
              </blockquote>

              <Alert>
                <ShieldAlert />
                <AlertTitle>What Nexus is not</AlertTitle>
                <AlertDescription>
                  <p>{notThis.join(" ")}</p>
                  <p>
                    It is an architecture and specification that has to be implemented and
                    independently tested before anyone can claim it protects a system.
                  </p>
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------------- WHAT */}
        <section id="what" className={sectionShell}>
          <div className={sectionGrid}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className={sectionWord}>What</h2>
              <p className={sectionQuestion}>What is in the framework?</p>
            </div>

            <div className="min-w-0 space-y-20">
              <div className="space-y-6">
                <h3 className={h3}>One operating principle</h3>
                <p className="max-w-[24ch] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  AI proposes. Policy classifies. Authorized humans approve where required. A
                  constrained executor acts. The ledger records.
                </p>
                <p className={prose}>
                  Nexus is domain-agnostic. The same boundary applies whether the proposals come
                  from accounting, HR, marketing, support or platform operations.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>The parts</h3>
                <Tabs defaultValue="components">
                  <TabsList className="h-auto flex-wrap">
                    <TabsTrigger value="components">Components</TabsTrigger>
                    <TabsTrigger value="planes">Two planes</TabsTrigger>
                    <TabsTrigger value="zones">Data zones</TabsTrigger>
                  </TabsList>

                  <TabsContent value="components" className="mt-6">
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {components.map((c) => (
                        <Card key={c.name} className="gap-3 py-5 shadow-none">
                          <CardHeader className="gap-2">
                            <Badge variant="outline" className="w-fit">
                              {c.tag}
                            </Badge>
                            <CardTitle className="text-lg">{c.name}</CardTitle>
                          </CardHeader>
                          <CardContent className="text-sm leading-relaxed text-muted-foreground">
                            {c.text}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="planes" className="mt-6 space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      {planes.map((p) => (
                        <Card key={p.name} className="shadow-none">
                          <CardHeader>
                            <CardTitle className="text-xl">{p.name}</CardTitle>
                            <CardDescription>{p.text}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2 text-sm">
                              {p.items.map((i) => (
                                <li key={i} className="flex gap-2">
                                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                                  {i}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    <p className="max-w-[62ch] text-sm text-muted-foreground">
                      The separation is enforced with authenticated APIs, distinct identities and
                      network policy. It costs some operational complexity and latency in exchange
                      for a clearer audit scope.
                    </p>
                  </TabsContent>

                  <TabsContent value="zones" className="mt-6 space-y-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-16">Zone</TableHead>
                          <TableHead>Meaning</TableHead>
                          <TableHead>Examples</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {zones.map((z) => (
                          <TableRow key={z.zone}>
                            <TableCell className="text-xl font-extrabold">{z.zone}</TableCell>
                            <TableCell className="font-semibold">{z.name}</TableCell>
                            <TableCell className="whitespace-normal text-muted-foreground">{z.examples}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <ul className="max-w-[62ch] space-y-2 font-serif text-lg">
                      {zoneRules.map((r) => (
                        <li key={r} className="flex gap-3">
                          <Check className="mt-1.5 size-4 shrink-0 text-primary" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                </Tabs>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Six risk tiers, set by consequence</h3>
                <p className={prose}>
                  A tier is never a confidence score. It describes what could go wrong. When
                  several properties apply, the most severe one wins, and domain policy may raise a
                  tier but not lower it without a formal exception. Flip the switches at the top of
                  this page to watch the precedence work.
                </p>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">Tier</TableHead>
                      <TableHead>Meaning</TableHead>
                      <TableHead>Minimum control</TableHead>
                      <TableHead>Illustration</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tiers.map((t) => (
                      <TableRow key={t.tier} className="align-top">
                        <TableCell>
                          <Badge className={`${tierStyle[t.tier].bg} font-mono text-tier-fg`}>{t.tier}</Badge>
                        </TableCell>
                        <TableCell className="whitespace-normal font-medium">{t.meaning}</TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">{t.control}</TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">{t.example}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <p className="max-w-[62ch] text-sm text-muted-foreground">
                  Examples are illustrative. Monetary thresholds, regulated-action lists and
                  approver roles are set by each deploying organization.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Twelve invariants that never bend</h3>
                <Accordion type="single" collapsible className="border-t">
                  {invariants.map((i) => (
                    <AccordionItem key={i.title} value={i.title}>
                      <AccordionTrigger className="text-lg font-semibold">{i.title}</AccordionTrigger>
                      <AccordionContent className="max-w-[62ch] font-serif text-lg leading-relaxed">
                        {i.text}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------------- HOW */}
        <section id="how" className={sectionShell}>
          <div className={sectionGrid}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className={sectionWord}>How</h2>
              <p className={sectionQuestion}>How does one action travel through it?</p>
            </div>

            <div className="min-w-0 space-y-20">
              <div className="space-y-6">
                <h3 className={h3}>One action, six stages</h3>
                <Tabs defaultValue="propose">
                  <TabsList className="h-auto flex-wrap">
                    {lifecycle.map((s) => (
                      <TabsTrigger key={s.id} value={s.id}>
                        {s.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {lifecycle.map((s) => (
                    <TabsContent key={s.id} value={s.id} className="mt-6">
                      <Card className="shadow-none">
                        <CardHeader>
                          <CardTitle className="text-2xl">{s.label}</CardTitle>
                          <CardDescription>
                            Owner: {s.who}. Spec: <span className="font-mono">{s.spec}</span>.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2">
                          <div>
                            <p className="mb-2 flex items-center gap-2 font-semibold">
                              <Check className="size-4 text-primary" /> What it does
                            </p>
                            <p className="font-serif text-lg leading-relaxed">{s.does}</p>
                          </div>
                          <div>
                            <p className="mb-2 flex items-center gap-2 font-semibold">
                              <X className="size-4 text-primary" /> What it must not do
                            </p>
                            <p className="font-serif text-lg leading-relaxed">{s.never}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Approval is bound to exactly what was reviewed</h3>
                <p className={prose}>
                  An approval is not a general permission. It is tied to five things, and the
                  gateway checks all five again at the moment of execution. The parameters are
                  hashed after{" "}
                  <HoverCard>
                    <HoverCardTrigger asChild>
                      <span className="cursor-help underline decoration-dotted underline-offset-4">
                        canonicalization
                      </span>
                    </HoverCardTrigger>
                    <HoverCardContent className="font-sans text-sm">
                      Rewriting JSON into one deterministic byte form (the proposed baseline is
                      RFC 8785, JCS, with SHA-256) so the same parameters always give the same
                      digest. Still pending ratification in ADR-002.
                    </HoverCardContent>
                  </HoverCard>
                  , so a one-character change produces a different digest and voids the approval.
                </p>
                <div className="grid gap-8 lg:grid-cols-2">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Bound field</TableHead>
                        <TableHead>Meaning</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bindingTuple.map((b) => (
                        <TableRow key={b.field} className="align-top">
                          <TableCell className="font-mono text-sm font-medium">{b.field}</TableCell>
                          <TableCell className="whitespace-normal text-muted-foreground">{b.meaning}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Token claim</TableHead>
                        <TableHead>Purpose</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tokenClaims.map(([claim, purpose]) => (
                        <TableRow key={claim} className="align-top">
                          <TableCell className="font-mono text-sm font-medium">
                            {claim === "jti" ? (
                              <HoverCard>
                                <HoverCardTrigger asChild>
                                  <span className="cursor-help underline decoration-dotted underline-offset-4">jti</span>
                                </HoverCardTrigger>
                                <HoverCardContent className="font-sans text-sm">
                                  The token's unique ID. It is consumed in the same atomic step
                                  as authorization, so two concurrent replays cannot both pass.
                                </HoverCardContent>
                              </HoverCard>
                            ) : (
                              claim
                            )}
                          </TableCell>
                          <TableCell className="whitespace-normal text-muted-foreground">{purpose}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <Alert>
                  <ShieldAlert />
                  <AlertTitle>The parameter swap</AlertTitle>
                  <AlertDescription>
                    <p>
                      If any bound field changes after approval, the gateway returns{" "}
                      <span className="font-mono">ErrParamsChanged</span>. It does not try to
                      repair or reinterpret the approval. The user or plugin submits a new
                      proposal.
                    </p>
                  </AlertDescription>
                </Alert>
                <p className="max-w-[62ch] text-sm text-muted-foreground">
                  The token wire format is still a proposal (ADR-002). Implementations keep these
                  semantic bindings but must not claim cross-implementation token interoperability
                  until it is ratified.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>What a proposal looks like</h3>
                <p className={prose}>
                  A proposal is an immutable request for one business action. It carries the exact
                  parameters, a digest of them, who triggered it, and evidence references. The
                  risk tier is deliberately absent: the policy service assigns that.
                </p>
                <Card className="gap-0 overflow-hidden py-0 shadow-none">
                  <CardHeader className="border-b bg-muted py-3">
                    <CardTitle className="font-mono text-sm font-medium">proposal-example.json</CardTitle>
                    <CardDescription>Illustrative values only, never production identities.</CardDescription>
                  </CardHeader>
                  <CardContent className="overflow-x-auto px-0">
                    <pre className="p-6 font-mono text-sm leading-relaxed">
                      <code>{proposalExample}</code>
                    </pre>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>When something is wrong, it stops</h3>
                <p className={prose}>
                  Authorization and execution fail closed. A failure is never converted into an
                  implicit approval, a lower tier, or an unlogged execution. If policy, identity,
                  the ledger or key services cannot be established, the consequential action does
                  not run.
                </p>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Error</TableHead>
                      <TableHead>Meaning</TableHead>
                      <TableHead>Required behavior</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {errors.map((e) => (
                      <TableRow key={e.code} className="align-top">
                        <TableCell className="font-mono text-sm font-medium">{e.code}</TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">{e.meaning}</TableCell>
                        <TableCell className="whitespace-normal">{e.behavior}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Evidence anyone can verify</h3>
                <p className={prose}>
                  The ledger is an evidence mechanism, not proof that an action was right. An
                  auditor should be able to rebuild the full decision thread from a correlation ID
                  and check its integrity without trusting the application that wrote it.
                </p>
                <ul className="max-w-[62ch] space-y-3 font-serif text-lg">
                  {ledgerFacts.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="mt-1.5 size-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="grid gap-4 sm:grid-cols-2">
                  {keys.map((k) => (
                    <Card key={k.short} className="gap-3 py-5 shadow-none">
                      <CardHeader className="gap-2">
                        <Badge variant="secondary" className="w-fit font-mono">{k.short}</Badge>
                        <CardTitle className="text-lg">{k.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm leading-relaxed text-muted-foreground">{k.text}</CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Emergencies without a bypass</h3>
                <p className={prose}>
                  Break-glass is a separately authorized emergency path, not an unlogged shortcut.
                </p>
                <ol className="max-w-[62ch] list-decimal space-y-3 pl-6 font-serif text-lg marker:font-sans marker:font-bold">
                  {breakGlass.map((b) => (
                    <li key={b} className="pl-2">{b}</li>
                  ))}
                </ol>
                <Alert>
                  <ShieldAlert />
                  <AlertTitle>Never bypass the ledger</AlertTitle>
                  <AlertDescription>
                    <p>
                      If the ledger cannot record the emergency action, break-glass must not
                      proceed. Review deadlines and credential lifetimes are deployment decisions.
                    </p>
                  </AlertDescription>
                </Alert>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Build a domain pack</h3>
                <p className={prose}>
                  A domain pack is the plugin that turns a request into a proposal. It holds no
                  privileged credentials and mints no tokens.
                </p>
                <ol className="max-w-[62ch] list-decimal space-y-3 pl-6 font-serif text-lg marker:font-sans marker:font-bold">
                  {domainPackSteps.map((s) => (
                    <li key={s} className="pl-2">{s}</li>
                  ))}
                </ol>
                <h4 className="pt-4 text-xl font-bold tracking-tight">Test it against a hostile model</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-20">Test</TableHead>
                      <TableHead>Scenario</TableHead>
                      <TableHead>Expected result</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {hostileTests.map((t) => (
                      <TableRow key={t.id} className="align-top">
                        <TableCell className="font-mono text-sm">{t.id}</TableCell>
                        <TableCell className="whitespace-normal">{t.scenario}</TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">{t.expected}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <p className="max-w-[62ch] text-sm text-muted-foreground">
                  A representative subset of the sixteen minimum test intents. Tests must inspect
                  real side effects, not just API status codes, and replay and concurrency tests
                  must run under parallel load.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Learn it in your role</h3>
                <p className={prose}>
                  The Implementation Learning Series is six hands-on parts. Choose a role to
                  highlight your route through it.
                </p>
                <ToggleGroup
                  type="single"
                  variant="outline"
                  value={role}
                  onValueChange={(v) => v && setRole(v)}
                  className="flex-wrap"
                  aria-label="Choose your role"
                >
                  {roles.map((r) => (
                    <ToggleGroupItem key={r.id} value={r.id}>
                      {r.label}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
                <div className="grid gap-4 md:grid-cols-2">
                  {modules.map((m) => {
                    const inPath = activeRole.path.includes(m.n)
                    return (
                      <Card
                        key={m.n}
                        className={`gap-3 py-5 shadow-none ${inPath ? "border-2 border-primary" : "opacity-60"}`}
                      >
                        <CardHeader className="gap-2">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-sm text-muted-foreground">Part {m.n}</span>
                            {inPath && <Badge>In your path</Badge>}
                          </div>
                          <CardTitle className="text-lg leading-snug">{m.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                          Deliverable: {m.deliverable}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
                <Button variant="outline" asChild>
                  <a href={links.tutorial} target="_blank" rel="noreferrer">
                    <Github /> Open the tutorial repository <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------------- WHEN */}
        <section id="when" className={sectionShell}>
          <div className={sectionGrid}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className={sectionWord}>When</h2>
              <p className={sectionQuestion}>When is it the right move, and when is it ready?</p>
            </div>

            <div className="min-w-0 space-y-20">
              <div className="space-y-6">
                <h3 className={h3}>Signals that you need it</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="shadow-none">
                    <CardHeader>
                      <CardTitle className="text-xl">Reach for Nexus when</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 text-sm leading-relaxed">
                        {signals.yes.map((s) => (
                          <li key={s} className="flex gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="shadow-none">
                    <CardHeader>
                      <CardTitle className="text-xl">Hold off when</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 text-sm leading-relaxed">
                        {signals.wait.map((s) => (
                          <li key={s} className="flex gap-2">
                            <X className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <p className="max-w-[62ch] text-sm text-muted-foreground">
                  These signals are this site's reading of the framework, not text from the
                  specification.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>A sensible order of adoption</h3>
                <p className={prose}>
                  Start small. Prove the boundary on one bounded domain before widening it.
                </p>
                <ol className="max-w-[62ch] space-y-0 border-l-2 border-foreground">
                  {adoption.map((a) => (
                    <li key={a.step} className="relative pb-7 pl-8 last:pb-0">
                      <span className="absolute -left-[7px] top-2 size-3 rounded-full bg-primary" />
                      <p className="text-lg font-bold">{a.step}</p>
                      <p className="mt-1 font-serif text-lg text-muted-foreground">{a.text}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Three conformance profiles</h3>
                <p className={prose}>
                  You can only claim a profile your evidence supports. Documentation or design
                  intent alone is never enough, and conformance is not certification against any
                  regulation or standard.
                </p>
                <div className="grid gap-4 lg:grid-cols-3">
                  {profiles.map((p) => (
                    <Card key={p.name} className="shadow-none">
                      <CardHeader>
                        <CardDescription>{p.adds}</CardDescription>
                        <CardTitle className="font-mono text-xl">{p.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2.5 text-sm leading-relaxed">
                          {p.items.map((i) => (
                            <li key={i} className="flex gap-2">
                              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                              {i}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>A five-week study plan for a team</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-20">Week</TableHead>
                      <TableHead>Study</TableHead>
                      <TableHead>Team checkpoint</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studyPlan.map((w) => (
                      <TableRow key={w.week} className="align-top">
                        <TableCell className="text-lg font-extrabold">{w.week}</TableCell>
                        <TableCell className="whitespace-normal font-medium">{w.study}</TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">{w.checkpoint}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="space-y-6">
                <h3 className={h3}>Where the specification stands today</h3>
                <Alert>
                  <ShieldAlert />
                  <AlertTitle>Version 1.0.0-draft.1, a proposed baseline</AlertTitle>
                  <AlertDescription>
                    <p>
                      It is not a certification, a security assessment, or a claim that every
                      described control is deployed. A document describing a control is not
                      evidence that the control exists.
                    </p>
                  </AlertDescription>
                </Alert>
                <p className={prose}>
                  Fourteen design decisions still need an owner to ratify them. No implementation
                  may claim full v1.0 conformance while the four marked below remain open for its
                  deployment.
                </p>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-20">ID</TableHead>
                      <TableHead>Open decision</TableHead>
                      <TableHead className="w-40">Effect</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {openIssues.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell className="font-mono text-sm">{o.id}</TableCell>
                        <TableCell className="whitespace-normal">{o.issue}</TableCell>
                        <TableCell>
                          {o.critical ? (
                            <Badge>Blocks conformance</Badge>
                          ) : (
                            <span className="text-sm text-muted-foreground">Needs ratification</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------ FOOTER */}
      <footer className="border-t-4 border-foreground bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-3">
            <p className="text-xl font-bold tracking-tight">Greymatter Nexus Framework</p>
            <p className="max-w-[52ch] font-serif text-lg text-muted-foreground">
              Where AI proposes, humans approve, and the ledger proves what happened.
            </p>
            <p className="max-w-[60ch] text-sm text-muted-foreground">
              This site summarizes specification v1.0.0-draft.1 and Implementation Learning Series
              v1.1.0. The repositories are the authority. Nothing here is a certification or
              production security guidance.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <Button variant="outline" asChild>
              <a href={links.framework} target="_blank" rel="noreferrer">
                <Github /> Framework specification <ArrowUpRight />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={links.tutorial} target="_blank" rel="noreferrer">
                <BookOpen /> Implementation tutorial <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </footer>
    </TooltipProvider>
  )
}
