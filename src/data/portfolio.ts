import type { LucideIcon } from 'lucide-react';
import {
  Terminal,
  Network,
  Wrench,
  ShieldCheck,
  Globe,
  ShieldAlert,
  SearchCode,
  Fingerprint,
  Activity,
  LockKeyhole,
  Bug,
} from 'lucide-react';

export interface ProfileInfo {
  fullName: string;
  shortTagline: string;
  heroRoles: string[];
  heroQuote: string;
  location: string;
  aboutParagraphs: string[];
  contact: {
    email: string | null;
    emailPlaceholder: string;
    linkedinUrl: string | null;
    linkedinPlaceholder: string;
    githubUrl: string | null;
    githubPlaceholder: string;
  };
}

export interface TerminalEntry {
  command: string;
  output: string;
}

export interface SkillItem {
  name: string;
  status: 'Learning' | 'Practicing' | 'Exploring';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  accent: 'green' | 'cyan';
  items: SkillItem[];
}

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  description: string;
  stage: string;
  accent: 'green' | 'cyan';
}

export interface LabExperience {
  id: string;
  index: string;
  title: string;
  category: 'Lab & OS' | 'Recon & Scanning' | 'Networking' | 'Research & Privacy';
  summary: string;
  details: string;
  concepts: string[];
  status: string;
  imageType: 'network' | 'shield' | 'workstation' | 'slot';
  commandHint: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  type: string;
  status: string;
  description: string;
  focusAreas: string[];
}

export interface LearningGoal {
  id: string;
  title: string;
  description: string;
  phase: 'Next Up' | 'Planned' | 'Long-Term Focus';
  icon: LucideIcon;
}

export const PROFILE: ProfileInfo = {
  fullName: 'Sumit Kumar Jangir',
  shortTagline: 'Cybersecurity Student',
  heroRoles: [
    'Cybersecurity Student',
    'Ethical Hacking Enthusiast',
    'Future Security Professional',
  ],
  heroQuote:
    'Exploring the digital world, understanding vulnerabilities, and learning how to make cyberspace more secure.',
  location: 'Kotputli, Rajasthan, India',
  aboutParagraphs: [
    "Hello! I'm Sumit Kumar Jangir, a cybersecurity student from Kotputli, Rajasthan. I'm currently pursuing my Bachelor of Computer Applications (BCA) from Jaipur National University, Jaipur, along with a Cyber Security Professional Course from the National Institute of Cyber Defence & AI, Kotputli.",
    "I'm passionate about cybersecurity, ethical hacking, networking, Linux environments, vulnerability assessment and digital security.",
    'I continuously explore cybersecurity tools and practical lab environments to improve my technical knowledge and hands-on skills. My goal is to become a skilled cybersecurity professional and contribute to making the digital world safer.',
  ],
  // Update these fields with your real contact details before deploying.
  contact: {
    email: null,
    emailPlaceholder: '[Add my email address]',
    linkedinUrl: null,
    linkedinPlaceholder: '[Add my LinkedIn profile URL]',
    githubUrl: null,
    githubPlaceholder: '[Add my GitHub profile URL]',
  },
};

