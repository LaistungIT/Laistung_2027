export interface CareerOpening {
  id: string;
  title: string;
  company?: string;
  department: string;
  location: string;
  experience?: string;
  type: string;
  badge?: string;
  summary: string;
  responsibilities?: string[];
  requirements: string[];
  contactEmail?: string;
  contactPhone?: string;
}

export const CAREERS_DATA = {
  bannerHeading: "Welcome to Laistung team!",
  bannerSubheading: "Careers @laistung",
  joinHeading: "Want to Join Laistung Family?",
  joinEmail: "hr@laistung.com",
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
      id: "automation-engineering-manager",
      title: "Automation Engineering Manager",
      company: "Laistung",
      department: "Industrial Automation",
      location: "Bengaluru",
      experience: "8–10 Years",
      type: "Full-Time",
      summary:
        "Lead end-to-end automation projects, manage engineering teams, and deliver industrial automation solutions across multiple international projects.",
      responsibilities: [
        "Lead end-to-end automation projects",
        "Manage engineering teams",
        "Deliver industrial automation solutions across multiple international projects",
        "Plan, execute and ensure timely project delivery",
        "Coordinate with cross-functional teams and clients",
        "Drive technical strategy and continuous improvement",
        "Ensure quality, safety and compliance in all projects",
      ],
      requirements: [
        "8–10 years of experience in industrial automation engineering and project delivery",
        "Proven ability to lead engineering teams across international automation projects",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 9900016641",
    },
    {
      id: "proposal-engineer-industrial-automation",
      title: "Proposal Engineer (Industrial Automation)",
      company: "Laistung",
      department: "Industrial Automation",
      location: "Bangalore",
      experience: "2–5 Years",
      type: "Full-Time",
      badge: "Immediate Joining Preferred",
      summary:
        "Responsible for preparing technical and commercial proposals, cost estimation, and coordinating with vendors for pricing and procurement planning in industrial automation projects.",
      responsibilities: [
        "Review client RFQs and tender documents.",
        "Prepare technical & commercial proposals for PLC, SCADA, and control systems.",
        "Develop basic system design, I/O list, and Bill of Materials (BOM).",
        "Estimate total project cost including hardware, software, and services.",
        "Coordinate with vendors for quotations and material pricing.",
        "Evaluate vendor offers and ensure cost optimization.",
        "Maintain proposal documentation and costing records.",
      ],
      requirements: [
        "Bachelor's Degree / Diploma in Electrical, Electronics, Instrumentation, or related field.",
        "2–5 years of experience in Proposal / Estimation / Purchase Coordination in the Industrial Automation domain.",
        "Hands-on knowledge of PLC, SCADA, HMI, VFDs, and industrial communication protocols.",
        "Strong analytical, negotiation, and vendor management skills.",
        "Excellent communication and coordination abilities.",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 77360 39603",
    },
    {
      id: "junior-robotics-engineer",
      title: "Junior Robotics Engineer",
      company: "Laistung",
      department: "Industrial Robotics",
      location: "Bengaluru",
      experience: "0–2 Years",
      type: "Full-Time",
      badge: "Immediate Joiners Preferred",
      summary:
        "Support industrial robot programming, PLC integration, troubleshooting, and on-site commissioning projects.",
      requirements: [
        "Basic knowledge of Industrial Robots, PLCs & Automation.",
        "Good troubleshooting and communication skills.",
        "Willingness to travel and work on commissioning projects.",
        "Immediate joiners preferred.",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 7736039603",
    },
    {
      id: "senior-robotics-engineer",
      title: "Senior Robotics Engineer",
      company: "Laistung",
      department: "Industrial Robotics",
      location: "Bengaluru",
      experience: "4+ Years",
      type: "Full-Time",
      badge: "Immediate Joiners Preferred",
      summary:
        "Lead industrial robot programming, commissioning, PLC integration, fieldbus networking, and robotic system execution.",
      requirements: [
        "Hands-on experience in robot programming & commissioning.",
        "Strong knowledge of PLC integration, industrial networking & fieldbus protocols.",
        "Experience in troubleshooting robotic systems and project execution.",
        "Immediate joiners preferred.",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 7736039603",
    },
    {
      id: "purchase-procurement-engineer",
      title: "Purchase & Procurement Engineer",
      company: "Laistung",
      department: "Procurement & Supply Chain",
      location: "Bangalore, India",
      experience: "0–2 Years",
      type: "Full-Time",
      badge: "Immediate Joiner",
      summary:
        "Manage procurement and vendor coordination for industrial automation components, instrumentation, and control panels.",
      requirements: [
        "Bachelor's degree in Electrical, Electronics, Instrumentation, or Automation Engineering.",
        "0–2 years of procurement experience in industrial automation, preferably within the pharmaceutical industry.",
        "Strong technical knowledge of PLCs, SCADA systems, instrumentation, control panels, and automation components.",
        "Proven negotiation skills and experience in vendor management and supplier development.",
        "Familiarity with ERP/procurement systems and documentation processes is an advantage.",
        "Good communication, coordination, and analytical skills.",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 9900016641",
    },
    {
      id: "jr-hr-executive",
      title: "Jr. HR Executive",
      company: "Laistung",
      department: "Human Resources",
      location: "Bengaluru",
      experience: "0–1 Years",
      type: "Full-Time",
      summary:
        "Support recruitment activities, employee records, HR documentation, site access passes, and day-to-day office operations.",
      responsibilities: [
        "Assist with recruitment activities, including candidate coordination, interview scheduling, and onboarding support.",
        "Maintain employee records, attendance, leave details, and basic HR documentation.",
        "Prepare and process employee, contractor, and visitor passes and work permits.",
        "Coordinate with internal teams and external stakeholders for smooth site access and compliance.",
        "Provide administrative support to leadership and project teams, including documentation and communication.",
        "Assist with vendor coordination and basic procurement follow-ups.",
        "Maintain records and support smooth day-to-day office operations.",
      ],
      requirements: [
        "0–1 years of experience in HR or administrative coordination.",
        "Strong documentation, organization, and communication skills.",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 9900016641",
    },
    {
      id: "jr-admin-executive",
      title: "Jr. Admin Executive",
      company: "Laistung",
      department: "Administration",
      location: "Bengaluru",
      experience: "0–1 Years",
      type: "Full-Time",
      summary:
        "Provide administrative and operational support covering recruitment coordination, records management, vendor follow-ups, and site access compliance.",
      responsibilities: [
        "Assist with recruitment activities, including candidate coordination, interview scheduling, and onboarding support.",
        "Maintain employee records, attendance, leave details, and basic HR documentation.",
        "Prepare and process employee, contractor, and visitor passes and work permits.",
        "Coordinate with internal teams and external stakeholders for smooth site access and compliance.",
        "Provide administrative support to leadership and project teams, including documentation and communication.",
        "Assist with vendor coordination and basic procurement follow-ups.",
        "Maintain records and support smooth day-to-day office operations.",
      ],
      requirements: [
        "0–1 years of experience in office administration or HR operations.",
        "Strong coordination, documentation, and communication skills.",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 9900016641",
    },
    {
      id: "sales-executive-cognidel",
      title: "Sales Executive",
      company: "Cognidel",
      department: "Sales & Business Development",
      location: "Bangalore",
      experience: "0–1 Years (Freshers Welcome)",
      type: "Full-Time",
      badge: "Cognidel",
      summary:
        "As a Sales Executive, you will be responsible for driving sales growth by managing client interactions and converting prospects into customers. You will play a key role in achieving business targets and building strong customer relationships.",
      responsibilities: [
        "Handle inbound & outbound sales calls",
        "Convert the leads into sales",
        "Manage enquiries, follow-ups, and closures",
        "Maintain and update lead database (CRM)",
      ],
      requirements: [
        "Strong communication skills",
        "Confident in handling calls",
        "Basic understanding of sales processes",
        "Freshers or candidates with 0–1 years experience can apply",
      ],
      contactEmail: "hr@laistung.com",
      contactPhone: "+91 9900071123",
    },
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
