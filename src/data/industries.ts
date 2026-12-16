export interface IndustryItem {
  slug: string;
  legacyPath: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  heroImage: string;
  secondaryImage: string;
  serviceCardImage: string;
  icon: string;
  accentColor: string;
  hereWeDoHeading: string;
  hereWeDoBody: string;
  expertiseHeading: string;
  expertiseIntro: string;
  expertiseItems: { title: string; icon: string }[];
  standardsHeading: string;
  standardsBody: string;
  closingHeading: string;
  closingBody: string;
  standardsBadges: string[];
  relatedProjectSlugs: string[];
  visualTheme: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "pharma-life-sciences",
    legacyPath: "/pharma",
    title: "Pharma & Life Science",
    shortTitle: "Pharma & Life Sciences",
    metaTitle: "Pharma & Life Science Industry | Laistung Solutions",
    metaDescription:
      "Explore Laistung Solutions for innovative strategies in the Pharma & Life Science industry. Transform your business with our expert insights and solutions.",
    summary:
      "Our expertise in bioprocessing equipment fabrication assures high-quality pharmaceutical production.",
    heroImage: "/img/industries/i1.jpg",
    secondaryImage: "/img/industries/i3.jpg",
    serviceCardImage: "/img/services/serv4.jpg",
    icon: "/img/icons/microscope.svg",
    accentColor: "#5693A9",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering sophisticated automation solutions tailored to the unique demands of the Pharma & Life Sciences industries. Our comprehensive approach optimizes workflows across all stages, including research, development, production, and distribution. By leveraging state-of-the-art technology and deep industry knowledge, we ensure seamless integration and compliance with stringent regulatory requirements. Our solutions are designed to enhance precision, maximize efficiency, and uphold the highest standards of quality control throughout the process. Ultimately, our goal is to empower Pharma & Life Sciences organizations to achieve operational excellence, accelerate product development timelines, and foster continuous innovation and growth in a competitive market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in pharmaceutical equipment, processes, and compliance systems, we provide reliable engineering services to our customers. We are proficient in industry standards such as 21 CFR Part 11, GAMP guidelines, ISA-S88, and ISA-S95. Additionally, we excel in the certification and validation processes essential for the life sciences industry. Our comprehensive background includes:",
    expertiseItems: [
      { title: "Filling Machines", icon: "/img/icons/devices.svg" },
      { title: "Blister Packaging Machines", icon: "/img/icons/setting2.svg" },
      { title: "Autoclaves", icon: "/img/icons/brush.svg" },
      { title: "High-Performance Liquid Chromatography (HPLC) Systems", icon: "/img/icons/drop.svg" },
      { title: "Cell Culture Incubators", icon: "/img/icons/layer.svg" },
      { title: "Automated Liquid Handlers", icon: "/img/icons/setting3.svg" },
      { title: "Tablet Presses", icon: "/img/icons/extraction.svg" },
      { title: "Freeze Dryers", icon: "/img/icons/bubble.svg" },
    ],
    standardsHeading: "Comprehensive & Adaptable",
    standardsBody:
      "The pharmaceutical industry prioritizes strict adherence to FDA regulations, with a strong focus on the evolving GAMP standards. This demands the implementation of projects with standardized processes that guarantee document traceability and compliance with 21 CFR Part 11 for electronic records and signatures, among other critical requirements. Our extensive experience in this sector stems from successfully completing numerous international projects, utilizing cutting-edge pharmaceutical equipment to deliver high-quality products.",
    closingHeading: "Revolutionizing Pharma Automation : Precision Machines for a New Era",
    closingBody:
      "In the fast-evolving world of pharmaceuticals, precision and efficiency are paramount. Our state-of-the-art pharma automation machines are engineered to meet these demands, offering unmatched accuracy and reliability. From high-speed bottling systems to advanced packaging solutions, our cutting-edge technology ensures optimal performance and compliance with stringent industry standards. Embrace the future of pharmaceutical manufacturing with our innovative automation solutions, designed to streamline your processes and elevate your production capabilities. Experience the perfect blend of technology and efficiency—where your success is our mission.",
    standardsBadges: ["21 CFR Part 11", "GAMP 5", "ISA-S88", "ISA-S95", "FDA Compliance"],
    relatedProjectSlugs: ["ain-dubai-automation", "salalah-airport-freshwater-pumping"],
    visualTheme: "cleanroom-sterile",
  },
  {
    slug: "food-beverages",
    legacyPath: "/foods",
    title: "Food & Beverages",
    shortTitle: "Food & Beverages",
    metaTitle: "Laistung Solutions | Expert in Food and Beverage Industry",
    metaDescription:
      "Discover how Laistung Solutions empowers the food & beverage industry with innovative strategies and methods. Transform your business with our expert services.",
    summary:
      "We have boasts extensive expertise and knowledge in the realm of Automation and Engineering Design.",
    heroImage: "/img/industries/juice-factory.jpg",
    secondaryImage: "/img/industries/i5.jpg",
    serviceCardImage: "/img/services/serv7.jpg",
    icon: "/img/icons/food.svg",
    accentColor: "#7E57C2",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering advanced automation solutions tailored to the unique needs of the Food & Beverage industry. Our comprehensive approach optimizes workflows across all stages, including sourcing, production, packaging, and distribution. By leveraging cutting-edge technology and deep industry expertise, we ensure seamless integration and compliance with stringent regulatory requirements. Our solutions are designed to enhance precision, maximize efficiency, and maintain the highest standards of quality control throughout the process. Ultimately, our goal is to empower Food & Beverage organizations to achieve operational excellence, streamline production timelines, and foster continuous innovation and growth in a competitive market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in food and beverage equipment, processes, and compliance systems, we provide reliable engineering services to our customers. We are proficient in industry standards such as HACCP, FDA regulations, and ISO certifications. Additionally, we excel in the certification and validation processes essential for the food and beverage industry. Our comprehensive background includes:",
    expertiseItems: [
      { title: "Packaging Machineries", icon: "/img/icons/box.svg" },
      { title: "Fillers", icon: "/img/icons/jar.svg" },
      { title: "Pasteurization Systems", icon: "/img/icons/drop.svg" },
      { title: "Labellers", icon: "/img/icons/tag.svg" },
      { title: "Palletizer Machines", icon: "/img/icons/box2.svg" },
      { title: "Bottle Sterilization Systems", icon: "/img/icons/wave.svg" },
      { title: "Conveyor Systems", icon: "/img/icons/arrows.svg" },
      { title: "Bottling Lines", icon: "/img/icons/line.svg" },
    ],
    standardsHeading: "Integrated & Versatile",
    standardsBody:
      "The food and beverage industry emphasizes strict compliance with FDA regulations and evolving industry standards. This requires implementing projects with standardized processes that ensure document traceability, adherence to safety protocols, and compliance with regulations such as FSMA and HACCP. Our extensive experience in this sector is built on the successful execution of numerous international projects, leveraging advanced food processing equipment to deliver top-quality products.",
    closingHeading:
      "Elevate Your Production : Advanced Automation Solutions for the Food & Beverage Industry",
    closingBody:
      "Transform your food and beverage manufacturing with our next-generation automation solutions. Designed to enhance efficiency and maintain the highest quality standards, our innovative machines streamline production processes from bottling and packaging to quality control. With a focus on precision, speed, and reliability, our automation technology ensures consistent product excellence and compliance with regulatory requirements. Discover how our cutting-edge systems can optimize your operations, reduce costs, and keep you ahead in a competitive market. Embrace the future of food and beverage manufacturing with automation solutions that set new standards for excellence.",
    standardsBadges: ["HACCP", "FDA", "FSMA", "ISO", "PackML"],
    relatedProjectSlugs: ["salalah-airport-freshwater-pumping"],
    visualTheme: "hygienic-processing",
  },
  {
    slug: "oil-gas",
    legacyPath: "/oil",
    title: "Oil & Gas",
    shortTitle: "Oil & Gas",
    metaTitle: "Innovative Automation Solutions for Oil and Gas Industry",
    metaDescription:
      "We provide innovative automation services to enhance the oil & gas industry, which includes exploration, production, refining, and distribution processes.",
    summary:
      "Our company excels with deep expertise in Onshore and Offshore Oil and Gas platforms, making it an industry leader.",
    heroImage: "/img/industries/i7.jpg",
    secondaryImage: "/img/industries/i9.jpg",
    serviceCardImage: "/img/services/serv2.jpg",
    icon: "/img/icons/oil.svg",
    accentColor: "#9D318E",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering advanced automation solutions tailored to the unique needs of the Oil & Gas industry. Our comprehensive approach optimizes workflows across all stages, including exploration, extraction, refining, and distribution. By leveraging cutting-edge technology and deep industry expertise, we ensure seamless integration and compliance with stringent regulatory requirements. Our solutions are designed to enhance precision, maximize efficiency, and maintain the highest standards of safety and quality control throughout the process. Ultimately, our goal is to empower Oil & Gas organizations to achieve operational excellence, streamline production timelines, and foster continuous innovation and growth in a competitive market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in oil and gas equipment, processes, and compliance systems, we provide reliable engineering services to our customers. We are proficient in industry standards such as API, ISO, and OSHA regulations. Additionally, we excel in the certification and validation processes essential for the oil and gas industry. Our comprehensive background includes: Certainly! Here are eight common types of machinery or processes used in oil and gas automation:",
    expertiseItems: [
      { title: "Pump Systems", icon: "/img/icons/setting3.svg" },
      { title: "Compressor Stations", icon: "/img/icons/pump.svg" },
      { title: "Pipeline Monitoring Systems", icon: "/img/icons/fuel.svg" },
      { title: "Separator Units", icon: "/img/icons/timer.svg" },
      { title: "Gas Turbines", icon: "/img/icons/setting2.svg" },
      { title: "Drilling Rigs", icon: "/img/icons/wave.svg" },
      { title: "Flare Systems", icon: "/img/icons/safety.svg" },
      { title: "Control Valves", icon: "/img/icons/machine.svg" },
    ],
    standardsHeading: "Robust & Adaptive",
    standardsBody:
      "The oil and gas industry demands rigorous adherence to safety and environmental regulations, including evolving API and ISO standards. This necessitates the implementation of projects with standardized processes to ensure document traceability and compliance with critical safety and operational protocols. Our extensive experience in this sector is derived from successfully executing numerous international projects, utilizing advanced technology and equipment to deliver high-quality outputs efficiently and safely.",
    closingHeading:
      "Powering Progress : Cutting-Edge Automation for the Oil & Gas Industry",
    closingBody:
      "Unlock the full potential of your operations with our advanced automation solutions tailored for the oil and gas industry. Our state-of-the-art machinery and systems are designed to enhance efficiency, safety, and reliability across the entire supply chain—from exploration and drilling to refining and distribution. With real-time monitoring, predictive maintenance, and streamlined workflows, our automation technology helps you achieve operational excellence and reduce downtime. Embrace innovation and drive your business forward with solutions that meet the rigorous demands of the oil and gas sector. Experience unparalleled performance and precision with automation engineered for the future.",
    standardsBadges: ["API", "ISO", "OSHA", "SIL 2 / SIL 3", "ASME"],
    relatedProjectSlugs: ["muscat-airport-fuel-system", "salalah-airport-fuel-system"],
    visualTheme: "refinery-process",
  },
  {
    slug: "automotive",
    legacyPath: "/automotive",
    title: "Automotive",
    shortTitle: "Automotive",
    metaTitle: "Automotive Automation Technologies | Laistung Solutions",
    metaDescription:
      "We provide innovative automotive automation services, including automatic driving systems, robotics and artificial intelligence, and automatic manufacturing.",
    summary:
      "Our extensive expertise across automotive systems highlights our robust capabilities and leadership in the automotive industry.",
    heroImage: "/img/industries/i10.jpg",
    secondaryImage: "/img/industries/i12.jpg",
    serviceCardImage: "/img/services/serv6.jpg",
    icon: "/img/icons/car.svg",
    accentColor: "#6606CB",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering advanced automation solutions tailored to the unique needs of the Automotive industry. Our comprehensive approach optimizes workflows across all stages, including design, manufacturing, assembly, and distribution. By leveraging cutting-edge technology and deep industry expertise, we ensure seamless integration and compliance with stringent regulatory requirements. Our solutions are designed to enhance precision, maximize efficiency, and maintain the highest standards of quality control throughout the process. Ultimately, our goal is to empower Automotive organizations to achieve operational excellence, accelerate production timelines, and foster continuous innovation and growth in a competitive market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in automotive equipment, processes, and compliance systems, we provide reliable engineering services to our customers. We are proficient in industry standards such as ISO/TS 16949, IATF 16949, and automotive-specific safety regulations. Additionally, we excel in the certification and validation processes essential for the automotive industry. Our comprehensive background includes:",
    expertiseItems: [
      { title: "Robotic Assembly Systems", icon: "/img/icons/box2.svg" },
      { title: "Automated Paint Booths", icon: "/img/icons/machine.svg" },
      { title: "Stamping Presses", icon: "/img/icons/extraction.svg" },
      { title: "Injection Molding Machines", icon: "/img/icons/building.svg" },
      { title: "Conveyor Systems", icon: "/img/icons/arrows.svg" },
      { title: "Welding Stations", icon: "/img/icons/airflow.svg" },
      { title: "Engine Testing Equipment", icon: "/img/icons/truck1.svg" },
      { title: "Quality Inspection Systems", icon: "/img/icons/gauge.svg" },
    ],
    standardsHeading: "Dynamic & Precision-Driven",
    standardsBody:
      "The automotive industry requires strict compliance with evolving standards such as ISO/TS 16949 and IATF 16949. This necessitates implementing projects with standardized processes that ensure document traceability, quality control, and adherence to safety regulations. Our extensive experience in this sector is built on the successful completion of numerous international projects, leveraging advanced automotive technologies and equipment to deliver high-quality, reliable products.",
    closingHeading:
      "Accelerate Innovation : Precision Automation for the Automotive Industry",
    closingBody:
      "Revolutionize your automotive manufacturing with our cutting-edge automation solutions, engineered to drive efficiency, precision, and quality at every stage of production. Our advanced systems are designed to meet the dynamic needs of the automotive industry, from assembly line automation and robotics to quality control and testing. By integrating our technology, you can streamline operations, reduce production costs, and ensure consistent product excellence. Stay ahead in a competitive market with automation solutions that deliver speed, accuracy, and reliability. Experience the future of automotive manufacturing with technology that accelerates your success.",
    standardsBadges: ["ISO/TS 16949", "IATF 16949", "Safety Compliance"],
    relatedProjectSlugs: ["ain-dubai-automation"],
    visualTheme: "assembly-robotics",
  },
  {
    slug: "robotics",
    legacyPath: "/robotics",
    title: "Robotics",
    shortTitle: "Robotics",
    metaTitle: "Laistung Solutions | Expert Robotics Automation Services",
    metaDescription:
      "We specialize in providing expert robotics automation services at laistung solutions, which enhance performance, reduce cost and increase overall productivity.",
    summary:
      "We offers turnkey robot-based automation systems across a diverse range of industries and applications.",
    heroImage: "/img/industries/yaskawa-motoman-line.jpg",
    secondaryImage: "/img/industries/yaskawa-motoman-cell.jpg",
    serviceCardImage: "/img/industries/yaskawa-motoman-cell.jpg",
    icon: "/img/icons/setting.svg",
    accentColor: "#6606CB",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering sophisticated automation solutions tailored to the unique demands of the Robotics Automation industry. Our comprehensive approach optimizes workflows across all stages, including design, development, deployment, and maintenance. By leveraging cutting-edge technology and deep industry expertise, we ensure seamless integration and adherence to stringent regulatory and safety requirements. Our solutions are designed to enhance precision, maximize efficiency, and maintain the highest standards of performance and reliability throughout the process. Ultimately, our goal is to empower Robotics Automation organizations to achieve operational excellence, accelerate innovation timelines, and foster continuous growth in a competitive market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in robotics equipment, processes, and compliance systems, we provide reliable engineering services to our customers. We are proficient in industry standards such as ISO 10218, ANSI/RIA R15.06, and IEC 61508. Additionally, we excel in the certification and validation processes essential for the robotics automation industry. Our comprehensive background includes:",
    expertiseItems: [
      { title: "Industrial Robots", icon: "/img/icons/setting3.svg" },
      { title: "Robot Controllers", icon: "/img/icons/slicon1.svg" },
      { title: "Automated Guided Vehicles (AGVs)", icon: "/img/icons/truck1.svg" },
      { title: "Robotic Arms", icon: "/img/icons/slicon2.svg" },
      { title: "Vision Systems", icon: "/img/icons/setting2.svg" },
      { title: "End Effectors", icon: "/img/icons/wave.svg" },
      { title: "Collaborative Robots (Cobots)", icon: "/img/icons/slicon3.svg" },
      { title: "Robotic Pick-and-Place Systems", icon: "/img/icons/machine.svg" },
    ],
    standardsHeading: "Innovative & Scalable",
    standardsBody:
      "The robotics automation industry demands strict adherence to evolving standards and regulations, ensuring the highest levels of safety, precision, and efficiency. This requires implementing projects with standardized processes that guarantee document traceability and compliance with industry-specific protocols. Our extensive experience in this sector is built on the successful execution of numerous international projects, leveraging cutting-edge robotic technologies and automation equipment to deliver high-quality, reliable solutions.",
    closingHeading:
      "Redefine Possibilities: Cutting-Edge Robotics for Tomorrow's Challenges",
    closingBody:
      "Step into the future with our groundbreaking robotics solutions, designed to transform industries and redefine possibilities. Our advanced robotics technology integrates seamlessly into various applications, from manufacturing and logistics to healthcare and beyond. With precision engineering, adaptive AI, and intuitive control systems, our robots enhance productivity, safety, and efficiency across diverse sectors. Whether you're looking to automate complex tasks or improve operational flexibility, our robotics solutions are crafted to meet the demands of modern innovation. Discover how our cutting-edge technology can elevate your operations and drive success in an increasingly automated world.",
    standardsBadges: ["ISO 10218", "ANSI/RIA R15.06", "IEC 61508"],
    relatedProjectSlugs: ["ain-dubai-automation"],
    visualTheme: "robotic-cells",
  },
  {
    slug: "material-handling",
    legacyPath: "/material-handling",
    title: "Material Handling",
    shortTitle: "Material Handling",
    metaTitle: "Advanced Material Handling Services | Laistung Solutions",
    metaDescription:
      "With our expertise in material handling services, we provide advanced warehouse and logistics automation services in warehouse and factories to simplify process.",
    summary:
      "Our profound knowledge of warehousing and material handling underscores our expertise in optimizing logistics and operational efficiency.",
    heroImage: "/img/industries/i14.jpg",
    secondaryImage: "/img/industries/i15.jpg",
    serviceCardImage: "/img/services/serv1.jpg",
    icon: "/img/icons/truck.svg",
    accentColor: "#5693A9",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering advanced automation solutions tailored to the unique needs of the Material Handling Automation industry. Our comprehensive approach optimizes workflows across all stages, including design, integration, operation, and maintenance. By leveraging state-of-the-art technology and deep industry expertise, we ensure seamless integration and adherence to rigorous safety and regulatory standards. Our solutions are crafted to enhance precision, maximize efficiency, and uphold the highest standards of reliability throughout the process. Ultimately, our goal is to empower Material Handling Automation organizations to achieve operational excellence, streamline processes, and drive continuous innovation in a competitive market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in material handling equipment, processes, and compliance systems, we provide dependable engineering services to our customers. We are proficient in industry standards such as ISO 9001, ANSI/ASME B30, and OSHA regulations. Additionally, we excel in the certification and validation processes essential for the material handling automation industry. Our comprehensive background includes:",
    expertiseItems: [
      { title: "Automated Storage & Retrieval Systems (ASRS)", icon: "/img/icons/setting3.svg" },
      { title: "Conveyor Systems", icon: "/img/icons/arrows.svg" },
      { title: "Robotic Picking Systems", icon: "/img/icons/truck1.svg" },
      { title: "Forklift Automation", icon: "/img/icons/box.svg" },
      { title: "Automated Guided Vehicles (AGV)", icon: "/img/icons/car1.svg" },
      { title: "Palletizers", icon: "/img/icons/wave.svg" },
      { title: "Sortation Systems", icon: "/img/icons/doc.svg" },
      { title: "Stacker Cranes", icon: "/img/icons/layer.svg" },
    ],
    standardsHeading: "Efficient & Customizable",
    standardsBody:
      "The material handling automation industry necessitates strict compliance with evolving safety and operational standards. This requires implementing projects with standardized processes that ensure document traceability, system reliability, and adherence to industry-specific regulations. Our extensive experience in this sector is built on the successful execution of numerous international projects, utilizing advanced automation technologies and equipment to deliver high-quality, efficient material handling solutions.",
    closingHeading:
      "Streamline Success: Innovative Automation Solutions for Material Handling",
    closingBody:
      "Revolutionize your material handling operations with our cutting-edge automation technology, designed to optimize efficiency, accuracy, and safety. Our advanced systems seamlessly integrate with your existing processes to automate the movement, sorting, and storage of goods, reducing manual labor and minimizing errors. From conveyor systems and robotic pickers to automated storage and retrieval solutions, our automation enhances productivity and scalability across various industries. Embrace the future of material handling with solutions that drive operational excellence, cut costs, and improve throughput. Experience a new level of efficiency and precision in your material handling processes with our innovative automation solutions.",
    standardsBadges: ["ISO 9001", "ANSI/ASME B30", "OSHA"],
    relatedProjectSlugs: ["muscat-airport-fuel-system"],
    visualTheme: "logistics-flow",
  },
  {
    slug: "power-energy",
    legacyPath: "/power-energy",
    title: "Power & Energy",
    shortTitle: "Power & Energy",
    metaTitle: "Engineering Services for Power Generation & Distribution",
    metaDescription:
      "Discover Laistung Solutions for innovative power generation & distribution that enhances efficiency, reliability, and sustainability in energy management.",
    summary:
      "Our excellence in engineering services for Power Generation, Transmission, and Distribution across diverse voltage levels is exemplary and recognized.",
    heroImage: "/img/industries/i17.jpg",
    secondaryImage: "/img/industries/i25.jpg",
    serviceCardImage: "/img/services/serv5.jpg",
    icon: "/img/icons/power.svg",
    accentColor: "#9D318E",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering cutting-edge automation solutions tailored to the unique needs of the Power & Energy industry. Our comprehensive approach optimizes workflows across all stages, including generation, transmission, distribution, and consumption. By leveraging advanced technology and deep industry expertise, we ensure seamless integration and compliance with stringent regulatory and safety standards. Our solutions are designed to enhance precision, maximize efficiency, and maintain the highest standards of reliability and performance throughout the process. Ultimately, our goal is to empower Power & Energy organizations to achieve operational excellence, streamline energy management, and drive continuous innovation in a dynamic market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in power and energy equipment, processes, and compliance systems, we provide reliable engineering services to our customers. We are proficient in industry standards such as IEC 61850, NERC CIP, and ISO 50001. Additionally, we excel in the certification and validation processes essential for the power and energy automation industry. Our comprehensive background includes:",
    expertiseItems: [
      { title: "Turbine Generators", icon: "/img/icons/setting3.svg" },
      { title: "Substation Automation Systems", icon: "/img/icons/installation.svg" },
      { title: "Transformers", icon: "/img/icons/setting2.svg" },
      {
        title: "SCADA Systems (Supervisory Control and Data Acquisition)",
        icon: "/img/icons/box.svg",
      },
      { title: "Energy Management Systems (EMS)", icon: "/img/icons/machine.svg" },
      { title: "Circuit Breakers", icon: "/img/icons/wave.svg" },
      { title: "Battery Energy Storage Systems (BESS)", icon: "/img/icons/doc.svg" },
      { title: "Power Distribution Units", icon: "/img/icons/process.svg" },
    ],
    standardsHeading: "Reliable & Sustainable",
    standardsBody:
      "The power and energy automation industry demands stringent compliance with evolving standards and regulatory requirements. This necessitates the implementation of projects with standardized processes that ensure document traceability, system efficiency, and adherence to safety protocols. Our extensive experience in this sector is derived from the successful execution of numerous international projects, leveraging advanced automation technologies and equipment to deliver high-quality, sustainable energy solutions.",
    closingHeading:
      "Energize Efficiency: Advanced Automation Solutions for the Power and Energy Sector",
    closingBody:
      "Transform the power and energy landscape with our cutting-edge automation solutions designed for unparalleled efficiency and reliability. Our state-of-the-art technology enhances every facet of energy production and distribution, from power generation and grid management to renewable energy integration and facility maintenance. With sophisticated control systems, real-time data analytics, and predictive capabilities, our automation solutions ensure optimal performance, minimize downtime, and boost safety. Embrace the future of energy with innovations that drive operational excellence, sustainability, and resilience in a rapidly evolving industry. Empower your operations and maximize impact with automation engineered for the power and energy sector.",
    standardsBadges: ["IEC 61850", "NERC CIP", "ISO 50001"],
    relatedProjectSlugs: ["muscat-airport-ground-lighting"],
    visualTheme: "grid-telemetry",
  },
  {
    slug: "metals-mining",
    legacyPath: "/metals-mining",
    title: "Metals & Mining",
    shortTitle: "Metals & Mining",
    metaTitle: "Automation Solutions for Metal and Mining Industry",
    metaDescription:
      "Our company offers advance automation services for metal and mining industry by ensuring safety, efficiency, and autonomous materials for seamless operation.",
    summary:
      "We specialize in the extraction, processing, and distribution of a wide range of metals and minerals.",
    heroImage: "/img/industries/i18.jpg",
    secondaryImage: "/img/industries/i26.jpg",
    serviceCardImage: "/img/services/serv8.jpg",
    icon: "/img/icons/extract.svg",
    accentColor: "#4F6B78",
    hereWeDoHeading: "Here’s What We Do",
    hereWeDoBody:
      "At LAISTUNG, we specialize in delivering advanced automation solutions tailored to the unique needs of the Metals & Mining industry. Our comprehensive approach optimizes workflows across all stages, including exploration, extraction, processing, and distribution. By leveraging cutting-edge technology and deep industry expertise, we ensure seamless integration and adherence to rigorous safety and regulatory standards. Our solutions are designed to enhance precision, maximize efficiency, and maintain the highest standards of reliability and performance throughout the process. Ultimately, our goal is to empower Metals & Mining organizations to achieve operational excellence, streamline production, and foster continuous innovation in a challenging and dynamic market landscape.",
    expertiseHeading: "Product Expertise",
    expertiseIntro:
      "With extensive experience in metals and mining equipment, processes, and compliance systems, we provide dependable engineering services to our customers. We are proficient in industry standards such as ISO 9001, ASTM standards, and OSHA regulations. Additionally, we excel in the certification and validation processes essential for the metals and mining automation industry. Our comprehensive background includes:",
    expertiseItems: [
      { title: "Continuous Miners", icon: "/img/icons/setting3.svg" },
      { title: "Bucket Wheel Excavators", icon: "/img/icons/installation.svg" },
      { title: "Conveyor Belts", icon: "/img/icons/arrows.svg" },
      { title: "Drill Rigs", icon: "/img/icons/setting2.svg" },
      { title: "Autogenous Mills", icon: "/img/icons/machine.svg" },
      { title: "Flotation Cells", icon: "/img/icons/wave.svg" },
      { title: "Crushing and Grinding Equipment", icon: "/img/icons/doc.svg" },
      { title: "Stackers and Reclaimers", icon: "/img/icons/layer.svg" },
    ],
    standardsHeading: "Resilient & Efficient",
    standardsBody:
      "The metals and mining automation industry requires strict adherence to evolving safety and environmental standards. This necessitates implementing projects with standardized processes that ensure document traceability, operational efficiency, and compliance with industry regulations. Our extensive experience in this sector is built on the successful execution of numerous international projects, utilizing advanced automation technologies and equipment to deliver high-quality, reliable solutions in metals and mining operations.",
    closingHeading:
      "Forge Ahead: Advanced Automation for the Metals and Mining Industry",
    closingBody:
      "Revolutionize your operations with our state-of-the-art automation solutions tailored for the metals and mining industry. Our cutting-edge technology is designed to enhance efficiency, safety, and precision across all stages of production, from ore extraction and processing to refining and distribution. With real-time monitoring, automated handling systems, and predictive maintenance, our solutions help you optimize performance, reduce downtime, and maximize productivity. Embrace the future of mining and metallurgy with automation that delivers unmatched reliability and operational excellence. Empower your industry with innovations that set new standards and drive sustainable progress.",
    standardsBadges: ["ISO 9001", "ASTM", "OSHA"],
    relatedProjectSlugs: ["salalah-airport-fuel-system"],
    visualTheme: "heavy-extraction",
  },
];

export const HOMEPAGE_INDUSTRIES = INDUSTRIES.slice(0, 7);
