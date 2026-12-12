export interface ServiceItem {
  slug: string;
  legacyPath: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  shortDescription: string;
  introHeading: string;
  introBody: string;
  heroImage: string;
  cardImage: string;
  icon: string;
  capabilities: { title: string; detail?: string; icon?: string }[];
  applications: string[];
  technologies: string[];
  standardsSection?: {
    heading: string;
    paragraphs: string[];
    standardsList: string[];
  };
  relatedProjectSlugs: string[];
  layoutVariant:
    | "lifecycle-blueprint"
    | "control-stack"
    | "validation-matrix"
    | "digital-thread"
    | "facility-architecture"
    | "academy-tracks";
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "design-engineering",
    legacyPath: "/design-engineering",
    title: "Design Engineering",
    metaTitle: "Laistung Solutions | Expert Design Engineering Services",
    metaDescription:
      "At Laistung Solution, we provide expert design engineering services: from idea to execution, ensuring solid, innovative solutions tailored to your needs.",
    shortDescription:
      "We provide comprehensive multi-disciplinary detailed engineering services.",
    introHeading: "Here’s What We Do",
    introBody:
      "We offer comprehensive design engineering services across various industries, integrating innovative solutions with practical principles to meet client needs effectively. Our process begins with detailed consultations to understand project requirements and constraints. We develop initial concepts, conduct feasibility studies, and analyze performance to validate designs. Detailed engineering follows, producing precise drawings and technical documentation. Prototypes are tested rigorously for functionality and manufacturability. We iterate on designs based on feedback and testing results, optimizing for performance and reliability. During manufacturing, we provide support to ensure adherence to specifications. Post-deployment, we offer maintenance and support, with thorough documentation provided throughout the process. Our goal is to deliver robust solutions that exceed client expectations and contribute to project success.",
    heroImage: "/img/services/serv11.jpg",
    cardImage: "/img/services/serv9.jpg",
    icon: "/img/icons/bulb.svg",
    capabilities: [
      {
        title: "Problem Identification",
        detail: "Detailed project consultations, operational constraints mapping, and target benchmarking.",
        icon: "/img/icons/task.svg",
      },
      {
        title: "Concept Development",
        detail: "Initial mechanical, electrical, and process architecture concept generation.",
        icon: "/img/icons/box.svg",
      },
      {
        title: "Feasibility Analysis",
        detail: "Technical, safety, cost, and performance viability modeling prior to fabrication.",
        icon: "/img/icons/shield.svg",
      },
      {
        title: "Detailed Design",
        detail: "CAD/CAE 3D assemblies, P&IDs, GA drawings, BOMs, and electrical schematics.",
        icon: "/img/icons/doc.svg",
      },
      {
        title: "Prototyping and Testing",
        detail: "Rigorous prototype verification for functionality, tolerances, and manufacturability.",
        icon: "/img/icons/process.svg",
      },
      {
        title: "Production and Implementation",
        detail: "Manufacturing engineering support and specification compliance verification.",
        icon: "/img/icons/box2.svg",
      },
      {
        title: "Maintenance and Improvement",
        detail: "Post-deployment lifecycle support, documentation control, and iterative optimization.",
        icon: "/img/icons/clean.svg",
      },
    ],
    applications: [
      "Custom special-purpose machinery and automated assembly cells",
      "Process skids, clean utility piping racks, and pressure vessels",
      "Electrical control panels, MCCs, and hazardous-area instrumentation",
      "Retrofit and brownfield plant modernization packages",
    ],
    technologies: [
      "Platform-independent CAD/CAE toolchains",
      "ASME, API, ANSI, TEMA & AISC engineering design codes",
      "IEC-61131, IEC-61850, ISA-88/PackML & ISA-95 standards",
      "SIL 2 / SIL 3 functional safety & 21 CFR Part 11 / GAMP",
    ],
    standardsSection: {
      heading: "Industry Standards",
      paragraphs: [
        "With a customer-focused approach, we offer platform-independent engineering services in the CAD/CAE tools preferred by our clients. Our highly experienced team of engineers is proficient in major industry design codes (e.g., ASME, API, ANSI, TEMA, AISC) and regulatory standards.",
        "We have successfully completed design projects across industries adhering to various international standards.",
      ],
      standardsList: [
        "IEC- 61131",
        "IEC- 61850",
        "ISA-88/ PackML",
        "ISA-95",
        "DCP",
        "SIL 2",
        "SIL 3",
        "21 CFR Part 11",
        "GAMP",
        "BRAUMAT/ CEMAT",
      ],
    },
    relatedProjectSlugs: ["ain-dubai-automation", "muscat-airport-fuel-system"],
    layoutVariant: "lifecycle-blueprint",
  },
  {
    slug: "industrial-automation",
    legacyPath: "/industrial-automation",
    title: "Industrial Automation",
    metaTitle: "Laistung Solutions | Industrial Automation Services",
    metaDescription:
      "At Laistung Solutions, our experienced team of engineers provide expert Industrial Automation Engineering Services, to advance your business activities.",
    shortDescription:
      "We provide expert and reliable industrial automation engineering services for a variety of systems.",
    introHeading: "Here’s What We Do",
    introBody:
      "We offer comprehensive industrial automation engineering services, including PLC, DCS, HMI, SCADA, Batch, Safety, Robotics, Drives, MES, MII, and ERP Data Integration. Our expertise spans designing and programming PLCs, implementing DCS for centralized control, developing user-friendly HMIs, creating SCADA for remote monitoring, optimizing batch processing, ensuring safety compliance, integrating robotics, configuring efficient drive systems, implementing MES for production management, analyzing real-time data with MII, and seamlessly integrating automation with ERP systems.",
    heroImage: "/img/services/serv13.jpg",
    cardImage: "/img/services/serv14.jpg",
    icon: "/img/icons/setting.svg",
    capabilities: [
      { title: "PLC (Programmable Logic Controller) Design and Programming" },
      { title: "DCS (Distributed Control System) Design and Programming" },
      { title: "HMI (Human-Machine Interface) Design and Development" },
      { title: "SCADA (Supervisory Control and Data Acquisition) System Design and Development" },
      { title: "Batch Processing Systems Design" },
      { title: "Safety Systems Design and Development" },
      { title: "Robotics Integration for Automated Manufacturing" },
      { title: "Drive Systems Design and Development" },
      { title: "MES (Manufacturing Execution Systems) Implementation" },
      { title: "MII (Manufacturing Intelligence and Integration) Systems Development" },
      { title: "ERP data integration" },
    ],
    applications: [
      "Airport fuel farms, hydrant systems & airfield ground lighting control",
      "Redundant plant-wide SCADA & multi-PLC high-availability architectures",
      "Robotic assembly, palletizing, and automated conveyor lines",
      "Freshwater pumping stations & industrial utility automation",
    ],
    technologies: [
      "Siemens S7-400 / S7-1500 & WinCC Redundant SCADA",
      "Allen-Bradley ControlLogix / CompactLogix & Wonderware SCADA",
      "Industrial Ethernet, Profinet, Modbus TCP & cybersecurity hardening",
      "VFD / Servo Drive motion synchronization & Safety PLCs",
    ],
    standardsSection: {
      heading: "Industry Standards",
      paragraphs: [
        "With a customer-centric approach, we offer platform-independent engineering services in the CAD/CAE tools chosen by our clients. Our highly experienced team of engineers is proficient in major industry design codes (e.g., ASME, API, ANSI, TEMA, AISC) and regulatory standards.",
        "We have successfully completed design projects across various industries, adhering to a range of international standards.",
      ],
      standardsList: [
        "ISO / BS / DIN",
        "ASME / ANSI / EN",
        "NEMA / NFPA / NACE",
        "OSHA",
      ],
    },
    relatedProjectSlugs: [
      "muscat-airport-ground-lighting",
      "muscat-airport-fuel-system",
      "salalah-airport-freshwater-pumping",
    ],
    layoutVariant: "control-stack",
  },
  {
    slug: "qualification-validation",
    legacyPath: "/qualification-validation",
    title: "Qualification & Validation",
    metaTitle: "Laistung Solutions | Equipment Qualification and Validation",
    metaDescription:
      "We ensure conformity and quality at Laistung Solutions' with our professional equipment qualification and validation services, creating trust over the industry.",
    shortDescription:
      "Ensuring compliance and operational efficiency through rigorous qualification and validation of systems and processes.",
    introHeading: "Here’s What We Do",
    introBody:
      "Our equipment qualification approach meticulously adheres to established industry standards such as GAMP, ISPE, and ASTM E2500. We emphasize rigorous validation of critical aspects affecting end-product quality, tailoring our activities and documentation to align closely with customer specifications, considering both risk levels and process complexity. This targeted approach ensures comprehensive compliance with regulatory requirements while optimizing resource efficiency. By prioritizing high-risk areas and maintaining robust documentation throughout the validation process, we guarantee the reliability and integrity of our pharmaceutical and biopharmaceutical manufacturing processes, fostering confidence in the quality and safety of our end products within the highly regulated healthcare industry.",
    heroImage: "/img/services/serv17.jpg",
    cardImage: "/img/services/serv16.jpg",
    icon: "/img/icons/tick.svg",
    capabilities: [
      { title: "Validation Masterplan", icon: "/img/icons/task.svg" },
      { title: "Installation Qualification", icon: "/img/icons/box.svg" },
      { title: "Operational Qualification", icon: "/img/icons/shield.svg" },
      { title: "Documentation", icon: "/img/icons/doc.svg" },
      { title: "Process Validation", icon: "/img/icons/process.svg" },
      { title: "Cleaning Validation", icon: "/img/icons/clean.svg" },
    ],
    applications: [
      "Pharmaceutical & biopharmaceutical sterile manufacturing lines",
      "21 CFR Part 11 computerized system validation (CSV)",
      "Clean utility & CIP/SIP skid qualification",
      "Risk-based verification aligned with ASTM E2500",
    ],
    technologies: [
      "GAMP 5 & ISPE Baseline Guides",
      "ASTM E2500 risk-based verification frameworks",
      "21 CFR Part 11 electronic records & audit trails",
      "Traceability matrices (RTM), DQ / IQ / OQ / PQ protocols",
    ],
    relatedProjectSlugs: ["salalah-airport-fuel-system"],
    layoutVariant: "validation-matrix",
  },
  {
    slug: "digitalization",
    legacyPath: "/digitalization",
    title: "Digitalization",
    metaTitle: "Laistung Solutions | Innovative Digitalization Strategy",
    metaDescription:
      "Know how Laistung Solutions provides an Innovative Digitalization Strategy to enhance your business's operations and achieve success. Click to know more!",
    shortDescription:
      "Numerous planning steps are essential from development to industrial production of active ingredients.",
    introHeading: "Here’s What We Do",
    introBody:
      "We have developed innovative digitization strategies to streamline the complexities involved in developing and producing active ingredients on an industrial scale. These strategies aim to enhance transparency, ensure sustainable planning, and achieve complete traceability by effectively utilizing digital process data. By integrating digital technologies into their workflows, we seek to reduce operational complexity and promote efficiency throughout the production chain. Their commitment to sustainability includes optimizing resource usage and adhering to environmental standards, facilitated by real-time access to data for informed decision-making. Overall, these strategies enable us to uphold high standards of quality assurance and drive continuous improvement in their production processes.",
    heroImage: "/img/services/serv19.jpg",
    cardImage: "/img/services/serv18.jpg",
    icon: "/img/icons/digital.svg",
    capabilities: [
      { title: "Enhanced transparency in development and production." },
      { title: "Sustainable planning for minimal environmental impact and resource efficiency." },
      { title: "Complete traceability ensures accountability and quality control." },
      { title: "Utilization of digital process data for optimized decision-making." },
      { title: "Streamlined workflows for improved efficiency." },
      { title: "High standards of quality assurance throughout production." },
    ],
    applications: [
      "Enterprise permit management & airport operational workflows",
      "Real-time telemetry, CRM monitoring, and executive analytics",
      "Batch genealogy, electronic batch records & paperless QA",
      "HR, project execution & institutional management platforms",
    ],
    technologies: [
      "Industrial IoT (IIoT), cloud telemetry & real-time dashboards",
      "MES / MII / ERP bidirectional data pipelines",
      "Custom web & enterprise software platforms",
      "Cybersecurity-hardened OT/IT network convergence",
    ],
    relatedProjectSlugs: [
      "oman-airport-permit-management",
      "airport-crm-monitoring-system",
      "laistung-hr-project-platform",
      "uk-institutional-management-software",
    ],
    layoutVariant: "digital-thread",
  },
  {
    slug: "system-engineering",
    legacyPath: "/engineering",
    title: "System Engineering",
    metaTitle: "System Engineering Services | Laistung Solutions",
    metaDescription:
      "Discover top-notch system engineering services at Laistung Solutions, which include designing, developing, and managing systems that meet the specific needs.",
    shortDescription:
      "Through our extensive experience with global customers, we have developed the expertise needed to design facilities",
    introHeading: "Here’s What We Do",
    introBody:
      "We, as a system engineering company, specialize in designing, developing, and managing complex systems across various industries. Our expertise lies in integrating advanced technology with rigorous engineering principles to deliver customized solutions that meet our clients' specific needs. We offer a range of core services, including thorough requirements analysis to define project goals, meticulous system architecture design to optimize performance and reliability, seamless integration of hardware and software components, and rigorous verification and validation processes to ensure compliance with specifications. Our team of skilled engineers has a proven track record in industries such as automotive, Water treatment Pharma, Oil and Gas, Food and Beverage and Energy. We provide comprehensive support throughout the system lifecycle, including maintenance, upgrades, and optimization, to maximize system efficiency and longevity.",
    heroImage: "/img/services/serv21.jpg",
    cardImage: "/img/services/serv20.jpg",
    icon: "/img/icons/eng.svg",
    capabilities: [
      { title: "Conceptual Design", icon: "/img/icons/design.svg" },
      { title: "Process Experience Services", icon: "/img/icons/exp.svg" },
      { title: "Utility Estimations", icon: "/img/icons/estimation.svg" },
      { title: "Clean Utility Piping Design", icon: "/img/icons/pipe.svg" },
      { title: "Facility Layout", icon: "/img/icons/layout.svg" },
      { title: "URS Development", icon: "/img/icons/urs.svg" },
      { title: "Process Automation", icon: "/img/icons/setting2.svg" },
      { title: "Master Validation Reports", icon: "/img/icons/report.svg" },
    ],
    applications: [
      "Greenfield facility layouts & clean utility piping engineering",
      "Water treatment, pharma, oil & gas, food & beverage, and energy plants",
      "Hardware-software architecture & system lifecycle upgrades",
      "Comprehensive URS development and Master Validation Reports",
    ],
    technologies: [
      "Clean utility & hygienic process piping design",
      "Plant utility sizing & energy load modeling",
      "Hardware/software systems integration & verification",
      "Lifecycle engineering, optimization & retrofit planning",
    ],
    relatedProjectSlugs: ["muscat-airport-fuel-system", "salalah-airport-fuel-system"],
    layoutVariant: "facility-architecture",
  },
  {
    slug: "training",
    legacyPath: "/training",
    title: "Training",
    metaTitle: "Laistung Solutions | Training in Automation Industry",
    metaDescription:
      "Complete training in automation: practical training in equipment design, PLC programming, HMI development, and equipment qualification. Get your certificate",
    shortDescription:
      "Laistung offers a wide range of training and learning opportunities to students and industry personnel in the bioprocess industry.",
    introHeading: "Here’s What We Do",
    introBody:
      "We provide a wide range of training and learning opportunities in the automation industry, catering to both students and industry personnel. Our programs offer hands-on experience in equipment design and construction, as well as automation and equipment qualification. Participants engage in practical sessions that cover the entire process from conceptualization to implementation of automation equipment. They also learn to program PLCs, develop HMIs, and integrate control systems as part of our automation systems training. Our curriculum emphasizes equipment qualification, focusing on validation protocols, regulatory requirements, and testing methodologies to ensure compliance with industry standards. Led by industry experts, our training sessions offer practical insights and mentorship, ensuring participants gain relevant skills and knowledge. We also provide customized training solutions tailored to specific industry sectors or organizational needs. Upon completion, participants receive certifications that validate their expertise in automation and equipment qualification, enhancing their career prospects in the field.",
    heroImage: "/img/services/serv23.jpg",
    cardImage: "/img/services/serv22.jpg",
    icon: "/img/icons/training.svg",
    capabilities: [
      { title: "Hands-on Experience" },
      { title: "Equipment Design" },
      { title: "Automation Systems" },
      { title: "Equipment Qualification" },
      { title: "Expert-led Training" },
      { title: "Customized Solutions" },
      { title: "Certification Validated" },
    ],
    applications: [
      "University engineering students & academic bridge programs",
      "Corporate upskilling for plant & automation engineers",
      "Bioprocess equipment qualification & validation workshops",
      "Laistung Experience Center at National University & Cognidel Academy",
    ],
    technologies: [
      "Industrial PLC programming & SCADA/HMI configuration benches",
      "Robotics & smart manufacturing laboratory cells",
      "Qualification & validation protocol workshops",
      "Laistung Academy & Cognidel Academy certified curricula",
    ],
    relatedProjectSlugs: ["ain-dubai-automation", "muscat-airport-ground-lighting"],
    layoutVariant: "academy-tracks",
  },
];