export const TERMINAL_INTRO: TerminalEntry[] = [
  { command: 'whoami', output: 'Cybersecurity Student' },
  { command: 'location', output: 'Kotputli, Rajasthan, India' },
  { command: 'mission', output: 'Learn. Explore. Secure.' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'linux-os',
    title: 'Linux & Operating Systems',
    subtitle: 'Foundational Environment',
    description:
      'Building comfort inside Linux-based security distributions, command-line workflows, and isolated lab setups.',
    icon: Terminal,
    accent: 'green',
    items: [
      { name: 'Kali Linux', status: 'Practicing' },
      { name: 'Linux Command Line', status: 'Practicing' },
      { name: 'Cybersecurity Lab Setup', status: 'Learning' },
    ],
  },
  {
    id: 'network-security',
    title: 'Network Security',
    subtitle: 'Connectivity & Traffic',
    description:
      'Studying how devices communicate across LAN and WAN topologies, encrypted tunnels, and proxy routing.',
    icon: Network,
    accent: 'cyan',
    items: [
      { name: 'Networking Fundamentals', status: 'Learning' },
      { name: 'LAN & WAN', status: 'Learning' },
      { name: 'Cisco Packet Tracer', status: 'Practicing' },
      { name: 'VPN', status: 'Exploring' },
      { name: 'Proxy', status: 'Exploring' },
    ],
  },
  {
    id: 'cyber-tools',
    title: 'Cybersecurity Tools',
    subtitle: 'Hands-on Lab Utilities',
    description:
      'Exploring industry-standard discovery, packet testing, vulnerability lookup, and metadata inspection tools safely.',
    icon: Wrench,
    accent: 'green',
    items: [
      { name: 'Nmap', status: 'Practicing' },
      { name: 'Hping3', status: 'Exploring' },
      { name: 'Metasploit Framework', status: 'Learning' },
      { name: 'CVE Research', status: 'Exploring' },
      { name: 'Metadata Analysis', status: 'Practicing' },
    ],
  },
  {
    id: 'cyber-knowledge',
    title: 'Cybersecurity Knowledge',
    subtitle: 'Core Concepts',
    description:
      'Developing a grounded understanding of ethical hacking principles, risk awareness, and responsible security testing.',
    icon: ShieldCheck,
    accent: 'cyan',
    items: [
      { name: 'Ethical Hacking Fundamentals', status: 'Learning' },
      { name: 'Vulnerability Assessment Concepts', status: 'Learning' },
      { name: 'Dark Web Awareness', status: 'Exploring' },
      { name: 'Network Scanning', status: 'Practicing' },
      { name: 'Cybersecurity Fundamentals', status: 'Learning' },
    ],
  },
];

export const TOOLS_LIST: ToolItem[] = [
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    category: 'Operating System',
    description: 'Security-focused Linux distribution used for authorized lab practice and command-line learning.',
    stage: 'Daily Lab OS',
    accent: 'cyan',
  },
  {
    id: 'nmap',
    name: 'Nmap',
    category: 'Network Discovery',
    description: 'Exploring host discovery, service enumeration, and port scanning fundamentals in lab networks.',
    stage: 'Lab Practice',
    accent: 'green',
  },
  {
    id: 'hping3',
    name: 'Hping3',
    category: 'Packet Analysis',
    description: 'Learning how custom TCP/IP packets behave and understanding basic network testing concepts.',
    stage: 'Exploring',
    accent: 'cyan',
  },
  {
    id: 'metasploit',
    name: 'Metasploit',
    category: 'Security Framework',
    description: 'Studying module structure and exploitation lifecycle concepts inside isolated, controlled labs.',
    stage: 'Learning',
    accent: 'green',
  },
  {
    id: 'packet-tracer',
    name: 'Cisco Packet Tracer',
    category: 'Network Simulation',
    description: 'Designing simulated LAN/WAN topologies, routing paths, and switching scenarios visually.',
    stage: 'Lab Practice',
    accent: 'cyan',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Core Platform',
    description: 'Practicing shell navigation, permissions, processes, networking commands, and file systems.',
    stage: 'Building Fluency',
    accent: 'green',
  },
  {
    id: 'vpn',
    name: 'VPN',
    category: 'Privacy & Tunneling',
    description: 'Understanding encrypted tunneling, IP masking, and secure remote communication basics.',
    stage: 'Concept Study',
    accent: 'cyan',
  },
  {
    id: 'proxy',
    name: 'Proxy',
    category: 'Traffic Routing',
    description: 'Learning how intermediary servers route, inspect, and filter client-server web traffic.',
    stage: 'Concept Study',
    accent: 'green',
  },
];

