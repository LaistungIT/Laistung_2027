export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

export const CAREERS_DATA = {
  bannerHeading: "Welcome to Laistung team!",
  bannerSubheading: "Careers @laistung",
  joinHeading: "Want to Join Laistung Family?",
  joinEmail: "careers@laistung.com",
  heroImage: "/img/images/careers.jpg",
  illustration: "/img/images/career.svg",
  lifeAtLaistung: [
    {
      title: "International Field Exposure",
      description:
        "Work directly on flagship industrial automation, aviation infrastructure, pharma, and robotics deployments across India, UAE, Oman, and the United Kingdom.",
    },
    {
      title: "Multidisciplinary Engineering Culture",
      description:
        "Collaborate across PLC/SCADA controls, mechanical design, validation engineering, robotics, and enterprise software platforms.",
    },
    {
      title: "Continuous Learning & Academy Access",
      description:
        "Grow alongside Laistung Academy, Cognidel Academy, and the National University Experience Center with hands-on exposure to emerging Industry 4.0 technologies.",
    },
  ],
  careerGrowthPillars: [
    "Structured mentorship from senior system integration & commissioning leads",
    "Cross-platform certification paths across Siemens, Allen-Bradley, SCADA, and GAMP validation",
    "Direct pathways from junior commissioning engineer to international project lead",
  ],
  openPositions: [
    {
      id: "plc-scada-eng",
      title: "PLC & SCADA Automation Engineer",
      department: "Industrial Automation",
      location: "Bengaluru / Dubai / Muscat",
      type: "Full-Time",
      summary:
        "Design, program, test, and commission Siemens S7-400/1500, Allen-Bradley, WinCC, and Wonderware SCADA systems for industrial and airport projects.",
      requirements: [
        "Hands-on experience with IEC-61131 PLC programming & redundant SCADA architectures",
        "Willingness to travel for FAT, SAT, and on-site plant commissioning",
      ],
    },
    {
      id: "robotics-integration-eng",
      title: "Robotics & Mechatronics Integration Engineer",
      department: "Robotics & Production Lines",
      location: "Bengaluru, India",
      type: "Full-Time",
      summary:
        "Engineer 6-axis robot cells, vision inspection stations, conveyor handshaking, and ISO 10218 safety architectures.",
      requirements: [
        "Experience with industrial robot controllers, PLC safety interlocks, and end-effector design",
        "Strong grasp of cycle-time optimization and automated assembly cells",
      ],
    },
    {
      id: "validation-eng",
      title: "Qualification & Validation Engineer (Pharma / Life Sciences)",
      department: "Qualification & Validation",
      location: "Bengaluru / Client Sites",
      type: "Full-Time",
      summary:
        "Execute DQ, IQ, OQ, PQ, and Computerized System Validation (CSV) in alignment with GAMP 5, ISPE, ASTM E2500, and 21 CFR Part 11.",
      requirements: [
        "Solid background in pharmaceutical equipment & clean utility qualification",
        "Thorough documentation and traceability matrix execution",
      ],
    },
    {
      id: "process-design-eng",
      title: "Design & Process Piping Engineer",
      department: "Design & System Engineering",
      location: "Bengaluru / UAE",
      type: "Full-Time",
      summary:
        "Produce CAD/CAE mechanical layouts, clean utility piping designs, P&IDs, and equipment specs compliant with ASME, API, and ANSI standards.",
      requirements: [
        "Proficiency in industrial CAD/CAE toolchains and facility layout engineering",
        "Knowledge of pressure vessels, process skids, and utility estimations",
      ],
    },
    {
      id: "fullstack-iiot-eng",
      title: "Full-Stack / Industrial Digitalization Engineer",
      department: "Digitalization & Software Solutions",
      location: "Bengaluru / Remote Hybrid",
      type: "Full-Time",
      summary:
        "Build enterprise operations platforms, permit management portals, MES/ERP data connectors, and real-time SCADA telemetry dashboards.",
      requirements: [
        "Experience with TypeScript/React, relational databases, and REST/IIoT telemetry pipelines",
        "Strong focus on reliability, audit trails, and responsive enterprise UI",
      ],
    },
  ] as CareerOpening[],
};
