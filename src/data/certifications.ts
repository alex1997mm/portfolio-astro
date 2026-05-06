export interface Certification {
  title: string;
  issuer: 'Anthropic' | 'Cisco' | 'TP-Link';
  date: string;
  tags: string[];
  color: string;
}

export const certifications: Certification[] = [
  { title: 'Claude Code in Action', issuer: 'Anthropic', date: 'mar. 2026', tags: ['Claude Code', 'AI Automation'], color: '#f59e0b' },
  { title: 'Model Context Protocol: Advanced Topics', issuer: 'Anthropic', date: 'mar. 2026', tags: ['MCP', 'API Integration', 'LLMs'], color: '#f59e0b' },
  { title: 'Introduction to Model Context Protocol', issuer: 'Anthropic', date: 'mar. 2026', tags: ['MCP', 'Software Dev'], color: '#f59e0b' },
  { title: 'Claude with the Anthropic API', issuer: 'Anthropic', date: 'mar. 2026', tags: ['Anthropic API', 'Claude'], color: '#f59e0b' },
  { title: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', date: 'mar. 2026', tags: ['IA', 'LLMs', 'Prompt Engineering'], color: '#f59e0b' },
  { title: 'Claude 101', issuer: 'Anthropic', date: 'mar. 2026', tags: ['IA', 'Generative AI'], color: '#f59e0b' },
  { title: 'Claude with Google Vertex AI', issuer: 'Anthropic', date: 'mar. 2026', tags: ['Vertex AI', 'GCP', 'Claude'], color: '#f59e0b' },
  { title: 'Claude with Amazon Bedrock', issuer: 'Anthropic', date: 'mar. 2026', tags: ['AWS', 'Bedrock', 'Claude'], color: '#f59e0b' },
  { title: 'TP-Link Network Associate (TPNA) – Enterprise Wireless', issuer: 'TP-Link', date: 'oct. 2023', tags: ['Wireless', 'WLAN', 'Network Design'], color: '#10b981' },
  { title: 'CCNA v7: Redes Empresariales, Seguridad y Automatización', issuer: 'Cisco', date: 'may. 2023', tags: ['OSPF', 'ACL', 'Network Security'], color: '#6366f1' },
  { title: 'CCNA v7: Switching, Routing and Wireless Essentials', issuer: 'Cisco', date: 'mar. 2023', tags: ['VLAN', 'STP', 'Routing'], color: '#6366f1' },
  { title: 'CCNA v7: Introducción a Redes', issuer: 'Cisco', date: 'dic. 2022', tags: ['Networking', 'IPv4', 'IPv6'], color: '#6366f1' },
];

export const certGroups = [
  { name: 'Anthropic', color: '#f59e0b' },
  { name: 'Cisco', color: '#6366f1' },
  { name: 'TP-Link', color: '#10b981' },
] as const;
