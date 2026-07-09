export interface TimelineItem {
  year: string;
  role: string;
  company: string;
  desc: string;
  icon: string;
}

export const timeline: TimelineItem[] = [
  {
    year: 'Ene. 2026 – Actualidad',
    role: 'DevOps Engineer',
    company: 'Onna Digital',
    desc: 'Despliegue de aplicaciones en Kubernetes con Helm. Arquitectura SaaS multi-tenant, CI/CD en GitLab, Prometheus e Ingress.',
    icon: '💼',
  },
  {
    year: 'Sept. 2021 – Dic. 2025',
    role: 'Técnico Informático',
    company: 'Exeinformática',
    desc: 'Soporte y mantenimiento de sistemas informáticos, reparación de equipos y atención al cliente. Resolución de incidencias.',
    icon: '🛠️',
  },
  {
    year: '2022 – 2023',
    role: 'Técnico Superior (ASIR) — 1.er curso',
    company: 'CIPFP Cheste',
    desc: 'Administración de Sistemas Informáticos en Red. Base técnica en servidores, bases de datos y redes empresariales.',
    icon: '🎓',
  },
  {
    year: '2019 – 2021',
    role: 'Técnico Medio (SMR)',
    company: 'CIPFP Cheste',
    desc: 'Sistemas Microinformáticos y Redes. Montaje de equipos, sistemas operativos y redes locales.',
    icon: '🎓',
  },
  {
    year: '2007 – 2018',
    role: 'Grado Profesional de Música',
    company: 'Conservatorio de la Unió Musical de Benaguasil',
    desc: 'Formación musical avanzada que demuestra disciplina, capacidad de aprendizaje a largo plazo y memoria técnica.',
    icon: '🎵',
  },
];
