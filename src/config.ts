export const SITE = {
  name: 'Om Bhardwaj',
  title: 'Platform Engineer',
  email: 'ombhardwajj@gmail.com',
  github: 'https://github.com/ombhardwajj',
  linkedin: 'https://linkedin.com/in/ombhardwaj',
}

export interface Experience {
  project: string
  projectUrl: string
  projectDescription: string
  role: string
  company: string
  period: string
  highlights: Highlight[]
}

export interface Commit {
  sha: string
  repo: string // e.g. 'avni-server', 'avni-webapp', 'avni-client', 'avni-models'
}

export interface PR {
  number: number
  repo: string // e.g. 'airbytehq/airbyte'
}

export interface Highlight {
  title: string
  description: string
  tags: string[]
  commits?: Commit[]
  prs?: PR[]
}

export const EXPERIENCES: Experience[] = [
  {
    project: 'Avni',
    projectUrl: 'https://github.com/avniproject',
    projectDescription: 'Open-source data collection platform used by nonprofits and government programs across India. A Digital Public Good.',
    role: 'Platform Engineer',
    company: 'Samanvay Technologies',
    period: 'Jan 2025 — Present',
    highlights: [
      {
        title: 'Built the entire Metabase analytics integration from scratch',
        description: 'Designed and implemented automated BI setup — auto-creating database connections, user groups, permissions, dashboards, and questions via Metabase\'s API. Reduced per-organization setup from 4-5 days of manual work to under 10 minutes. Added canned analytics dashboards with date range filters, program/subject type filters, and dynamic address columns. Built Metabase user lifecycle management synced with Avni users.',
        tags: ['Spring Boot', 'Metabase API', 'PostgreSQL'],
        commits: [
          { sha: '25dbade', repo: 'avni-server' },
          { sha: 'c10327f', repo: 'avni-server' },
          { sha: '52a1f6d', repo: 'avni-server' },
          { sha: '89e0601', repo: 'avni-server' },
          { sha: '32681d3', repo: 'avni-server' },
          { sha: '5056e20', repo: 'avni-server' },
        ],
      },
      {
        title: 'Designed the sample import file header framework',
        description: 'Built an extensible framework (AbstractHeaders, HeaderField, FieldDescriptorStrategy) for generating CSV sample files for bulk data uploads. Handles subjects, encounters, enrolments, and locations with dynamic headers based on org configuration. Covered with integration and unit tests.',
        tags: ['Java', 'Architecture', 'Testing'],
        commits: [
          { sha: '731e811', repo: 'avni-server' },
          { sha: '4864b09', repo: 'avni-server' },
          { sha: 'cbb1c61', repo: 'avni-server' },
          { sha: '126396b', repo: 'avni-server' },
          { sha: '275fbc0', repo: 'avni-server' },
          { sha: 'f9f096a', repo: 'avni-server' },
        ],
      },
      {
        title: 'Fixed critical sync bug & enforced read-only transactions across the codebase',
        description: 'Debugged a production bug where SubjectLocation entities triggered "Association Error 07" during sync. Root cause: a custom Hibernate user type class was missing hashCode/equals — Hibernate serialized/deserialized, found different objects in memory, and falsely marked audit fields as dirty. As part of the broader fix, replaced Jakarta @Transactional with Spring @Transactional across the entire codebase and marked all GET endpoints @Transactional(readOnly=true). Added ArchUnit architecture tests to enforce these invariants — any future GET endpoint without readOnly=true fails the build.',
        tags: ['Hibernate', 'Spring', 'ArchUnit', 'Debugging'],
        commits: [
          { sha: 'ecb463a', repo: 'avni-server' },
          { sha: '9e1b91a', repo: 'avni-server' },
          { sha: 'c302439', repo: 'avni-server' },
          { sha: '8485864', repo: 'avni-server' },
        ],
      },
      {
        title: 'Led a multi-phase frontend modernization (~100 commits)',
        description: 'Migrated avni-webapp from react-scripts to Vite (build time 2 min → 30s). Upgraded Material-UI v4 → v5 → v6 → v7, transitioning entire codebase from JSS to Emotion. Upgraded React 16 → 17, react-admin 2.x → 5.x, AWS Amplify auth libraries, replaced moment.js with date-fns. Fixed hundreds of breaking changes across the migration.',
        tags: ['React', 'Vite', 'MUI', 'Migration'],
        commits: [
          { sha: '75f3e07', repo: 'avni-webapp' },
          { sha: '1b81a97', repo: 'avni-webapp' },
          { sha: '8a84318', repo: 'avni-webapp' },
          { sha: '526d087', repo: 'avni-webapp' },
          { sha: 'fc5e320', repo: 'avni-webapp' },
          { sha: '1450b76', repo: 'avni-webapp' },
        ],
      },
      {
        title: 'Built Subject Location feature across the full stack',
        description: 'Implemented location tracking for subjects (individuals) spanning server, webapp, client (React Native), and models. Server: added SubjectLocation entity, coordinates API, batch import changes. Client: save/edit/navigate-to-location with GPS permissions handling, debounced position fetching, ActionSelector UI. Debugged lat/long reversal issues and Android permission timeouts.',
        tags: ['Full Stack', 'React Native', 'PostgreSQL', 'GPS'],
        commits: [
          { sha: 'aecdee6', repo: 'avni-server' },
          { sha: '690d501', repo: 'avni-server' },
          { sha: '2d0deed', repo: 'avni-server' },
          { sha: '4478e36', repo: 'avni-server' },
        ],
      },
      {
        title: 'Integrated AI chatbot and deployed Avni AI infrastructure',
        description: 'Added Dify-powered chatbot component with Redux state management, draggable UI, and server-driven config (copilotEnabled, mcpServerUrl). Built WelcomeModal for new org onboarding with template selection and "Start Fresh" flow. On the infra side, deployed the Avni AI/MCP server across staging, prerelease, and production — managing environment variables, UFW firewall rules, DNS routing, and OpenAI API key configuration.',
        tags: ['OpenAI', 'Dify', 'Redux', 'Ansible', 'Infra'],
        commits: [
          { sha: '1fd5d8d', repo: 'avni-server' },
          { sha: '9a53a33', repo: 'avni-server' },
          { sha: '273e89c', repo: 'avni-webapp' },
          { sha: '61acd93', repo: 'avni-webapp' },
          { sha: '0a94acf', repo: 'avni-server' },
          { sha: '5c8b58b', repo: 'avni-infra' },
        ],
      },
      {
        title: 'Added video/media support for concepts in mobile app',
        description: 'Extended the React Native client to support video in concepts — download, sync, playback (switched to react-native-video for MOV support), pruning of stale media. Added ConceptMedia schema migrations in avni-models and batched download to prevent memory issues during sync.',
        tags: ['React Native', 'Media', 'Sync'],
        commits: [
          { sha: 'ec43790', repo: 'avni-server' },
          { sha: '4a976f0', repo: 'avni-webapp' },
          { sha: '0967cb8', repo: 'avni-webapp' },
          { sha: '3889d7a', repo: 'avni-client' },
        ],
      },
    ],
  },
  {
    project: 'Airbyte',
    projectUrl: 'https://github.com/airbytehq/airbyte',
    projectDescription: 'Open-source data integration platform. 30 merged PRs across two repos, won three hackathons.',
    role: 'Open Source Contributor',
    company: 'Airbyte',
    period: 'Jun 2024 — Nov 2024',
    highlights: [
      {
        title: 'Shipped 25+ connectors — 2nd Place in Connector Marketplace Hackathon',
        description: 'Built connectors for Twelve Data, Finage, Zoho Invoice, Zoho Billing, OneCRM, SmartReach, Nutshell, OpenFDA, Financial Modelling, and more. 27 PRs merged into airbytehq/airbyte.',
        tags: ['Airbyte', 'APIs', 'Data Integration'],
        prs: [
          { number: 47125, repo: 'airbytehq/airbyte' },
          { number: 47181, repo: 'airbytehq/airbyte' },
          { number: 47424, repo: 'airbytehq/airbyte' },
          { number: 48068, repo: 'airbytehq/airbyte' },
          { number: 48095, repo: 'airbytehq/airbyte' },
        ],
      },
      {
        title: 'Built RAG tutorials — 2nd Place in PyAirbyte Hackathon',
        description: 'Created tutorials demonstrating data loading from Airbyte sources into vector databases (Chroma, Weaviate, Vectara) using PyAirbyte and LangChain. Also won a prize in the DBT Packages Hackathon for LinkedIn Ads transformations.',
        tags: ['Python', 'RAG', 'LangChain', 'Vector DBs'],
        prs: [
          { number: 119, repo: 'airbytehq/quickstarts' },
          { number: 128, repo: 'airbytehq/quickstarts' },
          { number: 130, repo: 'airbytehq/quickstarts' },
        ],
      },
    ],
  },
]

