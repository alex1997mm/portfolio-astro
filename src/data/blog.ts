export interface BlogPost {
  title: string;
  date: string;
  read: string;
  tags: string[];
  url: string;
}

export const blogPosts: BlogPost[] = [
  { title: 'Cómo montar un cluster Kubernetes con Helm desde cero', date: 'Próximamente', read: '—', tags: ['k8s', 'devops'], url: '#' },
  { title: 'Claude Code y MCP: automatizando infraestructura con IA', date: 'Próximamente', read: '—', tags: ['ia', 'mcp'], url: '#' },
  { title: 'CI/CD sin dolor: pipeline completo con GitHub Actions', date: 'Próximamente', read: '—', tags: ['ci/cd', 'github'], url: '#' },
];
