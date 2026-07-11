export const profile = {
  name: 'Nethaji R',
  title: 'Software Engineer | Java Backend Developer',
  tagline: 'Building scalable backend systems with Java, Spring Boot, and Microservices.',
  location: 'Chennai, TN, India',
  email: 'nethaji043@gmail.com',
  phone: '+91 8610882446',
  linkedin: 'https://linkedin.com/in/nethaji1997',
  github: 'https://github.com/nethaji1997',
  resumeFile: './Nethaji_R_Resume.pdf',
}

export const typingRoles = [
  'Java Backend Developer',
  'Spring Boot Engineer',
  'Microservices Architect',
  'API Integration Specialist',
]

export const about = {
  paragraphs: [
    "I'm a backend software engineer with 4+ years of experience designing and building microservices-based platforms for the financial services domain — from loan origination and disbursement to authentication and API gateway infrastructure.",
    'My core strength is Java and the Spring ecosystem: Spring Boot, Spring Cloud, Spring Security, and Spring State Machine, used to model real-world workflows like loan processing, pledge tracking, and reconciliation with clarity and resilience.',
    "Beyond the day-to-day, I'm drawn to distributed systems design, event-driven architecture, and cloud-native infrastructure on AWS. I'm actively deepening my knowledge of AI/ML and system design, with the long-term goal of architecting platforms that are both intelligent and dependable at scale.",
  ],
  highlights: [
    { label: '4+ Years', desc: 'Backend software development experience' },
    { label: 'Java Ecosystem', desc: 'Spring Boot, Spring Cloud, Hibernate/JPA' },
    { label: 'Fintech Domain', desc: 'Loan origination, banking integrations, disbursement' },
    { label: 'Exploring', desc: 'AI/ML, system design, cloud-native architecture' },
  ],
}

export const skills = [
  {
    category: 'Backend',
    icon: 'FaServer',
    items: [
      'Java', 'Spring Boot', 'Spring MVC', 'Spring Security',
      'Spring Cloud', 'Hibernate/JPA', 'REST APIs', 'Microservices',
    ],
  },
  {
    category: 'Database',
    icon: 'FaDatabase',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    category: 'Messaging',
    icon: 'FaExchangeAlt',
    items: ['Kafka', 'RabbitMQ'],
  },
  {
    category: 'Cloud & DevOps',
    icon: 'FaCloud',
    items: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions'],
  },
  {
    category: 'Tools',
    icon: 'FaTools',
    items: ['Git', 'Gradle', 'Maven', 'IntelliJ IDEA', 'Postman', 'Swagger'],
  },
]

export const experience = [
  {
    role: 'Backend Java Developer',
    company: 'Finsire Technologies Pvt Ltd.',
    project: 'Loan Against Mutual Funds (LAMF)',
    period: '10/2025 – Present',
    location: 'Chennai, TN',
    points: [
      'Developed and enhanced multiple Spring Boot microservices for a Loan Against Mutual Funds platform, supporting end-to-end loan processing from pledge creation to loan closure.',
      'Architected and implemented Spring Cloud Gateway and an Authentication Service with JWT-based auth, RBAC, request filtering, and centralized security management.',
      'Integrated external Suryoday Small Finance Bank (SSFB) services via Spring Cloud OpenFeign clients for seamless disbursement and repayment transactions.',
      'Designed workflow management using Spring State Machine, reducing complexity in loan processing and improving maintainability.',
      'Implemented automated scheduler jobs for pledge tracking, reconciliation, and margin monitoring — cutting manual operational effort by 20%.',
      'Built scalable REST APIs and inter-service communication supporting high-volume loan processing and real-time status updates.',
    ],
  },
  {
    role: 'Backend Java Developer',
    company: 'Vivriti Capital Pvt Limited',
    project: 'Loan Management System',
    period: '04/2022 – 09/2025',
    location: 'Chennai, TN',
    points: [
      'Developed and maintained a Loan Management System automating origination, approval, disbursement, repayment, and customer servicing workflows.',
      'Built REST APIs using Java and Spring Boot for loan onboarding, EMI generation, interest calculation, and repayment management.',
      'Designed and optimized MySQL databases, improving query performance through efficient schema design and indexing.',
      'Implemented Spring Security (RBAC) to secure application access and protect sensitive customer data.',
      'Developed asynchronous workflows and notification services, improving system responsiveness and operational efficiency.',
      'Created unit and integration tests using JUnit and Mockito, ensuring application stability and code quality.',
    ],
  },
  {
    role: 'Trainee',
    company: 'Stanadyne India Pvt. Ltd.',
    project: 'Manufacturing Operations',
    period: '03/2021 – 03/2022',
    location: 'Chennai, TN',
    points: [
      'Supported the production team in troubleshooting mechanical faults and optimizing manufacturing workflows.',
    ],
  },
]

export const projects = [
  {
    title: 'Loan Origination System',
    category: 'Microservices',
    description:
      'Enterprise-grade loan processing platform built on Spring Boot microservices, handling onboarding, underwriting, and disbursement workflows at scale.',
    tech: ['Java', 'Spring Boot', 'MongoDB', 'Redis', 'PostgreSQL'],
  },
  {
    title: 'Notification Service',
    category: 'Messaging',
    description:
      'Email and SMS notification microservice with dynamic template management and retry-safe delivery pipelines.',
    tech: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL'],
  },
  {
    title: 'Scheduler Service',
    category: 'Automation',
    description:
      'Quartz Scheduler-based service driving automated jobs for reconciliation, margin monitoring, and pledge tracking.',
    tech: ['Java', 'Spring Boot', 'Quartz', 'MySQL'],
  },
  {
    title: 'Document Management',
    category: 'Storage',
    description:
      'GridFS-backed document storage and retrieval service for secure handling of KYC and loan documents.',
    tech: ['Java', 'Spring Boot', 'MongoDB GridFS'],
  },
]

export const projectFilters = ['All', 'Microservices', 'Messaging', 'Automation', 'Storage']

export const certifications = [
  { name: 'Java Programming', issuer: 'Certification', icon: 'FaJava' },
  { name: 'Spring Boot Framework', issuer: 'Certification', icon: 'SiSpringboot' },
  { name: 'AWS Cloud Practitioner', issuer: 'Placeholder', icon: 'FaAws' },
]

export const education = {
  degree: 'Bachelor of Engineering',
  field: 'Mechanical Engineering',
  institution: 'Jeppiaar Maamallan Engineering College',
  period: '06/2016 – 2020',
  location: 'Chennai, TN',
}

export const achievements = [
  { value: 4, suffix: '+', label: 'Years Experience' },
  { value: 20, suffix: '+', label: 'APIs Developed' },
  { value: 10, suffix: '+', label: 'Microservices Built' },
  { value: 50, suffix: '+', label: 'Features Delivered' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
