// Contenido del portfolio. Para actualizar textos o skills, editá este archivo.

export const PROFILE = {
  title: 'Ing.',
  name: 'Facundo Martín Mayordomo',
  location: 'Buenos Aires, Argentina',
  headline: ['Cybersecurity Analyst', 'DevSecOps', 'SysAdmin / DevOps'],
  summary:
    'Ingeniero en Informática con experiencia en ciberseguridad defensiva (Blue Team / SOC), ' +
    'prácticas DevSecOps y administración de infraestructura IT de misión crítica. ' +
    'Enfocado en la detección y respuesta ante incidentes, la seguridad integrada en CI/CD ' +
    'y la alta disponibilidad de los sistemas.',
  linkedin: 'https://linkedin.com/in/fmayordomo',
};

export const ROLES = [
  {
    id: 'security',
    title: 'Cybersecurity Analyst',
    focus: 'Blue Team · SOC',
    description:
      'Monitoreo continuo, threat hunting y respuesta ante incidentes. Seguridad perimetral ' +
      'con el ecosistema Fortinet y seguridad cloud en OCI bajo el principio de mínimo privilegio.',
    skills: [
      'Splunk',
      'TrendAI Vision One',
      'Lumu Defender',
      'FortiSIEM',
      'FortiSOAR',
      'FortiAnalyzer',
      'FortiEDR',
      'FortiGate',
      'FortiManager',
      'OCI · IAM / NSG',
      'Microsoft 365',
      'OSINT',
    ],
  },
  {
    id: 'devsecops',
    title: 'DevSecOps',
    focus: 'Shift-Left Security',
    description:
      'Pipelines de GitLab CI/CD con controles de seguridad desde las primeras etapas: análisis ' +
      'estático de código, escaneo de contenedores y dependencias, y gestión segura de secretos.',
    skills: [
      'GitLab CI/CD',
      'GitLab Runners',
      'SonarQube · SAST',
      'Trivy · SCA',
      'Docker',
      'Hardening',
      'Gestión de secretos',
      'Vaultwarden',
    ],
  },
  {
    id: 'sysadmin',
    title: 'SysAdmin / DevOps',
    focus: 'Infraestructura de misión crítica',
    description:
      'Administración de servidores y clústeres de virtualización, redes corporativas y VPN, ' +
      'monitoreo proactivo y estrategias de backup y disaster recovery.',
    skills: [
      'Linux · Debian / Ubuntu / RHEL',
      'Windows Server',
      'Proxmox VE',
      'Hyper-V',
      'VMware',
      'Active Directory / LDAP',
      'FortiClient EMS · VPN',
      'Nginx / HAProxy',
      'Zabbix',
      'Proxmox Backup Server',
      'RAID · DR',
    ],
  },
];
