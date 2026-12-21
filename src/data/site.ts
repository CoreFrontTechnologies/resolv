export const SITE = {
  brand: "Resolv",
  tagline: "Customer experience and lifecycle work, mapped stage by stage.",
  legalEntity:
    "Resolv is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.",
  address: {
    line1: "8 The Green",
    line2: "STE A",
    cityStateZip: "Dover, DE 19901",
    country: "United States",
    note: "Company address, not a visitor office.",
  },
  navLinks: [
    { label: "Services", href: "/services/" },
    { label: "Industries", href: "/industries/" },
    { label: "Our approach", href: "/approach/" },
    { label: "Work", href: "/work/" },
    { label: "Insights", href: "/insights/" },
    { label: "About", href: "/about/" },
    { label: "FAQs", href: "/faqs/" },
    { label: "Contact", href: "/contact/" },
  ],
  primaryCta: {
    label: "Map a customer journey",
    href: "/contact/",
  },
  secondaryCta: {
    label: "See an illustrative scenario",
    href: "/work/",
  },
};

export interface HeroStage {
  id: string;
  label: string;
  stageNumber: string;
  owner: string;
  channel: string;
  customerMoment: string;
  connectedArtifact: string;
  humanDecision: string;
  ruleStatus: "Human approval" | "Stage handoff" | "Open question";
}

export const HERO_STAGES: HeroStage[] = [
  {
    id: "join",
    label: "Join",
    stageNumber: "01",
    owner: "Product & Lifecycle",
    channel: "Checkout + Welcome Email",
    customerMoment:
      "Customer completes signup and expects confirmation of what they bought and what happens first.",
    connectedArtifact: "Welcome message #1 (Trigger: signup complete; Stop: first login)",
    humanDecision: "Lifecycle owner approves copy changes before template updates.",
    ruleStatus: "Human approval",
  },
  {
    id: "first-use",
    label: "First use",
    stageNumber: "02",
    owner: "Product Onboarding",
    channel: "In-app + Getting-started guide",
    customerMoment:
      "Customer tries to complete their first task and compares product steps with the inbox note.",
    connectedArtifact: "Help-center outline: First-week setup checklist",
    humanDecision: "Product & support agree on exit criteria before triggering day-3 check-in.",
    ruleStatus: "Stage handoff",
  },
  {
    id: "need-help",
    label: "Need help",
    stageNumber: "03",
    owner: "Support Operations",
    channel: "Help Center + Support Queue",
    customerMoment:
      "Customer hits friction—how-to and billing questions arrive in the same inbox.",
    connectedArtifact: "Contact taxonomy + Supervised draft pattern (billing vs. how-to)",
    humanDecision: "Authorized agent accepts, edits, or rejects draft before sending.",
    ruleStatus: "Human approval",
  },
  {
    id: "resolve",
    label: "Resolve",
    stageNumber: "04",
    owner: "Support Lead",
    channel: "Support Queue",
    customerMoment:
      "Issue is closed only when the agreed resolution definition is met—not merely labeled closed.",
    connectedArtifact: "Resolution definition sheet + Escalation log",
    humanDecision: "Human reviewer confirms closure criteria and tags edge cases.",
    ruleStatus: "Stage handoff",
  },
  {
    id: "renew-or-leave",
    label: "Renew or leave",
    stageNumber: "05",
    owner: "Subscription Operator",
    channel: "Billing Notice + Support Queue",
    customerMoment:
      "Customer approaches renewal, pauses, or asks to cancel.",
    connectedArtifact: "Renewal notice stop-rule + VoC coded theme note",
    humanDecision: "Save offers or exceptions require named human escalation.",
    ruleStatus: "Open question",
  },
];
