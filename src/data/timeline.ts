export interface TimelineItem {
  year: string;
  role: string;
  company: string;
  desc: string;
  icon: string;
}

export const timeline: TimelineItem[] = [
  {
    year: 'Actualidad',
    role: 'DevOps Engineer',
    company: 'Onna Digital',
    desc: 'Infraestructura cloud, Kubernetes, Helm y CI/CD en producción. Automatización con IA aplicada usando Claude y herramientas MCP.',
    icon: '💼',
  },
  {
    year: 'Formación',
    role: 'Técnico en Sistemas',
    company: 'CIPFP Cheste',
    desc: 'Formación técnica en sistemas y redes. Base sólida para especializarse en infraestructura cloud y DevOps.',
    icon: '🎓',
  },
];
