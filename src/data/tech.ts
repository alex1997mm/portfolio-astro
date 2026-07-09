export interface Tech {
  name: string;
  color: string;
  level: number;
}

export const techStack: Tech[] = [
  { name: 'Kubernetes', color: '#326CE5', level: 90 },
  { name: 'Helm', color: '#0F1689', level: 85 },
  { name: 'Docker', color: '#2496ED', level: 92 },
  { name: 'GitLab CI/CD', color: '#FC6D26', level: 88 },
  { name: 'React / Astro', color: '#FF5D01', level: 80 },
  { name: 'TypeScript', color: '#3178C6', level: 78 },
  { name: 'Linux Server', color: '#FCC624', level: 88 },
  { name: 'Bash', color: '#4EAA25', level: 80 },
  { name: 'PostgreSQL', color: '#336791', level: 75 },
  { name: 'DigitalOcean', color: '#0080FF', level: 78 },
  { name: 'Object Storage / rclone', color: '#0052CC', level: 80 },
  { name: 'Prometheus', color: '#E6522C', level: 78 },
  { name: 'Claude / MCP', color: '#f59e0b', level: 85 },
  { name: 'n8n', color: '#ea4b71', level: 80 },
  { name: 'WireGuard', color: '#88171a', level: 75 },
  { name: 'NGINX / Ingress', color: '#009639', level: 82 },
  { name: 'OVH Cloud', color: '#123F6D', level: 78 },
];

export const marqueeItems = [
  'KUBERNETES', 'HELM', 'CI/CD', 'DOCKER', 'DEVOPS', 'CLOUD', 'BASH', 'POSTGRESQL',
  'PROMETHEUS', 'OBJECT STORAGE', 'ANTHROPIC', 'CLAUDE', 'MCP', 'REACT', 'ASTRO',
  'TYPESCRIPT', 'NGINX', 'VPS', 'LINUX', 'RCLONE', 'TCP/IP', 'VLAN'
];