export const LAB_EXPERIENCES: LabExperience[] = [
  {
    id: 'lab-setup',
    index: '01',
    title: 'Cybersecurity Lab Setup',
    category: 'Lab & OS',
    summary:
      'Learning to configure and work with cybersecurity lab environments.',
    details:
      'Setting up safe, isolated practice environments to experiment with operating systems, networking configurations, and security tools without impacting external systems.',
    concepts: ['Virtual Environments', 'Host-Only Networking', 'Lab Isolation'],
    status: 'Lab Setup',
    imageType: 'workstation',
    commandHint: '$ ip a && uname -a',
  },
  {
    id: 'kali-linux',
    index: '02',
    title: 'Kali Linux',
    category: 'Lab & OS',
    summary:
      'Practicing Linux commands and understanding the Kali Linux environment.',
    details:
      'Getting comfortable with terminal navigation, directory structures, file permissions, package management, and built-in security utility organization in Kali Linux.',
    concepts: ['CLI Navigation', 'Permissions', 'System Utilities'],
    status: 'Ongoing Practice',
    imageType: 'slot',
    commandHint: '$ ls -la /usr/share/wordlists',
  },
  {
    id: 'nmap',
    index: '03',
    title: 'Nmap',
    category: 'Recon & Scanning',
    summary:
      'Learning network discovery and port scanning concepts in authorized lab environments.',
    details:
      'Studying how TCP/UDP port states work, how live hosts are identified, and how service/version detection helps defenders understand exposed attack surface.',
    concepts: ['Port States', 'Host Discovery', 'Service Enumeration'],
    status: 'Authorized Labs',
    imageType: 'slot',
    commandHint: '$ nmap -sV <lab-target>',
  },
  {
    id: 'hping3',
    index: '04',
    title: 'Hping3',
    category: 'Recon & Scanning',
    summary:
      'Exploring network packet analysis and testing concepts.',
    details:
      'Understanding how TCP flags, ICMP packets, and packet crafting illustrate network behavior, firewall filtering, and connectivity troubleshooting.',
    concepts: ['TCP Flags', 'Packet Structure', 'ICMP Testing'],
    status: 'Exploring',
    imageType: 'slot',
    commandHint: '$ hping3 --help',
  },
  {
    id: 'cve-research',
    index: '05',
    title: 'CVE Research',
    category: 'Research & Privacy',
    summary:
      'Understanding publicly documented vulnerabilities.',
    details:
      'Learning how to read public CVE advisories, understand vulnerability classifications, review affected versions, and connect security flaws to remediation steps.',
    concepts: ['CVE Identifiers', 'Severity Basics', 'Patch Awareness'],
    status: 'Research Notes',
    imageType: 'shield',
    commandHint: '$ searchsploit --help',
  },
  {
    id: 'metasploit',
    index: '06',
    title: 'Metasploit',
    category: 'Recon & Scanning',
    summary:
      'Exploring exploitation frameworks in controlled learning labs.',
    details:
      'Familiarizing myself with the framework layout, module types, search syntax, and ethical verification workflow strictly inside authorized sandboxed training machines.',
    concepts: ['Framework Modules', 'Lab Methodology', 'Controlled Testing'],
    status: 'Controlled Labs',
    imageType: 'slot',
    commandHint: '$ msfconsole -q',
  },
  {
    id: 'packet-tracer',
    index: '07',
    title: 'Cisco Packet Tracer',
    category: 'Networking',
    summary:
      'Practicing networking concepts, LAN, WAN and network topologies.',
    details:
      'Building virtual network diagrams with routers, switches, and end devices to visualize IP addressing, subnetting basics, packet flow, and LAN/WAN connectivity.',
    concepts: ['LAN & WAN', 'IP Addressing', 'Topology Simulation'],
    status: 'Ongoing Practice',
    imageType: 'network',
    commandHint: 'Router> show ip interface brief',
  },
  {
    id: 'metadata-analysis',
    index: '08',
    title: 'Metadata Analysis',
    category: 'Research & Privacy',
    summary:
      'Learning how digital files contain metadata information.',
    details:
      'Inspecting sample images and documents to understand embedded fields such as timestamps, software signatures, and camera tags—and why metadata hygiene matters for privacy.',
    concepts: ['EXIF Data', 'Document Properties', 'Privacy Hygiene'],
    status: 'Concept Practice',
    imageType: 'slot',
    commandHint: '$ exiftool <sample-file>',
  },
  {
    id: 'vpn-proxy',
    index: '09',
    title: 'VPN & Proxy',
    category: 'Networking',
    summary:
      'Understanding privacy technologies and network traffic routing.',
    details:
      'Comparing how VPN tunnels encrypt traffic end-to-end between endpoints versus how proxies forward application requests, along with their roles in security and privacy.',
    concepts: ['Encrypted Tunnels', 'Forward Proxies', 'Traffic Privacy'],
    status: 'Concept Study',
    imageType: 'slot',
    commandHint: '$ traceroute <destination>',
  },
  {
    id: 'dark-web',
    index: '10',
    title: 'Dark Web',
    category: 'Research & Privacy',
    summary:
      'Studying the dark web, online security and associated risks.',
    details:
      'Exploring conceptual distinctions between the surface, deep, and dark web, understanding onion routing principles, and learning common online safety and threat-awareness practices.',
    concepts: ['Surface vs Deep vs Dark', 'Anonymity Basics', 'Threat Awareness'],
    status: 'Awareness Study',
    imageType: 'slot',
    commandHint: '// Conceptual security & safety study',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'bca-jnu',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Jaipur National University',
    location: 'Jaipur, Rajasthan',
    type: "Bachelor's Degree",
    status: 'Currently Pursuing',
    description:
      'Building a strong academic foundation in computer applications, programming concepts, operating systems, databases, and computer networks.',
    focusAreas: ['Computer Science Basics', 'Networking Theory', 'Operating Systems'],
  },
  {
    id: 'nicdai-cyber',
    degree: 'Cyber Security Professional Course',
    institution: 'National Institute of Cyber Defence & AI',
    location: 'Kotputli, Rajasthan',
    type: 'Professional Course',
    status: 'Currently Pursuing',
    description:
      'Gaining structured exposure to ethical hacking fundamentals, Linux security labs, network analysis tools, vulnerability research, and cyber awareness.',
    focusAreas: ['Kali Linux Labs', 'Network Security Tools', 'Ethical Hacking Basics'],
  },
];

