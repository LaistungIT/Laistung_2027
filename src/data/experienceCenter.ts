export interface LabZone {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  equipmentHighlights: string[];
  learningOutcomes: string[];
}

export interface ExperienceEvent {
  id: string;
  title: string;
  category: "Workshop" | "Technical Session" | "Industry Interaction" | "Project Demo";
  schedule: string;
  audience: string;
  summary: string;
  status: "Scheduled / Editable" | "Recurring Program";
}

export interface NuTrainingProgram {
  id: string;
  code: string;
  title: string;
  duration: string;
  schedulePerDay: string;
  objective: string;
  hardware: string[];
  software: string[];
  modules: string[];
  deliverables: string[];
  outcome: string;
  fees: {
    standard: string;
    nuStudentAlumni: string;
    corporate: string;
  };
}

export interface CognidelProgram {
  code: string;
  title: string;
  duration: string;
  highlights: string[];
  topics: string[];
}

export const EXPERIENCE_CENTER = {
  title: "NU–LAISTUNG INDUSTRY 4.0 EXPERIENCE CENTRE",
  partnerName: "National University of Science & Technology (Oman)",
  campusLocation: "Al Hail Campus, Muscat, Oman",
  siemensBadge: "Laistung Solutions LLC — Siemens Certified Integration Partner",
  brochurePdf: "/docs/NU-LAISTUNG-Industry-4.0-Experience-Centre-Brochure.pdf",
  nuLogo: "/img/partners/nu-oman-logo.png",
  nuWebsite: "https://nu.edu.om/",
  omanContacts: {
    phones: ["+968 98893272", "+968 96762744", "+968 99438098"],
    emails: [
      "amuthakkannan@nu.edu.om",
      "savijesh.pozath@laistung.com",
      "mohammedalabri@nu.edu.om",
      "sales@laistung.com",
    ],
    targetAudience:
      "Final-year students, Fresh graduates, Early-career engineers, and Working Professionals seeking career growth in Industrial Automation and Industry 4.0 technologies.",
  },
  subheading:
    "Bridging Industrial Technology, Engineering Education and Real-World Innovation across Oman & Global Markets.",
  heroNotice:
    "Includes official NU–LAISTUNG Experience Centre curriculum, Siemens hardware lab specifications, and illustrative visual documentation.",
  heroImage: "/img/experience/cognidel-lab.webp",
  introduction: {
    heading: "Where Industry Engineering Meets Academic Excellence",
    paragraphs: [
      "The NU–LAISTUNG Industry 4.0 Experience Centre at National University of Science and Technology (Al Hail Campus, Muscat, Oman) establishes a dedicated, industry-oriented engineering hub designed to bridge the gap between theoretical engineering education and live industrial automation practice.",
      "Built through the strategic collaboration between National University of Science and Technology (Oman) and Laistung Solutions LLC—a Siemens Certified Integration Partner—together with our training partner company Cognidel Academy, the center immerses students, graduates, and industrial professionals in Siemens S7-1200/S7-1500 PLC architectures, WinCC SCADA, HMI panels, SINAMICS drives, robotic production cells, and Industry 4.0 workflows.",
    ],
  },
  collaboration: {
    heading: "National University (Oman) × Laistung × Cognidel Collaboration",
    description:
      "Combining National University of Science and Technology's premier engineering ecosystem in Oman, Laistung's 15+ years of international turnkey Siemens integration experience across 100+ projects, and Cognidel Academy's specialized Smart Factory training methodology, this collaboration delivers certified hands-on workforce readiness aligned to Siemens OEM standards.",
    pillars: [
      {
        title: "NU Oman Academic Host",
        detail: "Hosted at National University's Al Hail Campus in Muscat with university faculty & lab integration.",
      },
      {
        title: "Siemens OEM Hardware",
        detail: "Live training benches powered by S7-1200, S7-1500, KTP HMIs, SINAMICS V20, WinCC & TIA Portal V20.",
      },
      {
        title: "Cognidel Training Pathway",
        detail: "Backed by Cognidel Academy's industry-vetted curriculum, corporate upskilling & career placement ecosystem.",
      },
    ],
  },
  nuTrainingPrograms: [
    {
      id: "awareness-3day",
      code: "TRACK 01 • 3 DAYS",
      title: "Industry 4.0 Awareness & Industrial Visit Program",
      duration: "3 Days",
      schedulePerDay: "4 hours / day",
      objective:
        "Quick, immersive exposure to Industry 4.0 concepts and practical PLC, HMI & Drives automation fundamentals for students and orientation groups.",
      hardware: [
        "Siemens S7-1200 PLC",
        "KTP700 HMI Panel",
        "SINAMICS V20 Drive",
        "Live Industry 4.0 pilot demo units",
      ],
      software: [
        "TIA Portal V20 (licensed)",
        "SINAMICS Drive Integration",
        "WinCC SCADA Overview",
        "Simulation Tools",
      ],
      modules: [
        "Basic PLC operation and ladder logic.",
        "HMI screen monitoring and simple control.",
        "Drive control setup and basic motor operations.",
        "SCADA (WinCC) demonstration and overview.",
        "Live demo of an integrated automation process.",
        "Overview of digital manufacturing and Industry 4.0 concepts.",
      ],
      deliverables: [
        "Certificate of Participation (Industry 4.0)",
        "Training material and digital handouts",
        "Hands-on familiarization with live kits & pilot demonstrations",
      ],
      outcome:
        "Gain an overall understanding of basic automation workflows and hands-on exposure to real-world industrial systems—applicable across Manufacturing, Water & Wastewater, Educational Training Centers, and Entry-level Automation.",
      fees: {
        standard: "OMR 150",
        nuStudentAlumni: "OMR 100",
        corporate: "OMR 135 (10% Off • Min. 5 candidates)",
      },
    },
    {
      id: "basic-2week",
      code: "TRACK 02 • 2 WEEKS",
      title: "Basic Industry 4.0 Training",
      duration: "2 Weeks",
      schedulePerDay: "4 hours / day",
      objective:
        "Build foundational skills in Siemens automation — PLC, HMI and VFD drive systems using TIA Portal V20 and SINAMICS V20 drives with emphasis on hands-on familiarity and real-kit simulation.",
      hardware: [
        "Siemens S7-1200 PLC",
        "KTP700 HMI",
        "SINAMICS V20 VFD Drives",
      ],
      software: [
        "TIA Portal V20 (licensed — PLC, HMI & V20 Drive configuration)",
        "SINAMICS Commissioning Tools",
        "Virtual Simulation Utilities",
      ],
      modules: [
        "PLC Basics & Ladder Logic: I/O mapping, timers/counters, basic control sequences.",
        "Digital & Analog I/O Programming: Read/write sensors/actuators, scaling, signal conditioning.",
        "HMI Screen Design & Tag Linking: Build operator screens, alarms, and basic HMI interactions.",
        "V20 Motor Control & Speed Regulation: Configure drives for start/stop, speed profiles and safety interlocks.",
        "Basic Wiring & Simulation: Panel wiring, device interconnection, and virtual run-throughs.",
      ],
      deliverables: [
        "Certificate of Completion (Basic Industry 4.0)",
        "Hands-on training sessions and course material",
        "Lab reports and practical demonstration log",
      ],
      outcome:
        "Comprehensive understanding of automation workflows with hands-on experience in PLC-HMI-VFD integration using Siemens TIA Portal V20 preparing participants for manufacturing, educational, and entry-level industrial automation projects.",
      fees: {
        standard: "OMR 350",
        nuStudentAlumni: "OMR 300",
        corporate: "OMR 315 (10% Off • Min. 5 candidates)",
      },
    },
    {
      id: "advanced-4week",
      code: "TRACK 03 • 4 WEEKS",
      title: "Advanced Industry 4.0 Training",
      duration: "4 Weeks",
      schedulePerDay: "4 hours / day",
      objective:
        "Develop complete automation expertise combining PLC, HMI, SCADA and drive integration using TIA Portal V20, WinCC and SINAMICS V20 drives focused on pilot project-based learning and networked systems.",
      hardware: [
        "Siemens S7-1200 & S7-1500 PLCs",
        "KTP900 Comfort HMI",
        "SINAMICS V20 Drive & RTU Module",
        "Conveyor & Process Tank Automation Pilot Unit",
      ],
      software: [
        "TIA Portal V20",
        "SCADA System (WinCC Professional / Unified)",
        "OPC UA / PROFINET Configuration Tools",
        "SINAMICS Utilities",
      ],
      modules: [
        "Advanced PLC Programming: Function blocks (FBs), structured programming, modular code design.",
        "SCADA Configuration (WinCC): HMI/SCADA screens, trending, alarms, centralized control.",
        "HMI Screen Design & Tag Management: Complex screens, user roles, recipe management.",
        "Drive Integration & Motion Control: Vector control, VFD tuning, coordinated motion basics.",
        "Intercontroller Communication: S7-1200, S7-1500 setups, PROFINET, OPC UA basics.",
        "RTU & Network Communication: Fieldbus fundamentals, remote telemetry and data exchange.",
        "Pilot System Integration: Integrate conveyor + process tank with PLC, HMI and SCADA.",
        "Data Logging & Alarms: Trending, data historian basics and alarm management.",
        "Smart Interface Integration: Intro to industrial IoT endpoints and data visualization.",
      ],
      deliverables: [
        "Certificate of Completion (Advanced Industry 4.0)",
        "Project-based training, engineering reporting & live demo",
        "Practical skill assessment verification",
      ],
      outcome:
        "Develop job-ready automation engineering skills to design, program, and commission integrated PLC, HMI, and SCADA systems across Oil & Gas, Water & Wastewater, Process & Utility Systems, and Smart Manufacturing.",
      fees: {
        standard: "OMR 550",
        nuStudentAlumni: "OMR 480",
        corporate: "OMR 495 (10% Off • Min. 5 candidates)",
      },
    },
  ] as NuTrainingProgram[],
  visionObjectives: {
    vision:
      "To establish a premier academic-industry automation showcase where future engineers experience industrial technology firsthand and accelerate real-world engineering innovation.",
    objectives: [
      "Provide hands-on industrial exposure across PLC, SCADA, DCS, HMI, and robotic automation systems.",
      "Demonstrate Industry 4.0 convergence including IIoT telemetry, smart manufacturing, and digital traceability.",
      "Host recurring technical workshops, industry-interaction summits, and live engineering demonstrations.",
      "Complement Laistung Academy and Cognidel Academy pathways with dedicated university laboratory infrastructure.",
    ],
  },
  labZones: [
    {
      id: "industrial-automation",
      code: "ZONE 01",
      title: "PLC, SCADA & Control Systems Lab",
      subtitle: "Industrial Control & Supervisory Telemetry",
      description:
        "Live industrial control benches showcasing programmable logic controllers, redundant SCADA visualization, HMI operator consoles, and field instrumentation loops modeled on real plant deployments.",
      equipmentHighlights: [
        "Siemens & Allen-Bradley style PLC training racks",
        "WinCC & Wonderware supervisory SCADA stations",
        "Industrial Ethernet, Profinet & Modbus telemetry panels",
        "MCC / VFD motor drive & process loop demonstrators",
      ],
      learningOutcomes: [
        "Ladder, FBD & Structured Text (IEC 61131) programming",
        "SCADA alarm management, trending & diagnostics",
        "FAT/SAT commissioning & fault-isolation procedures",
      ],
    },
    {
      id: "robotics-smart-mfg",
      code: "ZONE 02",
      title: "Robotics & Smart Manufacturing Cell",
      subtitle: "Six-Axis Kinematics, Vision & Conveyor Integration",
      description:
        "Interactive robotics demonstration zone illustrating automated pick-and-place, machine tending, safety-rated robotic cells, and synchronized conveyor-vision inspection workflows.",
      equipmentHighlights: [
        "Six-axis articulated industrial robotic arm demonstration cell",
        "Automated conveyor & sensor-triggered sortation track",
        "Machine vision quality inspection & end-effector stations",
        "ISO 10218 safety curtain & interlock architecture",
      ],
      learningOutcomes: [
        "Robot trajectory planning & PLC-robot handshaking",
        "End-effector tooling & vision-guided pick-and-place",
        "Cell safety zoning and emergency stop validation",
      ],
    },
    {
      id: "industry-40-digital",
      code: "ZONE 03",
      title: "Industry 4.0 & Digital Transformation Studio",
      subtitle: "IIoT, MES/ERP Convergence & Digital Thread",
      description:
        "Connected enterprise engineering zone demonstrating how plant-floor sensors feed real-time OEE analytics, batch traceability, predictive maintenance alerts, and digital twin dashboards.",
      equipmentHighlights: [
        "IIoT edge gateways & real-time telemetry walls",
        "ISA-95 MES / ERP data integration simulator",
        "GAMP / 21 CFR Part 11 electronic record workflows",
        "Predictive asset monitoring & energy analytics consoles",
      ],
      learningOutcomes: [
        "OT-to-IT data modeling and secure network segmentation",
        "Real-time KPI visualization and traceability design",
        "Smart factory architecture planning",
      ],
    },
    {
      id: "process-piping-validation",
      code: "ZONE 04",
      title: "Process Engineering & Validation Demonstrator",
      subtitle: "Piping Instrumentation, P&IDs & Qualification",
      description:
        "Hands-on exposure to process instrumentation, actuated valves, clean utility piping concepts, and structured DQ/IQ/OQ qualification documentation.",
      equipmentHighlights: [
        "Process valve, flow/pressure transmitter & skid mockups",
        "CAD/CAE P&ID & electrical schematic workstations",
        "IQ / OQ validation & calibration test kits",
      ],
      learningOutcomes: [
        "Reading P&IDs and control loop diagrams",
        "Instrumentation calibration and loop checks",
        "GAMP 5 & ASTM E2500 qualification fundamentals",
      ],
    },
  ] as LabZone[],
  studentIndustryEngagement: [
    {
      title: "Student Engagement & Capstone Projects",
      description:
        "Guided engineering capstones, automation hackathons, and practical lab hours turning classroom control theory into functioning industrial systems.",
    },
    {
      title: "Workshops & Technical Sessions",
      description:
        "Modular bootcamps led by Laistung automation engineers covering PLC architecture, SCADA graphics, robotics programming, and qualification.",
    },
    {
      title: "Industry Interaction & Tech Briefings",
      description:
        "Executive technology demonstrations allowing manufacturing leaders, plant managers, and engineering teams to evaluate automation architectures live.",
    },
    {
      title: "Live Project Demonstrations",
      description:
        "Architecture walkthroughs inspired by Laistung's real-world airport, refinery, pharma, and infrastructure automation engagements.",
    },
  ],
  gallery: [
    {
      src: "/img/experience/cognidel-lab.webp",
      caption: "Hands-On Robotics & Conveyor Control Bench — Practical Student Automation Training",
      isAuthentic: true,
    },
    {
      src: "/img/experience/nu-plc-io-rack.jpg",
      caption: "NU–LAISTUNG Experience Centre Brochure Hardware Reference — Industrial PLC / DCS & RS-485 Telemetry Rack",
      isAuthentic: true,
    },
    {
      src: "/img/experience/nu-hmi-panel.jpg",
      caption: "NU–LAISTUNG Experience Centre Brochure Hardware Reference — Operator HMI & Emergency Safety Station",
      isAuthentic: true,
    },
    {
      src: "/img/experience/robotics-training.webp",
      caption: "Industrial Robotics Cell Commissioning & Safety Inspection Training",
      isAuthentic: true,
    },
    {
      src: "/img/illustrative/experience-center-concept.jpg",
      caption: "Conceptual Lab Architectural Overview — Experience Centre Floor Visual",
      isAuthentic: false,
    },
    {
      src: "/img/services/serv23.jpg",
      caption: "Laistung Industrial Engineering & Hands-On Machine Qualification Session",
      isAuthentic: true,
    },
  ],
  upcomingEvents: [
    {
      id: "evt-plc-scada",
      title: "Basic Industry 4.0 Training (2 Weeks — Siemens TIA Portal V20)",
      category: "Workshop",
      schedule: "4 hours/day • Recurring Oman Cohort at NU Al Hail Campus",
      audience: "Final-Year Engineering Students, Fresh Graduates & Technicians",
      summary:
        "Foundational Siemens S7-1200 PLC, KTP700 HMI, and SINAMICS V20 VFD integration hands-on bootcamp.",
      status: "Recurring Program",
    },
    {
      id: "evt-advanced-i40",
      title: "Advanced Industry 4.0 Training (4 Weeks — WinCC SCADA & Pilot Tank)",
      category: "Technical Session",
      schedule: "4 hours/day • Recurring Oman Cohort at NU Al Hail Campus",
      audience: "Early-Career Engineers & Practicing Automation Specialists",
      summary:
        "End-to-end S7-1200/S7-1500 PROFINET/OPC UA networking, WinCC SCADA, and live Conveyor + Process Tank Pilot Unit commissioning.",
      status: "Recurring Program",
    },
    {
      id: "evt-industry-40",
      title: "3-Day Industry 4.0 Awareness & Industrial Visit Program",
      category: "Industry Interaction",
      schedule: "4 hours/day • Open for University Groups & Corporate Batches",
      audience: "Undergraduate Cohorts, Orientation Groups & Industry Teams",
      summary:
        "Immersive orientation featuring live Siemens Industry 4.0 demo kits, WinCC SCADA walkthroughs, and Certificate of Participation.",
      status: "Recurring Program",
    },
    {
      id: "evt-cognidel-pg",
      title: "Cognidel Smart Factory Diploma & Placement Pathways (PGDSFA / ADSFA)",
      category: "Project Demo",
      schedule: "Ongoing Cohorts • Bangalore & Global Online/In-Plant Coordination",
      audience: "Graduates Seeking 3-Month / 2-Month Job-Ready Automation Diplomas",
      summary:
        "Joint Laistung–Cognidel career track spanning PLC, SCADA, HMI, VFD, Servo, IoT, DCS, Robotics & MES modules.",
      status: "Recurring Program",
    },
  ] as ExperienceEvent[],
};

