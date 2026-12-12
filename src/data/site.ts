export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export interface OfficeLocation {
  id: string;
  entity: string;
  country: string;
  city: string;
  address: string;
  phone: string;
  coordinates: { lat: number; lng: number };
  mapQuery: string;
}

export interface CompanyStat {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  tag: string;
  title: string;
  description: string;
  image: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName: "Award" | "Sliders" | "Cpu" | "ShieldCheck" | "Headphones";
  originalIcon: string;
}

export const SITE_META = {
  brandName: "Laistung",
  legalName: "Laistung Solutions",
  tagline: "Efficiency Redefined",
  url: "https://www.laistung.com",
  title: "Laistung Solutions | Industrial Automation & Engineering Company",
  description:
    "Laistung is a leading industrial automation company offering advanced system integration and custom machine building, with comprehensive turnkey engineering, automation, robotics, and digital solutions.",
  primaryPhone: "+91-8884977127",
  secondaryPhone: "+91 74060 00747",
  emails: {
    info: "info@laistung.com",
    sales: "sales@laistung.com",
    careers: "careers@laistung.com",
  },
  ogImage: "/img/images/og-laistung.jpg",
  logoWhite: "/img/logo/logo.svg",
  logoFullWhite: "/img/logo/Laistung_logo.svg",
  favicon: "/img/logo/favicon.svg",
  copyright: "© 2026 Laistung Solutions. All Rights Reserved.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "Pharma & Life Sciences",
        href: "/industries/pharma-life-sciences",
        description: "21 CFR Part 11, GAMP & bioprocessing automation",
      },
      {
        label: "Food & Beverages",
        href: "/industries/food-beverages",
        description: "HACCP, FDA & high-speed bottling and packaging",
      },
      {
        label: "Oil & Gas",
        href: "/industries/oil-gas",
        description: "Onshore/offshore platforms, refineries & pipelines",
      },
      {
        label: "Automotive",
        href: "/industries/automotive",
        description: "IATF 16949 robotic assembly & testing lines",
      },
      {
        label: "Robotics",
        href: "/industries/robotics",
        description: "Turnkey 6-axis robot cells, AGVs & vision systems",
      },
      {
        label: "Material Handling",
        href: "/industries/material-handling",
        description: "ASRS, sortation, AGVs & warehouse automation",
      },
      {
        label: "Power & Energy",
        href: "/industries/power-energy",
        description: "IEC 61850 substations, EMS, BESS & grid SCADA",
      },
      {
        label: "Metals & Mining",
        href: "/industries/metals-mining",
        description: "Autonomous ore processing, conveyors & mills",
      },
    ],
  },
  {
    label: "Solutions & Services",
    href: "/services",
    children: [
      {
        label: "Design Engineering",
        href: "/services/design-engineering",
        description: "Multi-disciplinary CAD/CAE & international code compliance",
      },
      {
        label: "Industrial Automation",
        href: "/services/industrial-automation",
        description: "PLC, DCS, HMI, SCADA, Batch, Safety, Drives & MES",
      },
      {
        label: "Qualification & Validation",
        href: "/services/qualification-validation",
        description: "GAMP, ISPE, ASTM E2500, IQ/OQ & process validation",
      },
      {
        label: "Digitalization",
        href: "/services/digitalization",
        description: "Industry 4.0 transparency, traceability & MES/ERP integration",
      },
      {
        label: "System Engineering",
        href: "/services/system-engineering",
        description: "Conceptual design, URS, facility layout & clean piping",
      },
      {
        label: "Training",
        href: "/services/training",
        description: "Hands-on PLC, HMI, equipment design & qualification training",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Experience Center", href: "/experience-center" },
  { label: "News & Insights", href: "/news" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export const HERO_CONTENT = {
  headline: "Redefining Efficiency Through Advanced Industrial Automation.",
  legacyHeadline: "REDEFINING EFFICIENCY WITH Digital Innovation",
  supportingText:
    "Unlocking seamless integration with comprehensive turnkey engineering, automation and digital solutions.",
  pillars: [
    {
      label: "Innovation Centred",
      icon: "/img/icons/slicon3.svg",
      summary: "Forward-engineered automation architectures built around Industry 4.0.",
    },
    {
      label: "Team Expertise",
      icon: "/img/icons/team.svg",
      summary: "Multi-disciplinary engineers experienced across PLC, SCADA, robotics and validation.",
    },
    {
      label: "Ethical Standards",
      icon: "/img/icons/shield.svg",
      summary: "Strict adherence to global safety, quality, regulatory and engineering codes.",
    },
    {
      label: "Tailored Solutions",
      icon: "/img/icons/slicon2.svg",
      summary: "Platform-independent turnkey systems engineered to each facility's exact operational goals.",
    },
  ],
};

export const COMPANY_INTRO = {
  eyebrow: "Creating an Impact",
  heading: "Innovative System Integrator & Custom Machine Builder",
  paragraphs: [
    "Laistung is a pioneering leader in industrial automation, specializing in advanced system integration and custom machine building. We provide comprehensive turnkey solutions, managing every stage from initial design to project execution. Our team of expert engineers excels in designing, constructing, testing, delivering, installing, and commissioning fully automated systems, all within a quality-centric environment. Choose Laistung to experience innovative, reliable, and efficient automation solutions that drive your success.",
    "Our commitment extends beyond installation, offering regular maintenance and technical support to ensure your automated systems operate seamlessly throughout their lifespan. We are celebrated in the advanced manufacturing industry for our intelligent and cutting-edge designs, delivering robust, fully automated solutions for complex and demanding applications.",
    "Laistung Solutions is an innovative system integrator and custom machine builder for industrial automation solutions. We provide the turnkey solutions from design concept to project implementation.",
  ],
  archivedAutomationHighlight: {
    title: "Leading Automation Experts",
    description:
      "We are a premier provider of advanced automation technologies, offering customized solutions that streamline operations and drive growth. Our expertise spans design, implementation, and maintenance of automation systems, ensuring reliability and excellence in every project.",
    image: "/img/images/automation.jpg",
  },
  lifecycleStages: [
    {
      step: "01",
      title: "Conceptual Engineering",
      detail: "Requirements discovery, URS development, feasibility analysis, and process architecture.",
    },
    {
      step: "02",
      title: "Design & Development",
      detail: "Multi-disciplinary CAD/CAE mechanical, electrical, piping, and control panel design.",
    },
    {
      step: "03",
      title: "System Integration",
      detail: "PLC, DCS, SCADA, HMI, robotics, drives, MES, and ERP connectivity on global platforms.",
    },
    {
      step: "04",
      title: "Custom Machine Building",
      detail: "Purpose-built automation skids, assembly cells, and special-purpose industrial machinery.",
    },
    {
      step: "05",
      title: "Testing & Validation",
      detail: "FAT, SAT, GAMP/ISPE/ASTM E2500 qualification, IQ/OQ, and regulatory traceability.",
    },
    {
      step: "06",
      title: "Installation",
      detail: "On-site mechanical, electrical, instrumentation, and field network deployment.",
    },
    {
      step: "07",
      title: "Commissioning",
      detail: "End-to-end calibration, loop checks, dry/wet runs, and live production handover.",
    },
    {
      step: "08",
      title: "Maintenance & Support",
      detail: "Lifecycle technical support, preventive diagnostics, upgrades, and system optimization.",
    },
  ],
  aboutExpertiseParagraphs: [
    "We specialize in integrating off-the-shelf subsystems and components for standard industrial applications, utilizing a variety of software platforms. With our extensive experience in machine building and systems integration, we collaborate effectively with leading manufacturers of robotics and automation equipment.",
    "We take pride in our partnerships with top industrial robot suppliers and automation leaders such as Siemens, Allen Bradley, and others. These collaborations enable us to offer flexible specifications, state-of-the-art technology, and outstanding customer support for all your automation needs.",
    "We are at the forefront of advancing Industry 4.0 technologies for SMART Factory implementation. Our operations span a wide range of sectors, including Pharmaceuticals, Aerospace, Food and beverage, Chemicals, Mining nuclear, and more. We primarily serve the world's largest and most renowned corporations.",
  ],
};

export const VISION_MISSION = {
  heading: "Guiding Principles : Our Vision and Mission",
  vision: {
    title: "Vision",
    icon: "/img/icons/eye.svg",
    statement:
      "We envision a future where intelligent automation revolutionizes industries by driving unparalleled efficiency and fostering groundbreaking innovation. This transformative technology will empower human potential and promote global sustainability.",
  },
  mission: {
    title: "Mission",
    icon: "/img/icons/rocket.svg",
    statement:
      "Our Mission is to provide innovative, reliable automation solutions that enhance efficiency, empower human capabilities, and promote sustainability, driving growth and ensuring a smarter future.",
  },
};

export const COMPANY_STATS: CompanyStat[] = [
  {
    id: "clients",
    value: "50+",
    numericTarget: 50,
    suffix: "+",
    tag: "Satisfied Clients",
    title: "Celebrates 50+ Satisfied Clients",
    description:
      "We proudly announce reaching over 50 satisfied clients, showcasing its commitment to excellence and customer satisfaction. The company thanks its clients for their trust and support, looking forward to future successes.",
    image: "/img/counter/1.jpg",
  },
  {
    id: "employees",
    value: "45+",
    numericTarget: 45,
    suffix: "+",
    tag: "Employees",
    title: "Employees to Boost our Team",
    description:
      "At the heart of our company is our dedicated team of 45+ talented employees. Each member brings a wealth of knowledge, diverse skills, and a passion for excellence. Together, we form a cohesive unit committed to delivering innovative and efficient automation solutions that meet and exceed our clients expectations.",
    image: "/img/counter/2.jpg",
  },
  {
    id: "countries",
    value: "4+",
    numericTarget: 4,
    suffix: "+",
    tag: "Countries",
    title: "Innovation Across 4+ Countries",
    description:
      "With a presence in over four continents, our team of exceptional minds drives innovation and excellence globally. Our diverse professionals collaborate seamlessly, bringing unique perspectives and expertise, ensuring we deliver cutting-edge solutions and exceed client expectations worldwide.",
    image: "/img/counter/3.jpg",
  },
  {
    id: "industry4",
    value: "4.0",
    tag: "Industry 4.0",
    title: "Driving Value with Industry 4.0",
    description:
      "Digital transformation drives value by integrating Industry 4.0 technologies such as IoT, AI, and cloud computing, optimizing operations, improving productivity, and fostering innovation across industries.",
    image: "/img/counter/industy_4.jpg",
  },
  {
    id: "projects",
    value: "100+",
    numericTarget: 100,
    suffix: "+",
    tag: "100+ Projects in 5 Countries",
    title: "100+ Projects in 5 Countries",
    description:
      "Celebrates delivering over 100 projects across 5 countries, marking a significant achievement in global impact and client satisfaction. Led by innovation and dedication, continues to expand its influence as a trusted industry leader.",
    image: "/img/counter/5.jpg",
  },
  {
    id: "experience",
    value: "15+",
    numericTarget: 15,
    suffix: "+",
    tag: "Years Experience",
    title: "Years Experience",
    description:
      "With over 15+ years of expertise, we lead the automation sector, delivering innovative solutions and high-quality services worldwide. Our commitment to excellence and customer satisfaction has made us a trusted industry partner.",
    image: "/img/counter/6.jpg",
  },
];

export const JOURNEY_SECTION = {
  title: "Our Journey So Far",
  subtitle: "FATHER OF LAISTUNG",
  founderNote:
    "Preserved from Laistung's original Journey So Far showcase. Editable founder biography and portrait block ready for official company completion.",
  ctaPrompt: "Are you already convinced of",
  ctaButton: "Get Started",
};

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    title: "Expertise",
    description:
      "Our team comprises experienced engineers and technicians with a proven track record in automation solutions",
    iconName: "Award",
    originalIcon: "/img/icons/staff.svg",
  },
  {
    title: "Customization",
    description:
      "We understand that each business has unique requirements, and we tailor our solutions accordingly",
    iconName: "Sliders",
    originalIcon: "/img/icons/quality.svg",
  },
  {
    title: "Innovation",
    description:
      "Staying updated with the latest technological advancements to provide state-of-the-art solutions",
    iconName: "Cpu",
    originalIcon: "/img/icons/like.svg",
  },
  {
    title: "Reliability",
    description:
      "We are committed to delivering reliable systems that contribute to your long-term success",
    iconName: "ShieldCheck",
    originalIcon: "/img/icons/staff.svg",
  },
  {
    title: "Support",
    description:
      "From initial consultation to post-implementation support, we are with you every step of the way",
    iconName: "Headphones",
    originalIcon: "/img/icons/quality.svg",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "uk",
    entity: "LAISTUNG UK LTD",
    country: "United Kingdom",
    city: "Stockport, England",
    address: "26 Highfield Close, Stockport, England, SK3 8UB",
    phone: "+44 7435408173",
    coordinates: { lat: 53.3976, lng: -2.1725 },
    mapQuery: "https://maps.google.com/?q=26+Highfield+Close,+Stockport,+England,+SK3+8UB",
  },
  {
    id: "uae",
    entity: "LAISTUNG FZCO",
    country: "United Arab Emirates",
    city: "Dubai Silicon Oasis, Dubai",
    address: "DSO IFZA IFZA Properties Dubai Silicon Oasis Dubai, United Arab Emirates",
    phone: "+971 554947272",
    coordinates: { lat: 25.1212, lng: 55.3773 },
    mapQuery: "https://maps.google.com/?q=IFZA+Properties+Dubai+Silicon+Oasis+Dubai",
  },
  {
    id: "oman",
    entity: "LAISTUNG SOLUTIONS LLC",
    country: "Oman",
    city: "Madinat Qaboos, Muscat",
    address:
      "Building No: 2118 Way No 2141 Block Name:221 Plot No 132 Street 2141, Bawshar Madinat Qaboos, Muscat, Oman",
    phone: "+968 78874157",
    coordinates: { lat: 23.5978, lng: 58.4368 },
    mapQuery: "https://maps.google.com/?q=Madinat+Qaboos+Muscat+Oman",
  },
  {
    id: "india",
    entity: "LAISTUNG INDIA PVT. LTD",
    country: "India",
    city: "Bengaluru, Karnataka",
    address: "1st Floor, 1E, 319, Hosur Rd, Bommanahalli, Bengaluru, Karnataka 560068",
    phone: "+91 74060 00747",
    coordinates: { lat: 12.9056, lng: 77.6251 },
    mapQuery:
      "https://maps.google.com/?q=1st+Floor,+1E,+319,+Hosur+Rd,+Bommanahalli,+Bengaluru,+Karnataka+560068",
  },
];

export const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "#linkedin-pending", status: "Official URL pending confirmation" },
  { name: "YouTube", href: "#youtube-pending", status: "Official URL pending confirmation" },
  { name: "X (Twitter)", href: "#twitter-pending", status: "Official URL pending confirmation" },
  { name: "Instagram", href: "#instagram-pending", status: "Official URL pending confirmation" },
  { name: "Facebook", href: "#facebook-pending", status: "Official URL pending confirmation" },
  { name: "Pinterest", href: "#pinterest-pending", status: "Official URL pending confirmation" },
];
