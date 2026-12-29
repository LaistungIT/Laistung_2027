export type ProjectCategory =
  | "Piping & Process Engineering"
  | "Oil & Gas"
  | "Refinery & Industrial Plants"
  | "Industrial Automation"
  | "Robotics & Production Lines"
  | "Airport Automation"
  | "Pharma Automation"
  | "Material Handling"
  | "Digital Transformation"
  | "PLC & SCADA"
  | "Software & IT Solutions"
  | "Engineering & System Integration";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  categories: ProjectCategory[];
  location: string;
  industry: string;
  client: string;
  status: "Published Case Study" | "Structured Case Study (Editable Template)";
  isAuthenticPhotography: boolean;
  imageAttributionNote: string;
  heroImage: string;
  gallery: { src: string; caption: string; isAuthentic: boolean }[];
  shortDescription: string;
  overview: string;
  scopeOfWork: string[];
  objectives: string[];
  challenges: string[];
  engineeringApproach: string[];
  technologies: string[];
  implementationStages: { phase: string; title: string; detail: string }[];
  results: string[];
  relatedSlugs: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Piping & Process Engineering",
  "Oil & Gas",
  "Refinery & Industrial Plants",
  "Industrial Automation",
  "Robotics & Production Lines",
  "Airport Automation",
  "Pharma Automation",
  "Material Handling",
  "Digital Transformation",
  "PLC & SCADA",
  "Software & IT Solutions",
  "Engineering & System Integration",
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "ain-dubai-automation",
    title: "Ain Dubai Automation Project",
    shortTitle: "Ain Dubai Project",
    categories: [
      "Industrial Automation",
      "PLC & SCADA",
      "Engineering & System Integration",
    ],
    location: "Dubai, United Arab Emirates",
    industry: "Landmark Infrastructure & Entertainment Engineering",
    client: "Managed by Laistung UAE Team (Confidential client specifics redacted)",
    status: "Published Case Study",
    isAuthenticPhotography: true,
    imageAttributionNote: "Authentic on-site engineering & commissioning photography by Laistung UAE team.",
    heroImage: "/img/images/aindubai.jpg",
    gallery: [
      {
        src: "/img/images/aindubai.jpg",
        caption: "Ain Dubai landmark complex in Dubai, UAE",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/ain-dubai-site-dubai1.jpg",
        caption: "Laistung field engineer inspecting internal structural access and cabling risers",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/ain-dubai-site-dubai2.jpg",
        caption: "Internal hub automation access platform and electrical distribution corridor",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/ain-dubai-site-dubai3.jpg",
        caption: "High-elevation structural and control system commissioning environment",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/ain-dubai-site-dubai4.jpg",
        caption: "On-site engineering verification within the Ain Dubai structure",
        isAuthentic: true,
      },
    ],
    shortDescription:
      "Large-scale landmark industrial automation and control integration featuring Allen Bradley PLC and Wonderware SCADA systems managed by Laistung's UAE team.",
    overview:
      "Our Team is immersed in the prestigious Ain Dubai Project under the expert management of our UAE team. Featuring the world's largest Ferris wheel, the project operates using state-of-the-art automation technology including an Allen Bradley PLC and a Wonderware SCADA system, demonstrating Laistung's capacity to execute large-scale, high-profile engineering challenges with strict quality, safety, and precision.",
    scopeOfWork: [
      "Allen Bradley PLC control architecture engineering and deployment",
      "Wonderware SCADA supervisory monitoring, diagnostics, and visualization",
      "On-site structural & electrical system integration across wheel subsystems",
      "Safety interlock verification, testing, and live operational commissioning",
    ],
    objectives: [
      "Deliver reliable supervisory monitoring and deterministic PLC control for a landmark mega-structure.",
      "Maintain strict adherence to international safety, quality, and operational precision standards.",
      "Enhance overall operational efficiency and diagnostic visibility for facility operators.",
    ],
    challenges: [
      "Coordinating industrial automation systems within a massive, elevated, multi-zone landmark structure.",
      "Ensuring zero-compromise operational safety, real-time telemetry accuracy, and high availability.",
      "[Editable CMS slot: Additional technical constraints to be expanded by Laistung UAE engineering team]",
    ],
    engineeringApproach: [
      "Deployed Allen Bradley PLC platforms paired with a centralized Wonderware SCADA supervisory layer.",
      "Conducted phased on-site inspection, cabling verification, and rigorous functional safety commissioning.",
      "Managed execution directly through Laistung's UAE engineering hub in Dubai Silicon Oasis.",
    ],
    technologies: [
      "Allen Bradley PLC",
      "Wonderware SCADA",
      "Industrial Safety Interlocks",
      "SCADA Telemetry & Diagnostics",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "UAE Engineering & System Architecture",
        detail: "Control philosophy alignment, Allen Bradley PLC mapping, and Wonderware SCADA screen engineering.",
      },
      {
        phase: "02",
        title: "On-Site Subsystem Integration",
        detail: "Structural riser inspection, control panel integration, and field instrumentation connectivity.",
      },
      {
        phase: "03",
        title: "Testing, Calibration & Commissioning",
        detail: "Rigorous safety, quality, and precision validation under live site conditions.",
      },
    ],
    results: [
      "Successfully deployed Allen Bradley PLC and Wonderware SCADA automation technologies for the landmark facility.",
      "Demonstrated Laistung's capability to execute large-scale, high-profile international engineering engagements.",
      "[Editable CMS slot: Verified performance metrics available upon client publication approval]",
    ],
    relatedSlugs: ["muscat-airport-fuel-system", "muscat-airport-ground-lighting"],
  },
  {
    slug: "muscat-airport-fuel-system",
    title: "Muscat International Airport Fuel Farm & Hydrant System Upgrade",
    shortTitle: "Muscat Airport Fuel System",
    categories: [
      "Airport Automation",
      "Oil & Gas",
      "Piping & Process Engineering",
      "Refinery & Industrial Plants",
      "PLC & SCADA",
    ],
    location: "Muscat, Sultanate of Oman",
    industry: "Aviation Fuel Infrastructure / Oil & Gas",
    client: "Muscat International Airport (Published project reference)",
    status: "Published Case Study",
    isAuthenticPhotography: true,
    imageAttributionNote: "Authentic site photography from Muscat Airport Fuel Farm & Hydrant System.",
    heroImage: "/img/images/muscat.jpg",
    gallery: [
      {
        src: "/img/images/muscat.jpg",
        caption: "Muscat International Airport terminal and aviation infrastructure",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/fuel-farm-muscat1.jpg",
        caption: "Elevated catwalk overview of aviation fuel storage tanks and loading bay",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/fuel-farm-muscat2.jpg",
        caption: "Fuel farm process containment and storage infrastructure",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/fuel-farm-muscat3.jpg",
        caption: "Muscat Airport fuel farm piping and field instrumentation layout",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal3.jpg",
        caption: "Apron fuel hydrant pit commissioning with Air Arabia aircraft and Muscat ATC tower",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal8.jpg",
        caption: "Jet A-1 process piping manifold, actuated valves, and field instrumentation check",
        isAuthentic: true,
      },
    ],
    shortDescription:
      "Substantial upgrade of Muscat International Airport's fuel farm and hydrant system using Siemens PLC, SCADA, advanced sensors, network overhaul, and OT cybersecurity.",
    overview:
      "Laistung spearheaded a substantial upgrade to Muscat International Airport's fuel farm and hydrant system. Leveraging state-of-the-art Siemens PLC and SCADA systems alongside advanced field sensors, a comprehensive industrial network overhaul, and strengthened cybersecurity measures, the initiative elevated fuel management precision, operational resilience, and aviation safety.",
    scopeOfWork: [
      "Siemens PLC and SCADA architecture upgrade across fuel farm and hydrant networks",
      "Meticulous installation and calibration of advanced field sensors and instrumentation",
      "Comprehensive overhaul of industrial automation networks for seamless integration",
      "OT cybersecurity fortification to protect critical aviation fueling operations",
    ],
    objectives: [
      "Revolutionize operational efficiency and safety standards in aviation fuel management.",
      "Provide operators with real-time monitoring insights across the fueling process.",
      "Optimize resource allocation, minimize downtime, and fortify network cybersecurity.",
    ],
    challenges: [
      "Upgrading critical live airport fueling infrastructure without disrupting active flight operations.",
      "Integrating legacy field sensors across wide tarmac hydrant networks with modernized OT security.",
    ],
    engineeringApproach: [
      "Engineered Siemens PLC logic and real-time SCADA operator interfaces tailored to aviation fueling workflows.",
      "Overhauled industrial communications networks with hardened cybersecurity segmentation.",
      "Executed sensor installation, loop validation, and end-to-end hydrant system testing.",
    ],
    technologies: [
      "Siemens PLC",
      "Siemens SCADA",
      "Aviation Fuel Field Instrumentation",
      "Industrial Network Overhaul",
      "OT Cybersecurity Architecture",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "Network & Cybersecurity Engineering",
        detail: "Overhauling industrial network topology and implementing cybersecurity protections.",
      },
      {
        phase: "02",
        title: "Sensor & PLC/SCADA Deployment",
        detail: "Installing advanced field sensors and migrating control logic to Siemens PLC/SCADA.",
      },
      {
        phase: "03",
        title: "Hydrant & Fuel Farm Commissioning",
        detail: "Real-time monitoring verification across tank farm and aircraft apron hydrant pits.",
      },
    ],
    results: [
      "Enabled real-time monitoring capabilities across the fueling workflow for unprecedented operator visibility.",
      "Significantly strengthened operational resilience and cybersecurity posture of critical fueling systems.",
    ],
    relatedSlugs: [
      "muscat-airport-ground-lighting",
      "salalah-airport-fuel-system",
      "oman-airport-permit-management",
    ],
  },
  {
    slug: "muscat-airport-ground-lighting",
    title: "Muscat International Airport Ground Lighting Automation",
    shortTitle: "Muscat Airport Ground Lighting",
    categories: [
      "Airport Automation",
      "Industrial Automation",
      "PLC & SCADA",
      "Engineering & System Integration",
    ],
    location: "Muscat, Sultanate of Oman",
    industry: "Aviation Infrastructure & Airfield Ground Lighting",
    client: "Muscat International Airport (Published project reference)",
    status: "Published Case Study",
    isAuthenticPhotography: true,
    imageAttributionNote: "Authentic Muscat International Airport imagery and field engineering visuals.",
    heroImage: "/img/images/muscat2.jpg",
    gallery: [
      {
        src: "/img/images/muscat2.jpg",
        caption: "Muscat International Airport infrastructure environment",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal2.jpg",
        caption: "Control system testing and electrical commissioning activities",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal4.jpg",
        caption: "Automated control cabinet and instrumentation commissioning",
        isAuthentic: true,
      },
    ],
    shortDescription:
      "Major technological upgrade of Muscat International Airport ground lighting featuring 44 Siemens PLCs and a Redundant SCADA system.",
    overview:
      "Laistung led a major upgrade of the ground lighting control infrastructure at Muscat International Airport. The project involved deploying 44 Siemens PLCs coordinated by a Redundant SCADA system, seamlessly integrated with existing airport operational systems and subjected to rigorous commissioning, testing, and calibration.",
    scopeOfWork: [
      "Engineering and programming of 44 distributed Siemens PLCs",
      "Deployment of a high-availability Redundant SCADA supervisory control system",
      "Seamless integration with existing airport airfield and operational infrastructure",
      "Rigorous commissioning, testing, and calibration to aviation safety standards",
    ],
    objectives: [
      "Enhance operational efficiency and passenger safety across airport ground lighting operations.",
      "Eliminate single points of failure via redundant supervisory control.",
      "Ensure seamless integration with existing airport infrastructure.",
    ],
    challenges: [
      "Synchronizing 44 distributed Siemens PLCs across expansive airfield zones with zero safety compromise.",
      "Executing rigorous calibration and failover testing alongside live airport operations.",
    ],
    engineeringApproach: [
      "Architected a deterministic 44-PLC network linked to redundant SCADA servers for automatic failover.",
      "Supervised every installation phase and conducted exhaustive loop-by-loop commissioning tests.",
    ],
    technologies: [
      "44 × Siemens PLCs",
      "Redundant SCADA System",
      "High-Availability Industrial Networking",
      "Airfield Ground Lighting Control",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "Redundant Architecture Design",
        detail: "Mapping 44 Siemens PLC nodes and dual-redundant SCADA failover paths.",
      },
      {
        phase: "02",
        title: "Installation & Systems Integration",
        detail: "Integrating new PLC/SCADA infrastructure with existing airport systems.",
      },
      {
        phase: "03",
        title: "Calibration & Safety Commissioning",
        detail: "Rigorous functional testing and calibration for aviation operational compliance.",
      },
    ],
    results: [
      "Delivered a 44-PLC distributed control network with Redundant SCADA architecture.",
      "Strengthened airfield ground lighting reliability, response speed, and passenger safety assurance.",
    ],
    relatedSlugs: ["muscat-airport-fuel-system", "salalah-airport-fuel-system"],
  },
  {
    slug: "salalah-airport-fuel-system",
    title: "Salalah Airport Fuel Farm & Hydrant System Installation and Commissioning",
    shortTitle: "Salalah Airport Fuel System",
    categories: [
      "Airport Automation",
      "Oil & Gas",
      "Piping & Process Engineering",
      "PLC & SCADA",
      "Engineering & System Integration",
    ],
    location: "Salalah, Sultanate of Oman",
    industry: "Aviation Fuel Infrastructure",
    client: "Salalah Airport (Published project reference)",
    status: "Published Case Study",
    isAuthenticPhotography: true,
    imageAttributionNote: "Authentic Salalah Airport & fuel system commissioning photography.",
    heroImage: "/img/images/salalah.jpg",
    gallery: [
      {
        src: "/img/images/salalah.jpg",
        caption: "Salalah International Airport terminal and airside overview",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal1.jpg",
        caption: "Laistung engineers inspecting and commissioning Jet A-1 fuel pumping units",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal6.jpg",
        caption: "Fuel hydrant and process pipeline instrumentation testing",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal9.jpg",
        caption: "Field control panel and valve actuation commissioning",
        isAuthentic: true,
      },
    ],
    shortDescription:
      "End-to-end installation, testing, and commissioning of newly implemented SCADA and PLC programs for Salalah Airport's fuel farm and fuel hydrant system.",
    overview:
      "Laistung initiated and executed the installation and commissioning of the fuel farm and fuel hydrant system at Salalah Airport. Centered on meticulous testing of newly implemented PLC and SCADA programs, the project modernized fueling infrastructure to meet stringent aviation performance and safety benchmarks.",
    scopeOfWork: [
      "On-site installation support for fuel farm and hydrant automation hardware",
      "Meticulous testing and validation of newly implemented PLC and SCADA programs",
      "Safety interlock, pump sequencing, and valve control commissioning",
      "End-to-end performance verification for aviation fueling resilience",
    ],
    objectives: [
      "Modernize fueling infrastructure and optimize aircraft fueling operations at Salalah Airport.",
      "Validate PLC and SCADA logic against strict aviation safety and performance standards.",
    ],
    challenges: [
      "Ensuring uncompromising safety and reliability across high-flow aviation Jet A-1 fuel transfer lines.",
    ],
    engineeringApproach: [
      "Conducted systematic program testing, dry/wet commissioning, and field instrumentation calibration.",
      "Verified pump, filter separator, and hydrant interlocks under operational simulation.",
    ],
    technologies: [
      "Industrial PLC Systems",
      "SCADA Supervisory Control",
      "Process Piping & Valve Instrumentation",
      "Aviation Fueling Safety Interlocks",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "Installation & Field Wiring Verification",
        detail: "Inspecting field instruments, fuel pumps, and control cabinet terminations.",
      },
      {
        phase: "02",
        title: "PLC & SCADA Program Testing",
        detail: "Rigorous logic evaluation, alarm verification, and sequence testing.",
      },
      {
        phase: "03",
        title: "Live System Commissioning",
        detail: "Full operational readiness handover meeting aviation performance standards.",
      },
    ],
    results: [
      "Enhanced reliability, safety verification, and operational resilience of Salalah Airport fueling processes.",
    ],
    relatedSlugs: ["salalah-airport-freshwater-pumping", "muscat-airport-fuel-system"],
  },
  {
    slug: "salalah-airport-freshwater-pumping",
    title: "Salalah Airport Freshwater Pumping Station Automation",
    shortTitle: "Salalah Freshwater Pumping",
    categories: [
      "Airport Automation",
      "Industrial Automation",
      "PLC & SCADA",
      "Piping & Process Engineering",
    ],
    location: "Salalah, Sultanate of Oman",
    industry: "Water Utilities & Airport Infrastructure",
    client: "Salalah Airport (Published project reference)",
    status: "Published Case Study",
    isAuthenticPhotography: true,
    imageAttributionNote: "Authentic pumping station & SCADA automation photography.",
    heroImage: "/img/images/salalah2.jpg",
    gallery: [
      {
        src: "/img/images/salalah2.jpg",
        caption: "Industrial pumping station control & process engineering view",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal5.jpg",
        caption: "Vertical multistage freshwater pumping manifold and local MCC/PLC control panel",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal7.jpg",
        caption: "Pumping station piping and pressure instrumentation check",
        isAuthentic: true,
      },
      {
        src: "/img/gallery/gal10.jpg",
        caption: "SCADA & field control integration verification",
        isAuthentic: true,
      },
    ],
    shortDescription:
      "Automating the freshwater pumping station at Salalah Airport using Siemens S7-400 PLC and WinCC SCADA for real-time control and minimal downtime.",
    overview:
      "Laistung undertook the automation of the freshwater pumping station at Salalah Airport by integrating the Siemens S7-400 PLC with a WinCC SCADA supervisory system. The architecture delivers high-speed processing, real-time monitoring, prompt operational response, and optimized pumping performance.",
    scopeOfWork: [
      "Siemens S7-400 PLC engineering with extensive I/O signal integration",
      "WinCC SCADA system design for real-time station monitoring and control",
      "Pump sequencing, pressure/flow regulation, and fault diagnostics",
      "Commissioning and operational optimization",
    ],
    objectives: [
      "Provide operators with real-time monitoring and control over critical freshwater pumping functions.",
      "Respond promptly to demand changes, optimize pump efficiency, and minimize downtime.",
    ],
    challenges: [
      "Maintaining continuous airport freshwater supply stability during transitions and peak demand.",
    ],
    engineeringApproach: [
      "Selected Siemens S7-400 PLC for high-speed processing, redundancy capability, and extensive I/O handling.",
      "Paired with WinCC SCADA to centralize alarms, trends, and automated pump duty rotation.",
    ],
    technologies: [
      "Siemens S7-400 PLC",
      "Siemens WinCC SCADA",
      "Multistage Pump Control & MCCs",
      "Flow & Pressure Telemetry",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "I/O Mapping & PLC Logic Engineering",
        detail: "Configuring Siemens S7-400 I/O racks and pump control sequences.",
      },
      {
        phase: "02",
        title: "WinCC SCADA Graphics & Alarms",
        detail: "Building operator HMI/SCADA screens for real-time visibility and diagnostics.",
      },
      {
        phase: "03",
        title: "Station Commissioning",
        detail: "Pressure/flow calibration and continuous reliability verification.",
      },
    ],
    results: [
      "Delivered real-time supervisory control and high-reliability PLC automation for airport freshwater management.",
    ],
    relatedSlugs: ["salalah-airport-fuel-system", "muscat-airport-fuel-system"],
  },
  {
    slug: "oman-airport-permit-management",
    title: "Oman Airport Permit Management System",
    shortTitle: "Airport Permit Management",
    categories: [
      "Airport Automation",
      "Digital Transformation",
      "Software & IT Solutions",
      "Engineering & System Integration",
    ],
    location: "Sultanate of Oman",
    industry: "Aviation Operations & Enterprise Software",
    client: "[Editable Placeholder — Client entity pending publication approval]",
    status: "Structured Case Study (Editable Template)",
    isAuthenticPhotography: false,
    imageAttributionNote:
      "Illustrative enterprise operations command center visual used until approved software screenshots are supplied by Laistung.",
    heroImage: "/img/illustrative/digital-platform.jpg",
    gallery: [
      {
        src: "/img/illustrative/digital-platform.jpg",
        caption: "Illustrative Digital Operations Visual (Approved system screenshots pending)",
        isAuthentic: false,
      },
    ],
    shortDescription:
      "Structured enterprise software case study for digitalizing airside/airport work permit workflows, compliance approvals, and audit traceability in Oman.",
    overview:
      "A digital transformation and enterprise workflow platform structured to streamline permit issuance, multi-tier safety approvals, contractor verification, and real-time operational compliance across airport facilities. [Additional approved scope details can be populated directly via the CMS data layer.]",
    scopeOfWork: [
      "Digital permit-to-work lifecycle & role-based approval workflows",
      "Audit trail logging and compliance status tracking",
      "[Editable CMS slot: Specific airport modules and integrations to be confirmed by Laistung team]",
    ],
    objectives: [
      "Eliminate manual paper-based permit bottlenecks and accelerate safe contractor mobilization.",
      "Provide complete digital traceability and real-time visibility for airport safety authorities.",
    ],
    challenges: [
      "Balancing strict aviation safety governance with rapid multi-department sign-off cycles.",
      "[Editable CMS slot: Site-specific integration details pending approval]",
    ],
    engineeringApproach: [
      "Structured modular web architecture with role-based access control, automated notifications, and centralized permit registers.",
    ],
    technologies: [
      "Enterprise Web Application Stack",
      "Role-Based Workflow Engine",
      "Audit Trail & Digital Compliance Reporting",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "Workflow Mapping & Governance Spec",
        detail: "Translating aviation permit procedures into digital approval states.",
      },
      {
        phase: "02",
        title: "Platform Build & Validation",
        detail: "Developing role dashboards, validation checks, and reporting views.",
      },
      {
        phase: "03",
        title: "Deployment & User Training",
        detail: "[Editable CMS slot: Rollout metrics pending Laistung team input]",
      },
    ],
    results: [
      "[Editable CMS slot: Verified turnaround times and adoption metrics to be added upon client approval]",
    ],
    relatedSlugs: ["airport-crm-monitoring-system", "muscat-airport-fuel-system"],
  },
  {
    slug: "airport-crm-monitoring-system",
    title: "Airport Customer Relationship Monitoring & Management System",
    shortTitle: "Airport CRM & Monitoring",
    categories: [
      "Airport Automation",
      "Digital Transformation",
      "Software & IT Solutions",
    ],
    location: "Middle East Aviation Sector",
    industry: "Aviation Service Operations & Digital Transformation",
    client: "[Editable Placeholder — Client entity pending publication approval]",
    status: "Structured Case Study (Editable Template)",
    isAuthenticPhotography: false,
    imageAttributionNote:
      "Illustrative telemetry & enterprise dashboard visual used until approved software screenshots are supplied.",
    heroImage: "/img/services/serv19.jpg",
    gallery: [
      {
        src: "/img/services/serv19.jpg",
        caption: "Illustrative Digitalization Visual (Approved UI screenshots pending)",
        isAuthentic: false,
      },
    ],
    shortDescription:
      "Centralized customer relationship monitoring, service-level tracking, and stakeholder communication platform tailored for airport operations.",
    overview:
      "Designed to unify stakeholder service requests, operational SLA monitoring, escalation workflows, and management analytics for airport customer operations. [Editable template prepared for Laistung engineering and software teams to populate verified metrics.]",
    scopeOfWork: [
      "Centralized stakeholder ticket, inquiry, and SLA monitoring portal",
      "Real-time executive status dashboards and escalation tracking",
      "[Editable CMS slot: Additional CRM integrations pending approval]",
    ],
    objectives: [
      "Provide unified visibility across airport stakeholder interactions and service response timelines.",
      "Support data-driven operational governance through structured monitoring.",
    ],
    challenges: [
      "Consolidating fragmented communication channels into a single auditable operations hub.",
    ],
    engineeringApproach: [
      "Built an integrated monitoring and CRM workflow layer aligned with airport operational teams.",
    ],
    technologies: [
      "Web Telemetry & Monitoring Dashboards",
      "SLA Tracking & Automated Escalation Rules",
      "Enterprise Database & Reporting Layer",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "Stakeholder & SLA Discovery",
        detail: "Defining monitoring KPIs, service categories, and response tiers.",
      },
      {
        phase: "02",
        title: "Dashboard & CRM Engineering",
        detail: "Implementing ticket pipelines, monitoring alerts, and analytics.",
      },
      {
        phase: "03",
        title: "Go-Live & Governance",
        detail: "[Editable CMS slot: Operational outcome summary pending approval]",
      },
    ],
    results: [
      "[Editable CMS slot: Verified SLA improvements to be inserted by Laistung team]",
    ],
    relatedSlugs: ["oman-airport-permit-management", "laistung-hr-project-platform"],
  },
  {
    slug: "laistung-hr-project-platform",
    title: "Laistung HR & Project Management Platform",
    shortTitle: "Laistung HR & PM Platform",
    categories: [
      "Digital Transformation",
      "Software & IT Solutions",
      "Engineering & System Integration",
    ],
    location: "Global (India, UAE, Oman, UK)",
    industry: "Internal Enterprise Engineering Operations",
    client: "Laistung Solutions (Internal Enterprise Platform)",
    status: "Structured Case Study (Editable Template)",
    isAuthenticPhotography: false,
    imageAttributionNote:
      "Illustrative Laistung HR smart attendance check-in & enterprise operations visual; internal screenshots can be updated via CMS.",
    heroImage: "/img/projects/laistung-hr-attendance-scanner.jpg",
    gallery: [
      {
        src: "/img/projects/laistung-hr-attendance-scanner.jpg",
        caption: "Illustrative Laistung HR Smart Attendance Check-In Visual",
        isAuthentic: false,
      },
      {
        src: "/img/projects/laistung-hr-dashboard.jpg",
        caption: "Illustrative Laistung HR Attendance & Project Management Visual",
        isAuthentic: false,
      },
    ],
    shortDescription:
      "Unified internal enterprise platform connecting multi-country engineering project delivery, resource allocation, and HR operations across Laistung offices.",
    overview:
      "Built to coordinate engineering execution, site deployment schedules, workforce tracking, and HR workflows across Laistung's 45+ specialists operating in India, UAE, Oman, and the United Kingdom.",
    scopeOfWork: [
      "Cross-border engineering project milestone and resource tracking",
      "HR operations, attendance, mobilization, and competency records",
      "[Editable CMS slot: Detailed module list to be finalized by Laistung IT team]",
    ],
    objectives: [
      "Unify project management and human resource visibility across four international operating entities.",
      "Streamline engineer mobilization for field commissioning assignments.",
    ],
    challenges: [
      "Managing multi-country engineering deployments, certifications, and project timelines in real time.",
    ],
    engineeringApproach: [
      "Designed a centralized web-based HR and project governance suite tailored to system integration workflows.",
    ],
    technologies: [
      "Full-Stack Web Platform",
      "Role-Based Multi-Office Access",
      "Project Resource & Milestone Tracking",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "Internal Process Audit",
        detail: "Mapping multi-office HR and engineering project handoffs.",
      },
      {
        phase: "02",
        title: "Platform Development",
        detail: "Building unified employee directories, project boards, and reporting.",
      },
      {
        phase: "03",
        title: "Multi-Office Rollout",
        detail: "Adopted across India, UAE, Oman, and UK teams.",
      },
    ],
    results: [
      "[Editable CMS slot: Verified internal efficiency metrics to be added by Laistung team]",
    ],
    relatedSlugs: ["uk-institutional-management-software", "oman-airport-permit-management"],
  },
  {
    slug: "uk-institutional-management-software",
    title: "UK Institutional Management Software",
    shortTitle: "UK Institutional Software",
    categories: [
      "Digital Transformation",
      "Software & IT Solutions",
    ],
    location: "United Kingdom",
    industry: "Institutional Administration & Enterprise Software",
    client: "[Editable Placeholder — UK institutional client name confidential]",
    status: "Structured Case Study (Editable Template)",
    isAuthenticPhotography: false,
    imageAttributionNote:
      "Illustrative UK institutional & LMS software workspace visual; approved client visuals pending publication clearance.",
    heroImage: "/img/projects/uk-lms-dashboard.jpg",
    gallery: [
      {
        src: "/img/projects/uk-lms-dashboard.jpg",
        caption: "Illustrative UK Institutional & LMS Software Workspace Visual",
        isAuthentic: false,
      },
    ],
    shortDescription:
      "Enterprise institutional management software engineered with Laistung UK capabilities to modernize administration, compliance, and operational reporting.",
    overview:
      "A comprehensive institutional management software engagement structured around UK administrative governance, centralized records management, automated reporting, and stakeholder portals. [Editable CMS template ready for Laistung UK team verification.]",
    scopeOfWork: [
      "Centralized institutional administration and records management",
      "Role-based stakeholder access and automated compliance reporting",
      "[Editable CMS slot: Specific UK regulatory modules pending approval]",
    ],
    objectives: [
      "Replace fragmented spreadsheets and legacy tools with a unified institutional management platform.",
      "Improve administrative accuracy, data security, and audit readiness.",
    ],
    challenges: [
      "Meeting UK data governance expectations while simplifying daily staff workflows.",
    ],
    engineeringApproach: [
      "Delivered a structured, modular software architecture with strict access controls and clear reporting.",
    ],
    technologies: [
      "Modern Enterprise Web Stack",
      "Structured Relational Data Layer",
      "Automated Audit & Compliance Reporting",
    ],
    implementationStages: [
      {
        phase: "01",
        title: "Requirements & Governance Review",
        detail: "Defining institutional data workflows and UK compliance requirements.",
      },
      {
        phase: "02",
        title: "System Build & QA",
        detail: "Iterative module engineering, data validation, and UAT.",
      },
      {
        phase: "03",
        title: "Deployment & Support",
        detail: "[Editable CMS slot: Deployment metrics pending Laistung UK review]",
      },
    ],
    results: [
      "[Editable CMS slot: Verified outcomes to be populated upon client approval]",
    ],
    relatedSlugs: ["laistung-hr-project-platform", "airport-crm-monitoring-system"],
  },
];
