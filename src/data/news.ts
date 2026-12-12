export interface NewsArticle {
  slug: string;
  legacyPath: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: "Landmark Automation" | "Airport Fuel Systems" | "Airfield Infrastructure" | "Water & Utilities";
  publishedDate: string;
  listingDate: string;
  location: string;
  image: string;
  galleryImages: string[];
  summary: string;
  fullBody: string;
  relatedProjectSlug: string;
  featured?: boolean;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "ain-dubai-project",
    legacyPath: "/ain-dubai",
    title: "Our Team Tackles Ain - Dubai Project",
    metaTitle: "Experience Ain Dubai Project: Stunning Views Await You",
    metaDescription:
      "Discover the breathtaking views of Ain Dubai Project. Experience the stunning sight that await you in this iconic landmark of wealth and innovation.",
    category: "Landmark Automation",
    publishedDate: "14 Feb 2024",
    listingDate: "13 SEP 2024",
    location: "Dubai, UAE",
    image: "/img/images/aindubai.jpg",
    galleryImages: [
      "/img/images/aindubai.jpg",
      "/img/gallery/ain-dubai-site-dubai1.jpg",
      "/img/gallery/ain-dubai-site-dubai2.jpg",
      "/img/gallery/ain-dubai-site-dubai3.jpg",
      "/img/gallery/ain-dubai-site-dubai4.jpg",
    ],
    summary:
      "Our Team is currently immersed in the prestigious Ain Dubai Project, under the expert management of our UAE team, operating with Allen Bradley PLC and Wonderware SCADA.",
    fullBody:
      "Our Team is currently immersed in the prestigious Ain Dubai Project, under the expert management of our UAE team. This ambitious project, featuring the world's largest Ferris wheel, operates using state-of-the-art technology, including an Allen Bradley PLC and a Wonderware SCADA system. The Ain Dubai project stands as a crowning achievement in our careers, embodying our steadfast commitment to excellence and innovation. Ain Dubai is more than just a landmark; it is a testament to Laistung's legacy and dedication to pushing the boundaries of industrial automation. This iconic Ferris wheel, poised to become a major attraction in Dubai, showcases our ability to deliver cutting-edge solutions for complex engineering challenges. Our team's involvement underscores our expertise and solidifies our position as leaders in the industry. Our work on the Ain Dubai Project highlights our capacity to handle large-scale, high-profile projects. It reflects our unwavering focus on quality, safety, and precision. The successful implementation of advanced automation technologies in this project not only enhances the operational efficiency of Ain Dubai but also sets a new standard for future developments in the field. As we continue to push the envelope in industrial automation, projects like Ain Dubai reaffirm our commitment to innovation and excellence, further establishing Laistung Solutions as a trusted name in the industry.",
    relatedProjectSlug: "ain-dubai-automation",
    featured: true,
  },
  {
    slug: "muscat-airport-fuel-system",
    legacyPath: "/muscat",
    title:
      "Our Team Elevates Muscat International Airport's Flight Fuel System with Cutting-Edge Siemens Technology",
    metaTitle: "Transformed Muscat Airport Fuel System: Siemens Technology",
    metaDescription:
      "Discover how Siemens Technology transformed the Muscat Airport Fuel System, enhancing efficiency and reliability. Learn more about this innovative upgrade.",
    category: "Airport Fuel Systems",
    publishedDate: "14 Feb 2024",
    listingDate: "13 SEP 2024",
    location: "Muscat, Oman",
    image: "/img/images/muscat.jpg",
    galleryImages: [
      "/img/images/muscat.jpg",
      "/img/gallery/fuel-farm-muscat1.jpg",
      "/img/gallery/fuel-farm-muscat2.jpg",
      "/img/gallery/gal3.jpg",
      "/img/gallery/gal8.jpg",
    ],
    summary:
      "Substantial upgrade to Muscat International Airport's fuel farm and hydrant system leveraging Siemens PLC, SCADA, advanced sensors, network overhaul, and cybersecurity.",
    fullBody:
      "In a groundbreaking endeavor, Our Team is at the forefront of a substantial upgrade to Muscat International Airport's fuel farm and hydrant system. Leveraging state-of-the-art Siemens PLC (Programmable Logic Controller) and SCADA (Supervisory Control and Data Acquisition) systems, this initiative is poised to revolutionize efficiency and safety standards. At the heart of this transformation lies the meticulous installation of advanced sensors, facilitating enhanced monitoring and control capabilities. Moreover, the project encompasses a comprehensive overhaul of the airport's networks, ensuring seamless integration and heightened operational resilience. Bolstering cybersecurity measures further fortifies the system against potential threats, guaranteeing the integrity of critical operations. By harnessing the power of innovative technology, Laistung is set to empower Muscat International Airport with unparalleled precision and responsiveness in fuel management. Real-time monitoring capabilities afford operators unprecedented insights into the fueling process, optimizing resource allocation and minimizing downtime. This ambitious undertaking not only signifies a significant milestone in Muscat International Airport's evolution but also underscores Laistung's commitment to delivering cutting-edge solutions tailored to meet the evolving needs of the aviation industry.",
    relatedProjectSlug: "muscat-airport-fuel-system",
  },
  {
    slug: "muscat-airport-ground-lighting",
    legacyPath: "/muscat2",
    title:
      "Our Team Spearheads Major Upgrade of Muscat International Airport Ground Lighting",
    metaTitle: "Advanced Ground Lighting Solution in Muscat Airport",
    metaDescription:
      "Discover the superior Advanced Ground Lighting Solution in Muscat Airport, enhancing safety and efficiency for travelers and airlines. Click to know more!",
    category: "Airfield Infrastructure",
    publishedDate: "14 Feb 2024",
    listingDate: "13 SEP 2024",
    location: "Muscat, Oman",
    image: "/img/images/muscat2.jpg",
    galleryImages: ["/img/images/muscat2.jpg", "/img/gallery/gal2.jpg", "/img/gallery/gal4.jpg"],
    summary:
      "Substantial technological upgrade for Muscat International Airport's ground lighting infrastructure involving 44 Siemens PLCs and a Redundant SCADA system.",
    fullBody:
      "In a significant stride towards enhancing operational efficiency and ensuring passenger safety, Our Team is currently at the forefront of the ground lighting project at Muscat International Airport. This ambitious endeavor involves the installation of advanced Programmable Logic Controllers (PLC) and Supervisory Control and Data Acquisition (SCADA) systems, signaling a substantial technological upgrade for the airport's infrastructure which involves 44 Siemens PLCs and Redundant SCADA system. As the project progresses, Laistung's dedicated team of experts is meticulously overseeing every phase of the installation process. Their focus extends beyond mere implementation to ensure seamless integration with existing airport systems. The commissioning phase, currently underway, is characterized by rigorous testing and calibration to guarantee optimal performance and functionality. The implications of this project are far-reaching, promising enhanced operational capabilities and heightened safety standards for Muscat International Airport. By leveraging cutting-edge technologies and adhering to stringent quality standards, Laistung reaffirms its position as a leader in aviation infrastructure development. As stakeholders eagerly anticipate the completion of this groundbreaking initiative, all eyes are on Muscat International Airport, poised to emerge as a beacon of innovation and excellence in the realm of airport ground lighting systems. Stay tuned for further updates as the Laistung Team continues to drive progress on this transformative project.",
    relatedProjectSlug: "muscat-airport-ground-lighting",
  },
  {
    slug: "salalah-airport-fuel-system",
    legacyPath: "/salalah",
    title:
      "Our Team Embarks on Comprehensive Fuel System Installation and Commissioning at Salalah Airport",
    metaTitle: "Fuel System Installation & Commissioning at Salalah Airport",
    metaDescription:
      "Know about advanced Fuel System Installation & Commissioning at Salalah Airport. Trust Laistung Solutions for efficient, reliable, and compliant services.",
    category: "Airport Fuel Systems",
    publishedDate: "14 Feb 2024",
    listingDate: "13 SEP 2024",
    location: "Salalah, Oman",
    image: "/img/images/salalah.jpg",
    galleryImages: [
      "/img/images/salalah.jpg",
      "/img/gallery/gal1.jpg",
      "/img/gallery/gal6.jpg",
      "/img/gallery/gal9.jpg",
    ],
    summary:
      "Installation and commissioning of the fuel farm and fuel hydrant system at Salalah Airport, centered on meticulous testing of newly implemented SCADA and PLC programs.",
    fullBody:
      "In an exciting development poised to elevate operational standards, Our Team has initiated the installation and commissioning of the fuel farm and fuel hydrant system at Salalah Airport. This expansive project represents a significant endeavor aimed at modernizing infrastructure and optimizing fueling operations within the airport's premises. At the heart of this initiative lies the meticulous testing of newly implemented SCADA (Supervisory Control and Data Acquisition) and PLC (Programmable Logic Controller) programs. These cutting-edge technologies undergo rigorous evaluation to ensure adherence to stringent performance and safety standards. By prioritizing precision and reliability, the Laistung Team endeavors to enhance the efficiency and resilience of the airport's fueling processes. With a steadfast commitment to excellence, Our Team strives to set new benchmarks in aviation infrastructure development. As the project unfolds, stakeholders anticipate a transformative impact on Salalah Airport's operational landscape, with improved efficiency and reliability driving enhanced service delivery. This endeavor not only reinforces Laistung's reputation for innovation and expertise but also positions Salalah Airport as a frontrunner in aviation excellence on the global stage.",
    relatedProjectSlug: "salalah-airport-fuel-system",
  },
  {
    slug: "salalah-airport-freshwater-pumping",
    legacyPath: "/automation-project",
    title:
      "Automation Project Underway to Enhance Operational Efficiency at Salalah Airport",
    metaTitle: "Automation Solution for Freshwater pumping Station",
    metaDescription:
      "Know how Laistung solution provide innovative Automation Solution for Freshwater Pumping Station that enhances efficiency, reduces costs and ensure reliable water.",
    category: "Water & Utilities",
    publishedDate: "14 Feb 2024",
    listingDate: "13 SEP 2024",
    location: "Salalah, Oman",
    image: "/img/images/salalah2.jpg",
    galleryImages: [
      "/img/images/salalah2.jpg",
      "/img/gallery/gal5.jpg",
      "/img/gallery/gal7.jpg",
      "/img/gallery/gal10.jpg",
    ],
    summary:
      "This project marks a significant milestone as we embark on automating the freshwater pumping station at Salalah Airport with WinCC SCADA and Siemens S7-400 PLC.",
    fullBody:
      "This project marks a significant milestone as we embark on automating the freshwater pumping station at Salalah Airport. By integrating the cutting-edge WinCC SCADA system and the robust Siemens S7400 PLC, we aim to elevate operational efficiency and reliability to new heights. The WinCC SCADA system will provide real-time monitoring and control capabilities, ensuring seamless oversight of the pumping station's critical functions. This advanced technology enables our team to respond promptly to operational changes, optimize performance, and minimize downtime. Moreover, the Siemens S7400 PLC brings unparalleled reliability and flexibility to the automation infrastructure. Its high-speed processing and extensive I/O capabilities empower us to manage complex operations with precision, enhancing overall system performance and longevity. Through this initiative, we are committed to delivering a solution that not only meets but exceeds the stringent operational requirements of Salalah Airport. By leveraging state-of-the-art automation technologies, we are confident that this project will set a new benchmark for operational excellence in freshwater management. We look forward to sharing further updates as we progress towards enhancing the reliability and efficiency of the freshwater pumping station at Salalah Airport.",
    relatedProjectSlug: "salalah-airport-freshwater-pumping",
  },
];
