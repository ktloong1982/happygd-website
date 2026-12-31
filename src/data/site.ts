export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
  idealFor: string;
}

export interface StrengthItem {
  title: string;
  description: string;
}

export interface EngagementModel {
  title: string;
  description: string;
  focus: string;
}

export interface CaseStudy {
  id: string;
  sector: string;
  market: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  servicesUsed: string[];
  engagementModel: string;
}

export const SITE_INFO = {
  companyName: "Happygd Technology PLT",
  shortName: "Happygd",
  positioning: "Your Technology Solutions Partner",
  tagline: "Building, Integrating and Supporting Business Technology.",
  heroSupportingText:
    "Helping businesses build, integrate and maintain reliable technology solutions.",
  email: "info@happygd-tech.com",
  websiteUrl: "https://happygd-tech.com",
  officeAddress: "8trium, M1-05-01, Sri Damansara, KL",
  experience: "More than 5 years",
  markets: ["Malaysia", "Singapore"],
  businessModel:
    "A core-led technology service provider supported by project-based technical collaborators.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact Us", href: "/contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "dotnet-backend-development",
    title: ".NET Backend Development",
    summary:
      "Reliable, maintainable server-side software engineered for core business operations and long-term system stability.",
    capabilities: [
      "Custom backend development",
      "Existing system enhancement",
      "Database development",
      "Backend troubleshooting",
    ],
    idealFor:
      "Businesses running or expanding .NET applications that require structured engineering and dependable backend performance.",
  },
  {
    id: "api-system-integration",
    title: "API & System Integration",
    summary:
      "Connect internal platforms, external services, and payment workflows so business data moves accurately across systems.",
    capabilities: [
      "REST API development",
      "Third-party API integration",
      "Payment system integration",
      "Data synchronization",
    ],
    idealFor:
      "Organizations eliminating manual data re-entry by linking operational software, partner APIs, and payment gateways.",
  },
  {
    id: "software-maintenance-support",
    title: "Software Maintenance & Technical Support",
    summary:
      "Ongoing application care, root-cause investigation, and incremental improvements to keep production systems dependable.",
    capabilities: [
      "Application maintenance",
      "Bug investigation",
      "Backend troubleshooting",
      "System enhancement",
    ],
    idealFor:
      "Teams that need consistent technical continuity and responsive issue resolution for live business applications.",
  },
  {
    id: "business-process-automation",
    title: "Business Process Automation",
    summary:
      "Streamline repetitive operational tasks and connect disconnected business tools into structured, repeatable workflows.",
    capabilities: [
      "Workflow automation",
      "Data processing automation",
      "Business application integration",
    ],
    idealFor:
      "Growing companies looking to reduce manual bottlenecks, improve data consistency, and free staff for higher-value work.",
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    summary:
      "Practical integration of AI services into existing business software to assist document handling and operational workflows.",
    capabilities: [
      "AI service integration",
      "AI-assisted document processing",
      "Business workflow automation",
    ],
    idealFor:
      "Businesses seeking targeted, measurable AI capabilities embedded directly into their current systems without unnecessary complexity.",
  },
  {
    id: "qa-outsourcing",
    title: "QA Outsourcing",
    summary:
      "Structured quality assurance coverage across user flows and backend APIs to verify software reliability before release.",
    capabilities: [
      "Manual testing",
      "API testing",
      "Functional testing",
      "QA resource outsourcing",
    ],
    idealFor:
      "Product and engineering teams needing dedicated testing discipline alongside active development or release cycles.",
  },
];

export const WHY_CHOOSE_ITEMS: StrengthItem[] = [
  {
    title: "Flexible Engagement",
    description:
      "Engage us for focused project deliverables, ongoing maintenance, or targeted technical support without rigid overhead.",
  },
  {
    title: "Practical Technology Solutions",
    description:
      "We recommend and build proven, maintainable architectures aligned with your actual business workflows and budget.",
  },
  {
    title: "Direct Communication",
    description:
      "Work directly with core technical leads who understand your system context, priorities, and delivery timelines.",
  },
  {
    title: "Scalable Project Resources",
    description:
      "Our core-led delivery model brings in vetted project-based technical collaborators when scope or timelines require additional capacity.",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    title: "Project-Based Development",
    focus: "Defined Scope & Deliverables",
    description:
      "End-to-end implementation of new backend modules, integrations, or automation workflows with clear milestones.",
  },
  {
    title: "Monthly Maintenance",
    focus: "Ongoing System Stability",
    description:
      "Scheduled application upkeep, dependency updates, monitoring, and continuous minor enhancements for live systems.",
  },
  {
    title: "System Integration",
    focus: "Connected Operations",
    description:
      "Targeted engineering to connect APIs, payment gateways, and third-party platforms with your core business software.",
  },
  {
    title: "Technical Support",
    focus: "Issue Investigation & Resolution",
    description:
      "Dedicated backend troubleshooting, bug investigation, and operational assistance when your team needs reliable expertise.",
  },
  {
    title: "QA Outsourcing",
    focus: "Release Confidence",
    description:
      "Structured manual, functional, and API testing resources integrated into your development and release process.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "payment-order-integration",
    sector: "Retail & Distribution",
    market: "Malaysia",
    title: "Payment Gateway & Order System Synchronization",
    challenge:
      "Disconnected ordering and payment platforms required manual reconciliation across finance and operations teams, creating delays and data entry errors.",
    solution:
      "Built a custom .NET integration service with REST APIs and webhook handlers to synchronize order statuses, payment confirmations, and settlement records automatically.",
    outcome:
      "Eliminated manual order reconciliation and established reliable, real-time data consistency between customer-facing channels and internal accounting workflows.",
    servicesUsed: [".NET Backend Development", "API & System Integration"],
    engagementModel: "System Integration",
  },
  {
    id: "campaign-crm-system",
    sector: "Marketing & Sales Operations",
    market: "Malaysia",
    title: "Campaign & CRM System",
    challenge:
      "Customer inquiries, campaign leads, and follow-up statuses were tracked across separate spreadsheets and tools, making it difficult for teams to maintain a unified customer view.",
    solution:
      "Developed a centralized .NET backend and API-integrated campaign and CRM workflow that captures leads, automates follow-up routing, and keeps customer interaction records synchronized.",
    outcome:
      "Unified campaign tracking and customer relationship management into a single reliable workflow, reducing manual lead handoffs and improving visibility across teams.",
    servicesUsed: [
      ".NET Backend Development",
      "API & System Integration",
      "Business Process Automation",
    ],
    engagementModel: "Project-Based Development",
  },
  {
    id: "mlm-system-ewallet",
    sector: "Enterprise Operations",
    market: "Malaysia",
    title: "MLM System & E-Wallet Platform",
    challenge:
      "Managing multi-tier commission calculations, member hierarchies, and internal e-wallet transactions required strict data accuracy, auditability, and reliable backend performance.",
    solution:
      "Engineered and stabilized .NET backend services and database workflows for commission processing and e-wallet ledger tracking, backed by structured API and functional QA testing.",
    outcome:
      "Delivered accurate transaction and commission processing with dependable backend stability and consistent release verification.",
    servicesUsed: [
      ".NET Backend Development",
      "API & System Integration",
      "QA Outsourcing",
    ],
    engagementModel: "Project-Based Development & QA Outsourcing",
  },
];