export const LEARNING_GOALS: LearningGoal[] = [
  {
    id: 'web-app-sec',
    title: 'Web Application Security',
    description:
      'Learning how modern web apps authenticate users, handle sessions, validate inputs, and defend against common flaws.',
    phase: 'Next Up',
    icon: Globe,
  },
  {
    id: 'owasp-top-10',
    title: 'OWASP Top 10',
    description:
      'Studying the most critical web application security risks and practical remediation patterns documented by OWASP.',
    phase: 'Next Up',
    icon: ShieldAlert,
  },
  {
    id: 'network-security',
    title: 'Network Security',
    description:
      'Deepening knowledge of firewalls, segmentation, IDS/IPS concepts, packet inspection, and secure network architecture.',
    phase: 'Planned',
    icon: Network,
  },
  {
    id: 'pentesting',
    title: 'Penetration Testing',
    description:
      'Developing a disciplined, ethical methodology for authorized scoping, enumeration, reporting, and remediation validation.',
    phase: 'Long-Term Focus',
    icon: Bug,
  },
  {
    id: 'digital-forensics',
    title: 'Digital Forensics',
    description:
      'Exploring evidence preservation, artifact timelines, file system analysis, and incident reconstruction fundamentals.',
    phase: 'Planned',
    icon: Fingerprint,
  },
  {
    id: 'soc-analysis',
    title: 'SOC Analysis',
    description:
      'Understanding log monitoring, alert triage, SIEM fundamentals, and how blue teams detect and respond to threats.',
    phase: 'Long-Term Focus',
    icon: Activity,
  },
  {
    id: 'vuln-assessment',
    title: 'Vulnerability Assessment',
    description:
      'Strengthening skills in identifying misconfigurations, tracking CVEs, assessing risk context, and writing clear reports.',
    phase: 'Next Up',
    icon: SearchCode,
  },
];

export const ETHICAL_PRINCIPLES = [
  {
    icon: LockKeyhole,
    title: 'Authorized Labs Only',
    description: 'All practical exercises stay strictly within controlled training environments and personal labs.',
  },
  {
    icon: ShieldCheck,
    title: 'Defense-First Mindset',
    description: 'Studying vulnerabilities to understand how systems fail and how defenders harden them.',
  },
  {
    icon: Terminal,
    title: 'Consistent Learning',
    description: 'Honest progress through daily CLI practice, networking theory, and documentation.',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Tools', href: '#tools' },
  { label: 'Labs', href: '#labs' },
  { label: 'Education', href: '#education' },
  { label: 'Roadmap', href: '#goals' },
  { label: 'Contact', href: '#contact' },
];
