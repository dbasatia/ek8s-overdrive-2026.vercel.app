export interface SlideLink {
  label: string;
  url: string;
}

export interface SlideSection {
  heading?: string;
  body?: string;
  bullets?: string[];
  links?: SlideLink[];
}

export interface PatternRow {
  pattern: string;
  evidence: SlideLink[];
  action: string;
}

export interface Slide {
  id: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  duration?: string;
  presenter?: string;
  sections?: SlideSection[];
  patternTable?: PatternRow[];
  accent?: "leadership" | "technical" | "workshop" | "accent";
}

export const PRESENTATION_META = {
  title: "EK8S IaC/Operations Offsite",
  subtitle: "30-Minute Presentation",
  presenters: ["@mghani", "@rkaur119", "@lmasaya"],
  day: "Day 3 — Wednesday, April 22, 2026",
  time: "2:00 PM – 3:00 PM PST",
};

export const SLIDES: Slide[] = [
  {
    id: "title",
    kicker: "// EK8S OVERDRIVE 2026",
    title: "IaC / Operations",
    subtitle: "30-minute team retrospective on shared patterns and pain points",
    presenter: "@mghani · @rkaur119 · @lmasaya",
    duration: "30 min",
    accent: "leadership",
  },
  {
    id: "agenda",
    kicker: "// AGENDA",
    title: "What we&apos;ll cover",
    accent: "leadership",
    sections: [
      {
        bullets: [
          "Opening — What we&apos;ve been shipping (5 min)",
          "Pain Point 1 — Module changes are hard to refactor safely (8 min)",
          "Pain Point 2 — IAM permissions are always one step behind (8 min)",
          "Pain Point 3 — Platform-wide changes are operationally expensive (7 min)",
          "Wrap-up — Proposed patterns to adopt (2 min)",
        ],
      },
    ],
  },
  {
    id: "opening",
    kicker: "// OPENING · 5 MIN",
    title: "What we&apos;ve been shipping",
    subtitle: "@mghani",
    accent: "leadership",
    sections: [
      {
        body: "Setting the stage — volume and breadth of recent work across our core repos:",
        bullets: [
          "ek8s-tf-infra-env",
          "ek8s-iam-roles",
          "ek8s-secops-npd",
          "ek8s-platform-tooling-npd",
        ],
      },
      {
        heading: "Operating simultaneously across",
        bullets: [
          "Networking",
          "Access control",
          "Certificate management",
          "Platform tooling",
          "Tenant onboarding",
        ],
      },
      {
        body: "\"We&apos;ve been solving real problems fast — now let&apos;s talk about the patterns we&apos;re establishing and where we want to go.\"",
      },
    ],
  },
  {
    id: "pain-1",
    kicker: "// PAIN POINT 1 · 8 MIN",
    title: "Module changes are hard to refactor safely",
    subtitle: "@rkaur119",
    accent: "technical",
    sections: [
      {
        heading: "The pain point",
        body: "As Terraform modules grow, changing input types or restructuring resources mid-lifecycle is risky and disruptive.",
      },
      {
        heading: "Evidence",
        bullets: [
          "VPC peering input string → list required a dedicated MR with a `moved` block to avoid state destruction",
          "Two-step requester/accepter peering creates a dependency window between MRs that&apos;s easy to get wrong",
          "Custom networking rollout required coordinated changes across 3 repos + a rollback mid-way",
          "Custom networking module built generically from the start — a good counter-example",
        ],
        links: [
          {
            label: "ek8s-tf-infra-env !1474 — moved block",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1474",
          },
          {
            label: "!1549 → !1560 — two-step peering",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1549",
          },
          {
            label: "!2294 / !2295 — ENIConfig + enable flag",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-platform-tooling-npd/-/merge_requests/2294",
          },
          {
            label: "!2276 — rollback",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-platform-tooling-npd/-/merge_requests/2276",
          },
          {
            label: "!1433 — generic module done right",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1433",
          },
        ],
      },
    ],
  },
  {
    id: "pain-1-discussion",
    kicker: "// PAIN POINT 1 · DISCUSSION",
    title: "Discussion points",
    subtitle: "Module refactor safety",
    accent: "technical",
    sections: [
      {
        bullets: [
          "Should `moved` blocks be a team standard for all input type changes in shared modules? What&apos;s the process for communicating these before merging?",
          "Should we define a checklist for \"what makes a good EK8S TF module\" — input design, naming conventions, state safety — so new modules are refactor-friendly from day one?",
          "Two-step peering works but creates a coordination gap. Better approach: single MR with a conditional accepter block gated on a known peering connection ID?",
          "Multi-repo features (infra + tooling + secops) have no formal coordination today. Require a tracking issue or parent MR description linking all dependent changes?",
        ],
      },
    ],
  },
  {
    id: "pain-2",
    kicker: "// PAIN POINT 2 · 8 MIN",
    title: "IAM permissions are always one step behind",
    subtitle: "@lmasaya",
    accent: "technical",
    sections: [
      {
        heading: "The pain point",
        body: "Every new AWS service or Terraform resource → missing IAM permissions discovered only after a TFC apply fails in a live environment, often across all clusters simultaneously.",
      },
      {
        heading: "The servicequotas example",
        bullets: [
          "!388 added the initial permissions",
          "!389 was needed immediately after — `GetRequestedServiceQuotaChange` called silently by Terraform during read/refresh",
          "Same pattern repeated: `ec2:DescribeVpcAttribute`, `ec2:RevokeSecurityGroupIngress`, Route53 Resolver association, `describeTargetHealth`",
          "Real cost: failed applies, unplanned IAM MRs, context-switching mid-feature",
        ],
        links: [
          {
            label: "ek8s-iam-roles !388 — initial permissions",
            url: "https://gitlab.com/lululemon/lululemon-internal/enterprise-kubernetes/ek8s-iam-roles/-/merge_requests/388",
          },
          {
            label: "!389 — reactive follow-up",
            url: "https://gitlab.com/lululemon/lululemon-internal/enterprise-kubernetes/ek8s-iam-roles/-/merge_requests/389",
          },
          {
            label: "!379 — describeTargetHealth",
            url: "https://gitlab.com/lululemon/lululemon-internal/enterprise-kubernetes/ek8s-iam-roles/-/merge_requests/379",
          },
        ],
      },
    ],
  },
  {
    id: "pain-2-discussion",
    kicker: "// PAIN POINT 2 · DISCUSSION",
    title: "Discussion points",
    subtitle: "IAM reactive loop",
    accent: "technical",
    sections: [
      {
        bullets: [
          "Pre-flight checklist for new AWS service integrations covering create/update AND Terraform&apos;s read/refresh calls. Make it a PR requirement?",
          "Should IAM permissions be added in the same MR as the module they require, rather than as a follow-up? What does that workflow look like across separate repos?",
          "The servicequotas work surfaced a Checkov skip (CKV_AWS_111). Do we have a consistent team policy for skip vs. remediate, and where should that be documented?",
        ],
      },
    ],
  },
  {
    id: "pain-3",
    kicker: "// PAIN POINT 3 · 7 MIN",
    title: "Platform-wide changes are operationally expensive",
    subtitle: "@mghani",
    accent: "technical",
    sections: [
      {
        heading: "The pain point",
        body: "Rolling out a platform-wide change requires many individual MRs, manual coordination across clusters, and sometimes a revert-and-redo cycle.",
      },
      {
        heading: "Evidence",
        bullets: [
          "EKS access entries — !1511 touched 23 files + parallel IAM iteration through 4 MRs including a revert",
          "Kyverno policy reporter upgrade — 6+ identical MRs, one per cluster, for a single version bump",
          "v2 ACM certificate rollout — same pattern, one MR per cluster",
          "CODEOWNERS was a good governance step but doesn&apos;t solve the multiplication problem",
        ],
        links: [
          {
            label: "!1511 — EKS access entries (23 files)",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1511",
          },
          {
            label: "!382 → !383 → !384 → !385 — IAM revert cycle",
            url: "https://gitlab.com/lululemon/lululemon-internal/enterprise-kubernetes/ek8s-iam-roles/-/merge_requests/382",
          },
          {
            label: "!2215–!2220 — kyverno reporter (6 MRs)",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-platform-tooling-npd/-/merge_requests/2215",
          },
          {
            label: "!1505 — CODEOWNERS governance",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1505",
          },
        ],
      },
    ],
  },
  {
    id: "pain-3-discussion",
    kicker: "// PAIN POINT 3 · DISCUSSION",
    title: "Discussion points",
    subtitle: "Platform-wide change cost",
    accent: "technical",
    sections: [
      {
        bullets: [
          "IAM revert cycle → need a safer testing path before `main`. Could a dedicated sandbox TFC workspace serve as staging for IAM policy iteration?",
          "The `authentication_mode` staged rollout in !1511 is a good pattern. Formalize a \"cluster readiness\" flag in tfvars for cluster-by-cluster rollouts without an MR per cluster?",
          "Kyverno and ACM each required 6+ near-identical MRs. Could `for_each` over a cluster list reduce this to a single MR for future rollouts?",
          "Should we extend CODEOWNERS coverage to `modules/stack` and environment-level tfvars directories, not just `modules/`?",
        ],
      },
    ],
  },
  {
    id: "wrap-up",
    kicker: "// WRAP-UP · 2 MIN",
    title: "Proposed patterns to adopt",
    accent: "accent",
    patternTable: [
      {
        pattern: "`moved` blocks for input type refactors",
        evidence: [
          {
            label: "!1474",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1474",
          },
        ],
        action: "Formalize as team standard",
      },
      {
        pattern: "`import` block for state recovery",
        evidence: [
          {
            label: "!1538",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1538",
          },
          {
            label: "!1540",
            url: "https://gitlab.com/lululemon/ccis/tech-infrastructure-can/ek8s/ek8s-tf-infra-env/-/merge_requests/1540",
          },
        ],
        action: "Document in runbook",
      },
      {
        pattern: "IAM permissions co-located with module",
        evidence: [{ label: "Partially done", url: "" }],
        action: "Define as a PR checklist item",
      },
      {
        pattern: "CODEOWNERS on `modules/`",
        evidence: [{ label: "Done in both repos", url: "" }],
        action: "Extend to `modules/stack`",
      },
      {
        pattern: "Opt-in feature flags in `modules/stack`",
        evidence: [{ label: "ACM quotas, authentication_mode", url: "" }],
        action: "Adopt for all new platform features",
      },
      {
        pattern: "Multi-repo change tracking",
        evidence: [{ label: "Ad hoc today", url: "" }],
        action: "Require linked MRs in description",
      },
    ],
  },
  {
    id: "appendix-a",
    kicker: "// APPENDIX · A",
    title: "ArgoCD sync window management is fragile",
    subtitle: "Alternate pain point — discussion backup",
    accent: "workshop",
    sections: [
      {
        heading: "Evidence",
        bullets: [
          "Deny window for ek8s-npd-admin (!1628)",
          "Broken operator fixed immediately after (!1572)",
          "Deny window removed (!1573)",
          "Perf sync window extended (!1754)",
          "Manual sync for Rancher required its own fix (!1671 → !1675)",
        ],
      },
      {
        heading: "Potential discussion",
        body: "Do we have a canonical reference for what sync windows exist and why? Should sync window config be templated per cluster type rather than managed ad hoc per MR?",
      },
    ],
  },
  {
    id: "appendix-b",
    kicker: "// APPENDIX · B",
    title: "Tenant onboarding touches too many repos",
    subtitle: "Alternate pain point — discussion backup",
    accent: "workshop",
    sections: [
      {
        heading: "Evidence",
        body: "Onboarding a single team (MWAP, rise, asklulu) consistently requires MRs across ek8s-secops-npd (namespace/RBAC), ek8s-platform-tooling-npd (gateway hosts, Istio config), ek8s-iam-roles (OIDC role), and ek8s-tf-infra-env (certs, DNS).",
        bullets: [
          "asklulu onboarding alone spanned 9+ MRs across 3 repos",
        ],
      },
      {
        heading: "Potential discussion",
        body: "The `onboarding` skill in ek8s-ai-framework is meant to address this. Is it being used? What gaps remain between the skill and the actual work required?",
      },
    ],
  },
  {
    id: "appendix-c",
    kicker: "// APPENDIX · C",
    title: "Resource quota management has no lifecycle",
    subtitle: "Alternate pain point — discussion backup",
    accent: "workshop",
    sections: [
      {
        heading: "Evidence",
        bullets: [
          "ek8s namespace quotas: set (!1814) → update (!1815) → remove (!1850) within a month",
          "argo-rollouts quota + limitrange: hotfix (!2277) followed by limits update (!2278)",
        ],
      },
      {
        heading: "Potential discussion",
        body: "Should resource quotas and limitranges be driven by a shared defaults module with per-namespace overrides, rather than hand-crafted per namespace? How do we prevent quota churn from becoming a recurring operational burden?",
      },
    ],
  },
  {
    id: "appendix-d",
    kicker: "// APPENDIX · D",
    title: "Platform tooling rollouts lack a rollback plan",
    subtitle: "Alternate pain point — discussion backup",
    accent: "workshop",
    sections: [
      {
        heading: "Evidence",
        bullets: [
          "Custom networking on sbx-west: enabled (!2075) → reverted (!2053) → re-enabled with ENIConfig (!2294/!2295) → rolled back again (!2276) → finally landed",
          "ai-framework submodule integration (!2239) reverted (!2254) shortly after merging",
        ],
      },
      {
        heading: "Potential discussion",
        body: "Should complex platform changes require a written rollback procedure in the MR description before they can be merged? Could feature flags (enabled = false defaults) reduce blast radius enough that a revert MR is rarely needed?",
      },
    ],
  },
  {
    id: "closing",
    kicker: "// END",
    title: "Discussion &amp; next steps",
    subtitle: "What do we commit to before we leave Seattle?",
    accent: "accent",
    sections: [
      {
        bullets: [
          "Pick 2–3 patterns from the wrap-up to formalize this quarter",
          "Assign an owner for each",
          "Follow up in the next team retro",
        ],
      },
    ],
  },
];
