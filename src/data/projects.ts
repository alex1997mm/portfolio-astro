export interface Project {
  id: number;
  title: string;
  date: string;
  company: string;
  desc: string;
  bullets: string[];
  tags: string[];
  category: 'DevOps' | 'IA' | 'Redes';
  url: string;
  accent: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Agente IA autónomo para despliegue en Kubernetes',
    date: 'feb. 2026 — actualidad',
    company: 'Onna Digital',
    desc: 'Diseño e implementación de un agente IA on-premise ejecutándose como servicio en Ubuntu Server. Capaz de generar, desplegar y orquestar infraestructuras completas en Kubernetes mediante integración con Helm, Docker y workflows automatizados.',
    bullets: [
      'Ejecución autónoma como systemd service',
      'Integración con LLM (DeepSeek API)',
      'Generación y despliegue automático de recursos en Kubernetes',
      'Monitorización de CPU, RAM y red',
      'Automatización de tareas administrativas',
    ],
    tags: ['Kubernetes', 'Helm', 'Docker', 'CI/CD', 'n8n', 'Linux Server', 'DevOps'],
    category: 'IA',
    url: '#',
    accent: '#f59e0b',
  },
  {
    id: 2,
    title: 'Automatización completa de CI/CD multi-cliente en Kubernetes',
    date: 'ago. 2025 — sept. 2025',
    company: '',
    desc: 'Diseño e implementación de pipeline CI/CD en GitLab con runners dedicados. Despliegue automático en Kubernetes mediante Helm desde pipelines, gestión de entornos multi-cliente con configuración dinámica.',
    bullets: [
      'Construcción y publicación de imágenes Docker en GitLab Registry',
      'Despliegue automático en Kubernetes mediante Helm',
      'Gestión de Ingress, HTTPS y LoadBalancer',
      'Integración con Object Storage (OVH) para almacenamiento persistente',
    ],
    tags: ['Kubernetes', 'Helm', 'GitLab CI/CD', 'Docker', 'Nginx'],
    category: 'DevOps',
    url: '#',
    accent: '#6366f1',
  },
  {
    id: 3,
    title: 'Migración de Dolibarr a Kubernetes',
    date: 'nov. 2025 — ene. 2026',
    company: '',
    desc: 'Containerización de aplicación legacy (Dolibarr). Diseño y desarrollo de Helm charts personalizados. Gestión de despliegues multi-entorno (desarrollo, pruebas y producción).',
    bullets: [
      'Configuración de Ingress para exposición segura',
      'Implementación de monitorización con Prometheus',
      'Optimización de recursos y mejora de disponibilidad',
    ],
    tags: ['Kubernetes', 'Helm', 'Prometheus', 'GitLab CI/CD', 'Nginx'],
    category: 'DevOps',
    url: '#',
    accent: '#10b981',
  },
  {
    id: 4,
    title: 'Sistema automatizado de backups multi-entorno',
    date: 'nov. 2025 — dic. 2025',
    company: '',
    desc: 'Diseño e implementación de un sistema automatizado de copias de seguridad para entornos Kubernetes multi-cliente.',
    bullets: [
      'Backups programados de bases de datos por cliente',
      'Almacenamiento seguro en Object Storage (OVH)',
      'Integración con rclone para sincronización',
      'Validación periódica de restauración para garantizar integridad',
    ],
    tags: ['Kubernetes', 'Helm', 'DevOps', 'GitLab CI/CD', 'Backup & Recovery'],
    category: 'DevOps',
    url: '#',
    accent: '#a855f7',
  },
  {
    id: 5,
    title: 'Infraestructura multi-cliente con Helm y CI/CD',
    date: 'sept. 2025 — nov. 2025',
    company: '',
    desc: 'Arquitectura y despliegue de infraestructura multi-tenant basada en Kubernetes y Helm.',
    bullets: [
      'Helm charts versionados para múltiples clientes',
      'Parametrización avanzada con values.yaml por entorno',
      'Automatización de despliegues desde GitLab CI/CD',
      'Gestión de runners dedicados',
    ],
    tags: ['Kubernetes', 'Helm', 'CI/CD', 'GitLab', 'Infrastructure as Code'],
    category: 'DevOps',
    url: '#',
    accent: '#06b6d4',
  },
  {
    id: 6,
    title: 'Diseño y segmentación de red empresarial con VLANs y WireGuard',
    date: 'abr. 2024 — may. 2024',
    company: '',
    desc: 'Diseño de topología de red corporativa con TP-Link Omada Controller. Segmentación mediante VLANs y VPN dedicada con WireGuard para acceso remoto seguro.',
    bullets: [
      'Segmentación LAN principal + red VPN dedicada',
      'Reglas ACL para control de tráfico LAN ↔ VPN',
      'Configuración de múltiples SSIDs por departamento',
      'Gestión centralizada de switches y access points',
    ],
    tags: ['Networking', 'VLAN', 'WireGuard', 'Network Security', 'TP-Link Omada'],
    category: 'Redes',
    url: '#',
    accent: '#f43f5e',
  },
];

export const projectCategories = ['Todos', 'DevOps', 'IA', 'Redes'] as const;
