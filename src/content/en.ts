import * as site from './site';

export type { Figure, Client, Tool, CaseVisual, CaseStudy } from './site';
export { identity, clients, tools, migrationUnit } from './site';

export const seo = {
  ...site.seo,
  title: 'Djamel Harrous, Freelance Senior Data & AI Engineer',
  description:
    'I migrate business intelligence systems to Snowflake and Google Cloud, build data platforms with dbt and Airflow, and bring generative AI to your data. Available for freelance work in Paris, Lille and remotely.',
  ogImageAlt:
    'Djamel Harrous, Senior Data & AI Engineer. From Teradata to generative AI, without breaking anything along the way.',
};

export const nav = [
  { ...site.nav[0], label: 'Case studies' },
  { ...site.nav[1], label: 'Experience' },
  site.nav[2],
  { ...site.nav[3], label: 'Services' },
  site.nav[4],
];

export const strap = [...site.strap.slice(0, -1), '2026 edition'];

export const hero = {
  titleLines: [
    { text: 'From Teradata' },
    { text: 'to generative AI,' },
    { text: 'without breaking', accent: true },
    { text: 'anything along the way.' },
  ],
  standfirst:
    'Fifteen years keeping business intelligence systems running, including six moving them to the cloud.',
  body: 'I design and migrate data platforms on Snowflake and Google Cloud. I also build the tools teams use every day to explore a region on a map, ask questions in French or test a hypothesis with their own files.',
  primaryCta: { ...site.hero.primaryCta, label: 'Discuss a project' },
  secondaryCta: { ...site.hero.secondaryCta, label: 'Read the case studies' },
  portrait: { ...site.hero.portrait, alt: 'Portrait of Djamel Harrous' },
};

export const keyFigures: site.Figure[] = [
  { ...site.keyFigures[0], suffix: ' years', label: 'in data, including six in the cloud' },
  { ...site.keyFigures[1], label: 'pipelines migrated at Auchan' },
  { ...site.keyFigures[2], label: 'developers mentored at Oscaro' },
  { ...site.keyFigures[3], suffix: '%', label: 'in operating costs' },
];

export const clientsHeading = 'Clients who trusted me with their data';

export const businessUses = [
  {
    id: site.businessUses[0].id,
    role: 'Retail network management · Geomarketing',
    question: 'Where can we open a store without taking sales away from existing stores?',
    usage: 'Two towns have similar sales potential. In one, residents already shop at a nearby store. In the other, the network barely meets local demand. How do we choose between them?',
    contribution: 'I built a mapping app that brings together actual shopping patterns, travel times, competition and sales potential by product category. Management can tell an underserved market from an area where two stores would compete for the same customers.',
    steps: [
      ['Measure local demand', 'I used Dagster to automate the collection of public data from sources including data.gouv.fr: property transactions (DVF), household income (INSEE) and active business locations (SIRENE). Vault manages secrets for the ingestion pipelines in development.'],
      ['Estimate sales potential in each municipality', 'I used dbt in Snowflake to combine property transactions, household income and housing characteristics. Teams can compare municipalities by product category and spot areas where estimated demand is high but the network has little presence.'],
      ['Compare areas on the map', 'Using Next.js and MapLibre, I overlay actual store catchment areas with the areas people can reach within a given travel time. The Huff model estimates how likely people are to visit each store based on its appeal and distance. Overlaps flag a risk of cannibalization, not a guaranteed loss of sales.'],
      ['Ask about the numbers and what they mean', '“What’s the sales potential in this town?” The agent uses Cortex Analyst to query metrics through a semantic view. “How is that potential calculated?” Cortex Search retrieves the business rule from the documentation. Users can still compare areas visually on the map.'],
      ['Respect each user’s permissions', 'On Snowflake App Runtime, single sign-on (SSO) identifies each user. Queries and agent calls run under that user’s identity, without inheriting the app owner’s privileges. I use Terraform to define separate roles for viewing and publishing (RBAC).'],
      ['Develop and release components independently', 'I use Cortex Code CLI and MCP connectors to explore data sources during development. The app and the AI components have separate release processes, so changing a business definition doesn’t require redeploying the map.'],
    ],
  },
  {
    id: site.businessUses[1].id,
    role: 'Business teams · Analytics sandbox',
    question: 'How can we test a hypothesis without changing the official figures?',
    usage: 'An analyst wants to compare several versions of her targets with actual sales. She needs to edit her file, share the differences with her team and repeat the exercise without affecting official reports.',
    contribution: 'I designed a separate Snowflake workspace for each team. Analysts can create their own tables there, while the reference data remains read-only.',
    steps: [
      ['From file to results', 'The Streamlit interface guides users through imports and exports orchestrated by Dagster. The analyst can compare targets with actual sales by store and period, then export the variances for her meeting.'],
      ['Keep experiments separate from official data', 'I use Terraform to define schemas and roles for each team. The team’s role grants read access to the sources it needs and limits table creation to its workspace schema. Changing a scenario leaves sales records untouched.'],
      ['Control the cost of experiments', 'I run analyses on dedicated compute that suspends after one minute of inactivity and limits each query to fifteen minutes. That way, an unattended experiment won’t keep using compute indefinitely.'],
    ],
  },
];

