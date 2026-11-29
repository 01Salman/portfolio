// All editable content lives here. Replace every "TODO" placeholder with verified details.
export const site = {
  name: "Salman Rahman Sohoz",
  title: "IT & Network Engineer",
  roles: "IT & Network Engineer | Network & System Administration | IT Infrastructure Specialist",
  tagline: "Building Reliable IT Infrastructure, Connecting Networks, and Enabling Digital Transformation.",
  heroLine: "Connecting Infrastructure. Solving Technical Challenges. Enabling Digital Transformation.",
  intro: "IT professional with experience in enterprise networking, IT infrastructure, system administration, network troubleshooting, and technical support.",
  photo: "/images/Salman_formal_pic.jpeg",
  cv: "/cv/Salman-Rahman-Sohoz-CV.pdf", // add this file to /public/cv
  contact: { email: "shz.salman11@gmail.com", phone: "+88 01758293509", linkedin: "https://www.linkedin.com/in/salman-rahman-0921ba383/", github: "https://github.com/01Salman", location: "Bangladesh" },
};

export const about = {
  summary: [
    "I am Salman Rahman Sohoz, an IT and Network Engineering professional with a Bachelor’s degree in Computer Science & Engineering from Faridpur Engineering College. I am currently pursuing a Master of Science (Professional) in Information Technology at the Institute of Information Technology (IIT), Jahangirnagar University.",
    "I currently work as a Sr. Officer – IT at Sandhani Life Insurance Company Limited, Head Office, supporting corporate IT infrastructure, network and system administration, hardware and software troubleshooting, and end-user services. Previously, I worked for approximately 2.8 years as a Deputy Network Engineer at Broad Band Telecom Services Limited (BBTSL), an Ispahani Enterprise, where I gained hands-on experience in enterprise networking, connectivity management, infrastructure monitoring, and technical support.",
    "My technical strengths include MikroTik and Cisco networking, routing and switching, LAN/WAN, VLANs, VPN technologies, wireless and fiber-optic infrastructure, network security fundamentals, and troubleshooting. I hold CCNA and MikroTik MTCNA, MTCRE, and MTCSE certifications, alongside additional learning in Introduction to ITIL® V4 and Basic System Administration and IT Infrastructure Services.",
    "As part of my academic work, I designed and implemented a Smart Network Monitoring and Automated Alerting System using Zabbix in a Linux environment, integrating dashboard-based monitoring with email and Zabbix alert notifications. I enjoy solving technical challenges, improving infrastructure reliability, exploring emerging technologies, and continuously developing my professional skills."
  ],
  interests: [
    "Enterprise Networking",
    "Network & System Administration",
    "IT Infrastructure Management",
    "Cisco & MikroTik Technologies",
    "Network Security",
    "Infrastructure Monitoring & Automation",
    "Linux & System Administration",
    "IT Service Management",
    "Emerging IT Technologies"
  ],
};

export const education = [
  { school: "Faridpur Engineering College", program: "Bachelor of Science (B.Sc.), Computer Science & Engineering (CSE)", status: "Undergraduate foundation", period: "TODO: years", note: "" },
  { school: "Jahangirnagar University", program: "Master of Science (Professional) in Information Technology (PMIT), Institute of Information Technology (IIT)", status: "Ongoing", period: "TODO: years", note: "" },
];

export const experience = [
  {
    org: "Broad Band Telecom Services Limited (BBTSL)", sub: "An Ispahani Enterprise", role: "Deputy Network Engineer",
    period: "Approximately 2.8 years (previous employment)", place: "Bangladesh", current: false,
    points: ["Enterprise network infrastructure management", "Network monitoring and troubleshooting", "MikroTik router configuration and management", "Cisco switch configuration and management", "VLAN, routing, and switching", "Fiber optic connectivity and uplink management", "Wireless network infrastructure", "Network redundancy and failover implementation", "LAN/WAN connectivity troubleshooting", "Network performance optimization", "Customer and corporate IT support", "Vendor coordination and technical documentation"],
  },
  {
    org: "Sandhani Life Insurance Company Limited", sub: "Information Technology, Head Office", role: "Sr. Officer – IT",
    period: "Current employment", place: "Head Office (HO)", current: true,
    points: ["IT infrastructure and network support", "Network and system administration", "Hardware and software troubleshooting", "Corporate IT support and end-user assistance", "Router, switch, and network device management", "Server and infrastructure support", "IT operations and service management", "Technical vendor coordination", "IT documentation and infrastructure maintenance"],
  },
];

