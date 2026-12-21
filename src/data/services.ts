export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  description: string;
  shortSummary: string;
  whoItIsFor: string;
  jobToBeDone: string;
  included: string[];
  excluded: string[];
  deliverables: string[];
  clientSupplies: string[];
  howCarriedOut: string[];
  howMeasured: string;
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "journey-mapping",
    number: "01",
    title: "Journey mapping",
    shortTitle: "Journey mapping",
    eyebrow: "SERVICE 01 · STAGE DEFINITION",
    headline: "Write the stages a customer actually moves through.",
    description:
      "Resolv writes the stages a customer passes through, who owns each handoff, and where the path is still a guess.",
    shortSummary:
      "Name the customer's stages, entry and exit points, handoff owners, and open questions before rewriting anything.",
    whoItIsFor:
      "Teams whose current map is a funnel graphic that support staff do not recognize.",
    jobToBeDone:
      "Stages named after departments hide the moment the customer is actually in. Mapping is the work of naming that moment before any rewrite.",
    included: [
      "A stage list with entry and exit.",
      "The channel a customer uses at each stage.",
      "Handoffs and known break points.",
      "Questions the map is not allowed to answer yet.",
    ],
    excluded: [
      "A redesigned product or website.",
      "A measured drop in support cost or churn.",
      "Software implementation.",
    ],
    deliverables: [
      "Journey map.",
      "Editable stage definitions.",
      "Break-point list.",
      "Open questions.",
    ],
    clientSupplies: [
      "The offer the customer thinks they bought.",
      "Who handles each current channel.",
      "Any stage language already used in the product.",
    ],
    howCarriedOut: [
      "Read the path a new customer can see without an account.",
      "Interview the people who receive the handoffs.",
      "Write stages in the customer's task language, not the organizational chart.",
      "Review the map with support and lifecycle together.",
    ],
    howMeasured:
      "The map is useful when a teammate can name the stage, the owner, and the next handoff without needing a new slide. It is not scored as a change in cost or churn.",
    faqs: [
      {
        q: "How many stages do you draw?",
        a: "As many as the path supports, and no more. The illustrative scenario uses five because that is the sample plan, not a rule for every company.",
      },
      {
        q: "Does this replace our product roadmap or marketing funnel?",
        a: "No. It gives support, product, and lifecycle teams a shared stage vocabulary so their separate work points to the same customer moments.",
      },
    ],
    relatedSlugs: ["support-and-resolution-audits", "onboarding-and-lifecycle-messages"],
  },
  {
    slug: "support-and-resolution-audits",
    number: "02",
    title: "Support and resolution audits",
    shortTitle: "Support & resolution audits",
    eyebrow: "SERVICE 02 · QUEUE CLASSIFICATION",
    headline: "Agree what a resolved conversation actually means.",
    description:
      "Review a sample of conversations against the journey stages and write down how a contact is classified and closed.",
    shortSummary:
      "Review a permissioned sample of conversations, build a consistent contact taxonomy, and define response and resolution.",
    whoItIsFor:
      "Teams that export support tickets and still argue about what a resolved conversation means.",
    jobToBeDone:
      "Without a shared definition, a faster average can simply be a change in labeling. The audit fixes the labels before anyone talks about speed.",
    included: [
      "A sample review tied to journey stages.",
      "A contact taxonomy the team can apply consistently.",
      "Definitions for first response and resolution.",
      "A list of contacts the sample cannot represent.",
    ],
    excluded: [
      "Staffing or taking over the inbox.",
      "A measured drop in support cost.",
      "A measured drop in churn.",
    ],
    deliverables: [
      "Sample-review note.",
      "Contact taxonomy.",
      "Definition sheet for response and resolution.",
      "Gaps the sample leaves open.",
    ],
    clientSupplies: [
      "A sample of conversations they are allowed to share.",
      "Current queue status names.",
      "Who is allowed to close a conversation.",
    ],
    howCarriedOut: [
      "Agree on the sample and what it leaves out.",
      "Read the sample against the journey stages.",
      "Write taxonomy and closure rules in the team's language.",
      "Check the rules on a second sample before treating them as stable.",
    ],
    howMeasured:
      "Progress means that two reviewers can apply the taxonomy and use the written definition of first response. Time in the queue is described only after that definition exists.",
    faqs: [
      {
        q: "Do you need our full archive?",
        a: "No. The work uses a sample the client is permitted to share. A sample is not a census, and the note says so.",
      },
      {
        q: "Can you tell us what the queue costs?",
        a: "Resolv does not invent a support-cost figure or claim a measured drop in support cost.",
      },
    ],
    relatedSlugs: ["journey-mapping", "help-center-architecture"],
  },
  {
    slug: "help-center-architecture",
    number: "03",
    title: "Help-center architecture",
    shortTitle: "Help-center architecture",
    eyebrow: "SERVICE 03 · SELF-SERVICE STRUCTURE",
    headline: "Organize the help center around the customer's question.",
    description:
      "Organize the help center around journey stages, with outlines, owners, and a rule for what should not become an article.",
    shortSummary:
      "Map existing articles to journey stages, write outlines for sample-backed gaps, and name what stays human.",
    whoItIsFor:
      "Teams whose help center is a long list of pages that do not match the reasons customers contact them.",
    jobToBeDone:
      "Articles written from the product menu can miss the question the customer actually typed. Architecture starts from journey stages and conversation samples, then determines what deserves an outline.",
    included: [
      "A help-center map tied to journey stages.",
      "Article types and an outline template.",
      "An owner for each section.",
      "A rule for questions that should stay with a person.",
    ],
    excluded: [
      "Publishing a full library unless separately scoped.",
      "Choosing or installing a help-center product.",
      "A claim that articles will deflect a stated share of contacts.",
    ],
    deliverables: [
      "Section map.",
      "Outline template.",
      "Ownership table.",
      "List of questions that stay human.",
    ],
    clientSupplies: [
      "Current help center or confirmation that none exists.",
      "Who may publish.",
      "Topics legal or product teams have already closed.",
    ],
    howCarriedOut: [
      "Place existing articles on journey stages.",
      "Compare that placement with the contact sample.",
      "Write outlines only for gaps the sample supports.",
      "Name the owner and review rule before an outline is considered ready.",
    ],
    howMeasured:
      "The architecture is usable when each outline names its stage, owner, and the question it answers. Article counts are scope, not a deflection result.",
    faqs: [
      {
        q: "Do you write every article?",
        a: "The default deliverable is the map and the outlines. Full drafts are separate work.",
      },
      {
        q: "Will a better help center cut our support cost?",
        a: "That is not a result Resolv claims.",
      },
    ],
    relatedSlugs: ["support-and-resolution-audits", "supervised-draft-replies"],
  },
  {
    slug: "supervised-draft-replies",
    number: "04",
    title: "Supervised draft replies",
    shortTitle: "Supervised draft replies",
    eyebrow: "SERVICE 04 · HUMAN-IN-THE-LOOP RULES",
    headline: "Prepare better reply patterns without removing human judgment.",
    description:
      "Prepare reply patterns and human handoff rules. Drafts are not autonomous agents, and a draft is not a sent reply.",
    shortSummary:
      "Write reply patterns, prohibited-statement lists, and clear human handoff rules so a named person decides what is sent.",
    whoItIsFor:
      "Teams that want help drafting repetitive replies but still need a person to decide what goes out.",
    jobToBeDone:
      "A suggested reply can sound finished. Without a handoff rule, someone may send it without review—or nobody knows who should act.",
    included: [
      "Reply patterns for contact types in scope.",
      "Human handoff rules, including who may send.",
      "A list of statements a draft may not make.",
      "Escalation paths for cases a pattern must not handle.",
    ],
    excluded: [
      "An autonomous agent that sends or closes conversations.",
      "Unattended coverage of the inbox.",
      "A promise that drafts will shorten handle time.",
    ],
    deliverables: [
      "Pattern library.",
      "Handoff and escalation rules.",
      "Prohibited-statement list.",
      "Review log template.",
    ],
    clientSupplies: [
      "The person authorized to send.",
      "Claims the company must not make.",
      "Examples of replies already considered acceptable.",
    ],
    howCarriedOut: [
      "Limit the contact types a draft may address.",
      "Write the handoff rule, including pause and escalate.",
      "Draft patterns against that rule.",
      "Have the sender accept, edit, or reject a sample before reuse.",
    ],
    howMeasured:
      "Record whether a person accepted, edited, or rejected a draft and whether escalation followed the rule. Send rate is not a success figure.",
    faqs: [
      {
        q: "Is this an agent that answers customers?",
        a: "No. Drafts are not autonomous agents. A named person applies the handoff rule and is the one who may send.",
      },
      {
        q: "Can the draft close the conversation?",
        a: "Only if the human rule permits it and the authorized person actually closes it. The draft does not close anything by itself.",
      },
    ],
    relatedSlugs: ["support-and-resolution-audits", "help-center-architecture"],
  },
  {
    slug: "onboarding-and-lifecycle-messages",
    number: "05",
    title: "Onboarding and lifecycle messages",
    shortTitle: "Onboarding & lifecycle",
    eyebrow: "SERVICE 05 · TRIGGER & STOP RULES",
    headline: "Give every customer message a stage, trigger, and reason to stop.",
    description:
      "Map onboarding and later lifecycle messages to journey stages, with a trigger, stop rule, and approver.",
    shortSummary:
      "Attach welcome, onboarding, renewal, and billing notices to journey stages with explicit triggers, stop rules, and approvers.",
    whoItIsFor:
      "Teams sending welcome series, renewal notes, or failed-payment messages from separate calendars.",
    jobToBeDone:
      "Messages pile up because each one had a reason on the day it was written. Resolv gives every message a stage, a trigger, and a reason to stop.",
    included: [
      "A message map by journey stage.",
      "Trigger and stop rules.",
      "An approval owner for each message.",
      "Plain-language copy notes for messages in scope.",
    ],
    excluded: [
      "Sending the messages on the client's behalf by default.",
      "A claimed change in retention or churn.",
      "Unlimited versions for every segment.",
    ],
    deliverables: [
      "Message map.",
      "Trigger and stop sheet.",
      "Copy notes.",
      "Approval list.",
    ],
    clientSupplies: [
      "The system that would send the message and who can edit it.",
      "Segments the business can actually identify.",
      "Words legal or brand teams have already banned.",
    ],
    howCarriedOut: [
      "List messages already being sent.",
      "Attach each to a stage or mark it for removal.",
      "Write the trigger and stop rule before the copy.",
      "Approve one stage end to end before treating the map as the program.",
    ],
    howMeasured:
      "A message is ready when it has a stage, trigger, stop rule, and approver. Opens and clicks can be reported from the client's tool later. They are not a retention result or a measured drop in churn.",
    faqs: [
      {
        q: "Do you build the automation?",
        a: "Not by default. The deliverable is the map and rules. Building them in a tool is separate work, only if agreed.",
      },
      {
        q: "Can you promise more renewals?",
        a: "No. The service can make messages traceable. It cannot promise a renewal, a save, or a churn result.",
      },
    ],
    relatedSlugs: ["journey-mapping", "voice-of-customer-and-retention-analysis"],
  },
  {
    slug: "voice-of-customer-and-retention-analysis",
    number: "06",
    title: "Voice-of-customer and retention analysis",
    shortTitle: "VoC & retention analysis",
    eyebrow: "SERVICE 06 · SOURCE-BACKED ANALYSIS",
    headline: "Keep every customer theme connected to its source.",
    description:
      "Code what customers say about staying or leaving, and keep each theme tied to a source. This is analysis, not a churn result.",
    shortSummary:
      "Build a coding frame, tie themes back to source conversations, and document sample limits without inventing churn rates.",
    whoItIsFor:
      "Teams that have customer quotes in a presentation but no way to find the conversation a quote came from.",
    jobToBeDone:
      "A vivid complaint is not a rate. Retention analysis here means a coded sample with sources, limits, and questions still unanswered.",
    included: [
      "A coding frame for the sample.",
      "Themes linked back to source conversations.",
      "A note on what would count as a retention question.",
      "Sample limitations written alongside the themes.",
    ],
    excluded: [
      "A measured drop in churn.",
      "A measured drop in support cost.",
      "A survey or interview program that was not actually conducted.",
    ],
    deliverables: [
      "Coding frame.",
      "Theme note with sources.",
      "Unanswered questions.",
      "Sample-limitations note.",
    ],
    clientSupplies: [
      "Conversations or survey exports they are permitted to share.",
      "Current definitions of an active customer and a cancellation.",
      "The decision the analysis is meant to inform.",
    ],
    howCarriedOut: [
      "Write the decision the analysis is for.",
      "Code the sample against the journey stages.",
      "Keep every theme attached to a source.",
      "State what the sample cannot say about churn or cost.",
    ],
    howMeasured:
      "The analysis is sound when a reader can open a theme and find its source. It must not be converted into an unsupported retention or support-cost claim.",
    faqs: [
      {
        q: "Will you publish a churn percentage?",
        a: "No. Resolv does not publish a churn percentage or claim a measured drop in churn or support cost.",
      },
      {
        q: "Are a handful of quotes enough?",
        a: "Quotes can illustrate a theme. They are not a rate. The deliverable distinguishes between the two.",
      },
    ],
    relatedSlugs: ["support-and-resolution-audits", "onboarding-and-lifecycle-messages"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