export const COGNIDEL_PARTNER = {
  name: "Cognidel Academy",
  tagline: "Partner Company & Specialized Industrial Automation Training Subsidiary",
  logo: "/img/partners/cognidel-logo-w.png",
  websiteUrl: "https://www.cognidel.com",
  location: "Bangalore, India & International Training Network",
  summary:
    "Cognidel Academy evolved out of Laistung Solutions to bridge the gap between academic theory and live Smart Factory industrial engineering through OEM-aligned hardware labs, real-time systems integration, and 100% placement-assisted career pathways.",
  stats: [
    { value: "4+ Offices", label: "Innovation Across 4+ Countries" },
    { value: "500+ Students", label: "Trained & Enrolled Specialists" },
    { value: "50+ Companies", label: "Hiring & Client Network" },
    { value: "15+ Years", label: "Leading Automation Expertise" },
  ],
  programs: [
    {
      code: "PGDSFA",
      title: "Post Graduate Diploma in Smart Factory Automation",
      duration: "3 Months",
      highlights: ["100% Placement Support", "Free In-Plant Training", "On-Site Project Exposure"],
      topics: ["PLC", "SCADA", "HMI", "VFD", "Network", "Servo", "IoT", "DCS"],
    },
    {
      code: "ADSFA",
      title: "Advanced Diploma in Smart Factory Automation",
      duration: "2 Months",
      highlights: ["100% Placement Assurance", "OEM Hardware Labs"],
      topics: ["PLC", "SCADA", "HMI", "VFD", "Network", "Servo", "DCS"],
    },
    {
      code: "DSFA",
      title: "Diploma in Smart Factory Automation",
      duration: "1 Month",
      highlights: ["Core Control Systems", "Hands-On Lab Bench"],
      topics: ["PLC", "SCADA", "HMI", "VFD", "Network", "Servo"],
    },
    {
      code: "CSFA",
      title: "Certification in Smart Factory Automation",
      duration: "14 Days",
      highlights: ["Fast-Track Intensive", "Certification Validated"],
      topics: ["PLC", "SCADA", "HMI", "VFD", "Network"],
    },
  ] as CognidelProgram[],
  addonModules: [
    "Robotics",
    "Motion and Servo",
    "Vision System",
    "SQL and Historian",
    "RTU and Telemetry",
    "Advanced Industrial Communications",
    "Manufacturing Execution System (MES)",
    "Customised Systems",
    "DCS and PAC",
  ],
  oemPartners: [
    "Siemens",
    "Allen-Bradley / Rockwell",
    "Schneider Electric",
    "Wonderware",
    "Festo",
    "Mitsubishi Electric",
    "ABB",
    "Delta",
    "Omron",
    "Wecon",
    "GE",
  ],
};