export const casesIntro = {
  label: 'Case studies',
  title: 'Four projects, from the *most recent* to the longest-running.',
};

const [safran, oscaro, saintMaclou, auchan] = site.cases;

export const cases: site.CaseStudy[] = [
  {
    ...safran,
    period: 'Since January 2026',
    title: 'All HR pipelines on Snowflake, *with Cortex* in the loop.',
    context: 'As part of a broader move to the cloud, Safran is migrating all HR data pipelines to Snowflake.',
    points: [
      'Data transformation and modeling with dbt Core.',
      'Real-time ingestion and automation with Snowpipe and Tasks.',
      'Generative AI with Snowflake Cortex (Cortex CLI) and Streamlit interfaces.',
      'Governance: warehouse design, role-based access control (RBAC) and secrets management.',
      'Orchestration with Airflow and Cloud Composer; Docker, Kubernetes, Terraform and GitLab CI/CD.',
    ],
    figures: [
      { ...safran.figures[0], suffix: '%', label: 'of HR pipelines migrated to Snowflake' },
      { ...safran.figures[1], label: 'areas managed end to end: ingestion, transformation, orchestration, AI, governance and CI/CD' },
    ],
    visualAlt: 'Diagram: HR data flows through Snowpipe and Tasks, then dbt Core, into Snowflake, which supplies data to Streamlit and Cortex.',
  },
  {
    ...oscaro,
    role: 'Data Engineer, Technical Lead',
    period: 'February – December 2025',
    title: 'A dbt team delivering to *one shared standard*.',
    context: 'I designed, built and optimized data pipelines on Google Cloud. I led a team of dbt and SQL developers, established engineering practices and helped the team adopt them.',
    points: [
      'Data transformation and modeling with dbt Core.',
      'Orchestration with Python DAGs in Airflow and Cloud Composer.',
      'Administration of GCP services: BigQuery, Cloud Storage and IAM.',
      'Docker, Kubernetes, Terraform and GitLab CI/CD.',
    ],
    figures: [
      { ...oscaro.figures[0], label: 'dbt and SQL developers mentored' },
      { ...oscaro.figures[1], suffix: ' months', label: 'on the project' },
    ],
    visualAlt: 'Diagram: dbt lineage from sources to data marts. A failing test is fixed during review before release.',
  },
  {
    ...saintMaclou,
    role: 'Data Engineer, Platform Design',
    period: 'November 2023 – February 2025',
    title: 'A data platform built from scratch *around a data mesh*.',
    context: 'I designed and built the company’s data platform using Snowflake, dbt and Airflow.',
    points: [
      'Data mesh architecture: data domains, autonomous business teams and decentralized governance.',
      'Ingestion with Fivetran pipelines into Snowflake.',
      'Transformation with dbt Core and orchestration with Airflow and Cloud Composer.',
      'Snowflake: warehouses, role-based access control (RBAC), secrets management and Streamlit interfaces.',
      'Docker, Kubernetes, Terraform, GitLab CI/CD and Vault.',
    ],
    figures: [
      { ...saintMaclou.figures[0], suffix: ' months', label: 'from a blank slate to production' },
      { ...saintMaclou.figures[1], label: 'key tools: Fivetran, Snowflake, dbt, Airflow, Terraform, GitLab and Jira' },
    ],
    visualAlt: 'Diagram: four data domains connected to one another and to a shared Snowflake platform.',
  },
  {
    ...auchan,
    role: 'Cloud Data Engineer',
    period: 'June 2020 – October 2023',
    title: 'Business intelligence moves from Teradata and Talend *to Google Cloud*.',
    context: 'I migrated the business intelligence system from Talend and Teradata to Google Cloud Platform.',
    points: [
      'Orchestration with Python DAGs in Airflow and Cloud Composer, including monitoring and handling rejected records.',
      'GCP pipelines: BigQuery, Cloud Storage, Dataflow, Data Fusion and Dataproc.',
      'Data scripting with Python, Bash, SQL and Jinja.',
      'Quality assurance through code reviews, merge requests and continuous integration.',
    ],
    figures: [
      { ...auchan.figures[0], label: 'pipelines migrated' },
      { ...auchan.figures[1], suffix: '%', label: 'in operating costs' },
      { ...auchan.figures[2], suffix: ' months', label: 'on the project' },
    ],
    visualAlt: 'More than 300 pipelines migrated from Teradata and Talend to BigQuery and Airflow. The grid shows the first 300.',
  },
];