export interface Project {
  name: string
  description: string
  url: string
  links?: { label: string; url: string }[]
  tags: string[]
}

export const PROJECTS: Project[] = [
  {
    name: 'Image Smith',
    description: 'iOS app for converting, compressing, resizing & stripping metadata from images. Supports HEIC, JPEG, PNG, WebP, TIFF, BMP. Published on the App Store. Zero data leaves your device.',
    url: 'https://apps.apple.com/us/app/image-smith/id6759870575',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/image-smith/id6759870575' },
      { label: 'APK', url: 'https://github.com/ToolSmithHQ/imagesmith/releases/tag/v0.0.3' },
      { label: 'GitHub', url: 'https://github.com/ToolSmithHQ/imagesmith' },
    ],
    tags: ['Swift', 'iOS', 'App Store', 'Privacy'],
  },
  {
    name: 'ImageCore',
    description: 'Open-source library providing image utilities — format conversion, resize, metadata stripping.',
    url: 'https://github.com/ToolSmithHQ/imagecore',
    links: [
      { label: 'GitHub', url: 'https://github.com/ToolSmithHQ/imagecore' },
    ],
    tags: ['Open Source', 'Library'],
  },
  {
    name: 'Toolsmith Labs',
    description: 'Privacy-first offline tools for images, PDFs, audio & video. Everything runs on-device, fully open source.',
    url: 'https://toolsmithlabs.com',
    links: [
      { label: 'Website', url: 'https://toolsmithlabs.com' },
      { label: 'GitHub', url: 'https://github.com/ToolSmithHQ' },
    ],
    tags: ['React', 'TypeScript', 'Open Source'],
  },
]

export interface Skill {
  category: string
  items: string[]
}

export const SKILLS: Skill[] = [
  { category: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'Python'] },
  { category: 'Backend', items: ['Spring Boot', 'Spring Batch', 'Hibernate', 'REST APIs', 'PostgreSQL'] },
  { category: 'Frontend', items: ['React', 'React Native', 'Redux', 'Vite', 'MUI / Emotion'] },
  { category: 'Cloud & Infra', items: ['AWS (EC2, Route 53, VPC, WAF)', 'Cloudflare', 'Docker', 'systemd', 'CircleCI'] },
  { category: 'Practices', items: ['Open Source', 'ArchUnit', 'Integration Testing', 'Git'] },
]

export const ACHIEVEMENTS = [
  '~410 commits across 4 repositories of Avni (server, webapp, client, models) — a Digital Public Good.',
  'Won 3 Airbyte hackathons and contributed 25+ merged PRs to the open-source project.',
  'Selected for Code 4 GovTech (C4GT) Dedicated Mentoring Program by Samagra Governance.',
  '98th percentile in Mathematics in JEE Main 2021.',
  'B.Tech in Mathematics & Scientific Computing from NIT Hamirpur (2021–2025).',
]