export const LAISTUNG_ACADEMY = {
  title: "Laistung Academy",
  subtitle: "Experience a learning journey never like before.",
  paragraphs: [
    "At Laistung Academy, we are dedicated to empowering individuals with the skills and knowledge necessary to excel in the dynamic field of automation. Our comprehensive training programs cover a wide range of automation solutions, ensuring that our trainees are well-equipped to meet industry demands.",
    "Cognidel Academy, our specialized subsidiary focused exclusively on industrial automation training, delivers top-tier training tailored to the specific needs of the industrial sector. By leveraging the combined resources and expertise of both Laistung and Cognidel, we provide a learning experience that is unparalleled in quality and impact.",
    "Our curriculum is designed to be both rigorous and practical, incorporating the latest advancements in automation technology and methodologies. Students gain hands-on experience with cutting-edge tools and techniques, preparing them for real-world challenges in the automation industry.",
    "At Laistung Academy, we believe in the power of education to transform careers and industries. Our commitment to excellence is reflected in the success of our graduates, who go on to become leaders and innovators in their fields. Join us at Laistung Academy to embark on a journey of growth and achievement in the exciting world of automation.",
  ],
  cognidelUrl: "https://www.cognidel.com",
  cognidelLogo: "/img/partners/cognidel-logo-w.png",
};
