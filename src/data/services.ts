export interface Service {
  icon: string;
  title: string;
  desc: string;
}

export const services: Service[] = [
  {
    icon: '⬡',
    title: 'Kubernetes & Orquestación',
    desc: 'Diseño y gestión de clusters Kubernetes en producción. Helm charts, namespaces, RBAC y escalado automático.',
  },
  {
    icon: '⬡',
    title: 'CI/CD & Automatización',
    desc: 'Pipelines de integración y entrega continua. GitHub Actions, GitLab CI, ArgoCD. Zero-downtime deployments.',
  },
  {
    icon: '⬡',
    title: 'Cloud Infrastructure',
    desc: 'Infraestructura como código con Terraform y Ansible. AWS, GCP y Azure. Arquitecturas resilientes y escalables.',
  },
  {
    icon: '⬡',
    title: 'Desarrollo Web',
    desc: 'Webs corporativas, landing pages y aplicaciones con React, Next.js y TypeScript. Desde el diseño hasta el despliegue.',
  },
  {
    icon: '⬡',
    title: 'IA Aplicada con Claude',
    desc: 'Integración de LLMs en flujos reales usando la API de Anthropic, MCP y Claude Code. Automatización inteligente.',
  },
  {
    icon: '⬡',
    title: 'Redes & Seguridad',
    desc: 'Networking empresarial, VLANs, routing, firewalls y wireless. Certificado CCNA y TP-Link TPNA.',
  },
  {
    icon: '⬡',
    title: 'Consultoría DevOps',
    desc: 'Auditoría de infraestructura, migración a containers, cultura DevOps. De monolito a microservicios.',
  },
];
