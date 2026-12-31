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
  technology: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  servicesUsed: string[];
  engagementModel: string;
}

export const SITE_INFO = {
  companyName: "Happygd Technology PLT",
  shortName: "HAPPYGD",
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
    id: "backend-development",
    title: "Backend Development (Node.js & .NET)",
    summary:
      "Reliable, maintainable server-side software built with Node.js and .NET, alongside ongoing support and enhancement for existing PHP systems.",
    capabilities: [
      "Custom backend development (Node.js & .NET)",
      "Existing & legacy system enhancement (including PHP)",
      "Database development",
      "Backend troubleshooting",
    ],
    idealFor:
      "Businesses building new Node.js or .NET backend services, or maintaining and modernizing existing PHP and .NET applications.",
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
    id: "payment-gateway-dotnet7",
    sector: "Retail & Distribution",
    market: "Malaysia",
    technology: ".NET 7",
    title: "Payment Gateway Integration",
    challenge:
      "Businesses needed a dependable backend integration to process online payments and keep transaction statuses aligned with internal order records.",
    solution:
      "Implemented payment gateway integration on .NET 7 to handle payment requests, status callbacks, and order record updates.",
    outcome:
      "Established a consistent payment processing flow between customer transactions and internal business records.",
    servicesUsed: ["Backend Development (Node.js & .NET)", "API & System Integration"],
    engagementModel: "System Integration",
  },
  {
    id: "campaign-crm-php",
    sector: "Marketing & Sales Operations",
    market: "Malaysia",
    technology: "PHP",
    title: "Campaign & CRM System",
    challenge:
      "Campaign inquiries and customer follow-ups needed a structured system to organize leads and track customer interactions in one place.",
    solution:
      "Built and maintained a PHP-based campaign and CRM application to manage lead records, campaign tracking, and customer follow-up workflows.",
    outcome:
      "Provided teams with a centralized system for managing campaign leads and customer relationship records.",
    servicesUsed: ["Backend Development (Node.js & .NET)", "Business Process Automation"],
    engagementModel: "Project-Based Development",
  },
  {
    id: "mlm-system-php",
    sector: "Enterprise Operations",
    market: "Malaysia",
    technology: "PHP",
    title: "MLM System",
    challenge:
      "Multi-level member structures and commission tracking required structured backend logic and reliable data handling across member tiers.",
    solution:
      "Supported and enhanced a PHP-based MLM system covering member hierarchy management, commission calculations, and operational reporting.",
    outcome:
      "Maintained dependable day-to-day operation of member and commission workflows.",
    servicesUsed: ["Backend Development (Node.js & .NET)", "Software Maintenance & Technical Support"],
    engagementModel: "Project-Based Development & Maintenance",
  },
  {
    id: "ewallet-nodejs",
    sector: "Enterprise Operations",
    market: "Malaysia",
    technology: "Node.js",
    title: "E-Wallet System",
    challenge:
      "Digital wallet operations required a responsive backend service to record user balances, wallet transactions, and account activity.",
    solution:
      "Developed backend services in Node.js to handle e-wallet balance updates, transaction records, and API endpoints for connected applications.",
    outcome:
      "Delivered a structured Node.js backend supporting e-wallet transactions and account tracking.",
    servicesUsed: ["Backend Development (Node.js & .NET)", "API & System Integration"],
    engagementModel: "Project-Based Development",
  },
];
