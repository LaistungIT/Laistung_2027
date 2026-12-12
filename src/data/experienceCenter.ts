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

export const EXPERIENCE_CENTER = {
  title: "LAISTUNG EXPERIENCE CENTER",
  partnerName: "National University",
  subheading:
    "Bridging Industrial Technology, Engineering Education and Real-World Innovation.",
  heroNotice:
    "Conceptual architectural & laboratory visuals shown below are clearly marked as illustrative renders until official National University Experience Center photography is provided.",
  heroImage: "/img/illustrative/experience-center-concept.jpg",
  introduction: {
    heading: "Where Industry Engineering Meets Academic Excellence",
    paragraphs: [
      "The Laistung Experience Center at National University establishes a dedicated, industry-oriented engineering hub designed to bridge the gap between theoretical engineering education and live industrial automation practice.",
      "Built through the strategic collaboration between Laistung Solutions and National University, the Experience Center immerses students, faculty, and industry partners in real-world PLC and SCADA architectures, robotic production cells, smart manufacturing workflows, and Industry 4.0 digital transformation.",
    ],
  },
  collaboration: {
    heading: "Laistung × National University Collaboration",
    description:
      "Combining Laistung's 15+ years of international turnkey system integration experience across 100+ projects with National University's academic engineering ecosystem, the partnership cultivates industry-ready automation engineers through hands-on laboratory exposure, live project demonstrations, and structured technical mentorship.",
    pillars: [
      {
        title: "Industry-Academia Bridge",
        detail: "Direct alignment between university engineering curricula and live industrial automation standards.",
      },
      {
        title: "Applied Innovation Hub",
        detail: "Joint environment for prototyping robotics, SCADA telemetry, and smart manufacturing cells.",
      },
      {
        title: "Workforce Readiness",
        detail: "Graduating engineers trained on authentic industrial hardware, safety protocols, and commissioning practices.",
      },
    ],
  },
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
      src: "/img/illustrative/experience-center-concept.jpg",
      caption: "Conceptual Lab Render — Robotics & PLC/SCADA Demonstration Floor (Official facility photos pending)",
      isAuthentic: false,
    },
    {
      src: "/img/illustrative/piping-process.jpg",
      caption: "Conceptual Process Skid & Instrumentation Demonstration Visual",
      isAuthentic: false,
    },
    {
      src: "/img/illustrative/digital-platform.jpg",
      caption: "Conceptual Industry 4.0 & SCADA Telemetry Wall Visual",
      isAuthentic: false,
    },
    {
      src: "/img/services/serv23.jpg",
      caption: "Laistung Training & Engineering Knowledge Session (From Laistung Training archive)",
      isAuthentic: true,
    },
  ],
  upcomingEvents: [
    {
      id: "evt-plc-scada",
      title: "Hands-On PLC & Redundant SCADA Architecture Bootcamp",
      category: "Workshop",
      schedule: "[Editable Date — Cohort Schedule Managed by National University & Laistung]",
      audience: "Final-Year Engineering Students & Junior Automation Engineers",
      summary:
        "Practical lab intensive covering IEC 61131 logic design, HMI alarm hierarchy, and redundant SCADA failover simulation.",
      status: "Scheduled / Editable",
    },
    {
      id: "evt-robotics-cell",
      title: "Six-Axis Robotics Integration & Conveyor Safety Systems Lab",
      category: "Technical Session",
      schedule: "[Editable Date — Monthly Technical Series]",
      audience: "Mechatronics, Mechanical & Electrical Engineering Cohorts",
      summary:
        "Interactive cell demonstration exploring PLC-to-robot synchronization, end-effector selection, and ISO 10218 safety zoning.",
      status: "Scheduled / Editable",
    },
    {
      id: "evt-industry-40",
      title: "Industry 4.0 & Smart Manufacturing Open House",
      category: "Industry Interaction",
      schedule: "[Editable Date — Quarterly Industry Summit]",
      audience: "Plant Directors, Industry Partners & University Faculty",
      summary:
        "Live facility tour and technical panel bridging academic research with real-world industrial digitalization.",
      status: "Recurring Program",
    },
    {
      id: "evt-project-demo",
      title: "Critical Infrastructure Automation Case Study Walkthrough",
      category: "Project Demo",
      schedule: "[Editable Date — Bi-Monthly Seminar]",
      audience: "Students, Faculty & Visiting Engineering Teams",
      summary:
        "Engineering deep-dive into aviation fuel farm SCADA, multi-PLC ground lighting, and pumping station automation architectures.",
      status: "Recurring Program",
    },
  ] as ExperienceEvent[],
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
  cognidelLogo: "/img/logo/logo-w.png",
};