export const meshDomains = ['Sales', 'Inventory', 'Customers', 'Finance'];

const { lanes, milestones } = site.parcours;

export const parcours = {
  ...site.parcours,
  label: 'Experience',
  before: {
    ...site.parcours.before,
    title: 'Then',
    text: 'Oracle, Teradata, ODI, Talend, Business Objects. I built and maintained the systems I now help teams migrate.',
  },
  after: {
    ...site.parcours.after,
    title: 'Now',
    text: 'Snowflake, BigQuery, dbt, Airflow, Cortex. The same business needs, on a platform the team can adapt as those needs change.',
  },
  lanes: [
    { ...lanes[0], role: 'Data warehouse' },
    { ...lanes[1], role: 'Analytics' },
    lanes[2],
    lanes[3],
    { ...lanes[4], role: 'Reporting' },
  ],
  milestones: [
    milestones[0],
    { ...milestones[1], client: 'Jules (formerly Happychic)' },
    milestones[2],
    milestones[3],
    { ...milestones[4], note: 'BI Project Manager' },
    { ...milestones[5], note: 'Migration to Google Cloud' },
    { ...milestones[6], note: 'Snowflake platform' },
    { ...milestones[7], note: 'dbt Lead, Google Cloud' },
    milestones[8],
  ],
};

export const stackIntro = {
  label: 'Stack',
  title: 'The tools I use *in production*.',
};

export const stack = [
  { ...site.stack[0], family: 'Cloud & platforms' },
  site.stack[1],
  site.stack[2],
  site.stack[3],
  { ...site.stack[4], family: 'Languages & AI' },
  { ...site.stack[5], family: 'Legacy systems I know well' },
];

export const offersIntro = {
  label: 'Services',
  title: 'Four ways to *work together*.',
};

export const offers = [
  {
    title: 'Data platform migration',
    text: 'From Teradata, Oracle, Talend or ODI to Snowflake or BigQuery. I inventory your pipelines, plan the cutover, migrate in batches and retire the old system.',
    scope: 'From design to day-to-day operations',
  },
  {
    title: 'Modern data platforms',
    text: 'I build new platforms or get existing ones back on track with Fivetran or Airbyte for ingestion, dbt, Airflow or Dagster, Terraform, CI/CD, access control and secrets management.',
    scope: 'Snowflake or Google Cloud',
  },
  {
    title: 'AI for your data',
    text: 'I connect Snowflake Cortex, Streamlit interfaces and MCP servers to governed data and use Claude Code to assist development.',
    scope: 'From prototype to production',
  },
  {
    title: 'Technical audits and leadership',
    text: 'I assess your current setup, establish dbt and SQL standards, review code and help your team build its skills.',
    scope: 'Working alongside your existing team',
  },
];

export const contact = {
  label: 'Contact',
  title: 'Let’s talk about your *platform*.',
  text: 'Tell me what you have today, where you want to go and your deadline. That’s enough to start a conversation.',
  cta: 'Email Djamel',
  linkedinLabel: 'LinkedIn profile',
  legal: `${site.identity.name} works through ${site.identity.company}.`,
};