export type Cert = { name: string; group: "Networking" | "Professional Courses"; issuer: string; date: string; id: string; url: string; image: string };
export const certifications: Cert[] = [
  { name: "MikroTik Certified Network Associate (MTCNA)", group: "Networking", issuer: "MikroTik", date: "", id: "", url: "", image: "" },
  { name: "MikroTik Certified Routing Engineer (MTCRE)", group: "Networking", issuer: "MikroTik", date: "", id: "", url: "", image: "" },
  { name: "MikroTik Certified Security Engineer (MTCSE)", group: "Networking", issuer: "MikroTik", date: "", id: "", url: "", image: "" },
  { name: "Cisco Certified Network Associate (CCNA)", group: "Networking", issuer: "Cisco", date: "", id: "", url: "", image: "" },
  { name: "Introduction to ITIL® V4", group: "Professional Courses", issuer: "", date: "", id: "", url: "", image: "" },
  { name: "Basic System Administration and IT Infrastructure Services", group: "Professional Courses", issuer: "", date: "", id: "", url: "", image: "" },
];

export const skills: Record<string, string[]> = {
  Networking: ["MikroTik RouterOS", "Cisco Networking", "Routing & Switching", "VLAN Configuration", "LAN/WAN Infrastructure", "Fiber Optic Networking", "Wireless Networking", "VPN Technologies", "Network Monitoring", "Network Troubleshooting"],
  "System Administration": ["Windows Operating Systems", "Basic Linux Administration", "Server Administration Fundamentals", "Hardware Troubleshooting", "Software Installation & Configuration", "Printer and Peripheral Support", "System Maintenance"],
  "IT Infrastructure": ["Enterprise IT Support", "Infrastructure Management", "IT Asset Management", "Network Security Fundamentals", "Backup and Monitoring", "Vendor Coordination", "IT Documentation"],
  "Monitoring & Tools": ["Zabbix", "VMware", "MikroTik WinBox", "Cisco CLI", "Microsoft Office"],
};

export type Project = { slug: string; title: string; category: "Monitoring" | "Infrastructure" | "Troubleshooting"; context: string; summary: string; features: string[]; stack: string[]; outcome: string; images: string[] };
export const projects: Project[] = [
  { slug: "zabbix-monitoring", title: "Smart Network Monitoring and Automated Alerting System Using Zabbix in a Linux Environment", category: "Monitoring", context: "PMIT Project, Jahangirnagar University",
    summary: "Designed and implemented a centralized network monitoring and automated alerting system using Zabbix in a Linux environment.",
    features: ["Centralized monitoring dashboard", "Host and network device monitoring", "Real-time infrastructure monitoring", "Automated problem detection", "Email notifications", "Zabbix alert and notification integration"],
    stack: ["Zabbix", "Ubuntu Linux", "VMware", "Database Management", "Zabbix Agent", "Email Alerting", "Zabbix Notification System"],
    outcome: "TODO: add verified outcome", images: [] },
  { slug: "enterprise-redundancy", title: "Enterprise Network Infrastructure & Redundancy Implementation", category: "Infrastructure", context: "Professional experience",
    summary: "Practical experience in enterprise network infrastructure, fiber connectivity, redundant uplinks, LAN infrastructure, network devices, and connectivity troubleshooting.",
    features: ["Fiber connectivity", "Redundant uplinks", "LAN infrastructure"], stack: ["MikroTik", "Cisco", "Fiber optic"], outcome: "TODO: add verified outcome", images: [] },
  { slug: "troubleshooting-optimization", title: "Network Troubleshooting & Infrastructure Optimization", category: "Troubleshooting", context: "Professional experience",
    summary: "Practical troubleshooting involving routers, switches, wireless access points, fiber connectivity, LAN/WAN environments, and enterprise connectivity.",
    features: ["Routers and switches", "Wireless access points", "Fiber connectivity", "LAN/WAN environments"], stack: ["MikroTik", "Cisco", "Wireless"], outcome: "TODO: add verified outcome", images: [] },
];

export const achievements = [
  { title: "Faridpur Engineering College CSE alumni activities", detail: "TODO: add details" },
  { title: "Academic and professional achievements", detail: "TODO: add verified achievements" },
  { title: "Technical workshops and seminars", detail: "TODO: add events" },
  { title: "Microsoft and Fortinet-related technical workshops", detail: "Participation only; not certifications." },
  { title: "Professional training and development", detail: "TODO: add details" },
  { title: "Research and innovation activities", detail: "TODO: add details" },
  { title: "Agentic AI and emerging technology learning", detail: "TODO: add details" },
];

export const timeline = [
  { when: "TODO: years", title: "Undergraduate Education", detail: "Faridpur Engineering College, B.Sc. in CSE" },
  { when: "TODO: years", title: "Professional Certification Development", detail: "MikroTik (MTCNA, MTCRE, MTCSE), CCNA, ITIL V4, System Administration" },
  { when: "TODO: years", title: "Postgraduate Education", detail: "Jahangirnagar University, PMIT (ongoing)" },
  { when: "TODO: years", title: "Professional Career: BBTSL", detail: "Deputy Network Engineer, approximately 2.8 years" },
  { when: "TODO: years", title: "Professional Career: Sandhani Life Insurance", detail: "Sr. Officer – IT, Head Office (current)" },
  { when: "TODO: years", title: "Technical Projects and Professional Development", detail: "Zabbix monitoring project and ongoing learning" },
];
