import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import portrait from "@/assets/salman-portrait.png.asset.json";

type ProjectFilter = "all" | "real" | "poc";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { type?: ProjectFilter } => {
    const t = search["type"];
    return t === "real" || t === "poc" ? { type: t } : {};
  },
  head: () => ({
    meta: [
      { title: "Mochamad Salman Ramadhan — Data Platform Engineer" },
      {
        name: "description",
        content:
          "Data Platform Engineer in Bandung building fault-tolerant Kubernetes, baremetal and distributed data pipelines for high-volume enterprise operations.",
      },
      { property: "og:title", content: "Mochamad Salman Ramadhan — Data Platform Engineer" },
      {
        property: "og:description",
        content: "Fault-tolerant K8s, baremetal & distributed data pipelines for high-volume enterprise operations. Python, Docker, Kestra, Iceberg, infrastructure, Kubernetes.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: portrait.url },
      { name: "twitter:image", content: portrait.url },
    ],
  }),
  component: Index,
});

const EMAIL = "mochsalmanr.work@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/salman1295/";

const heroTechnologies = ["Kubernetes", "Docker", "Linux", "Python", "SQL", "PostgreSQL", "Kestra", "ClickHouse"];

const nav = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
] as const;

const stats = [
  ["6+", "Years in IT"],
  ["3+", "Years in data platforms"],
  ["15+", "Client projects"],
  ["30%", "Fewer production bugs"],
] as const;

const skills = [
  {
    title: "Infrastructure & Operating Systems",
    items: ["Linux", "Docker", "Kubernetes", "Networking"],
  },
  {
    title: "Programming & Scripting",
    items: ["Python", "Bash", "SQL"],
  },
  {
    title: "Data Infrastructure",
    items: ["PostgreSQL", "ClickHouse", "Apache Kafka", "Apache Iceberg", "Kestra"],
  },
  {
    title: "Platform & DevOps",
    items: ["Container Orchestration", "Deployment", "Monitoring", "Troubleshooting", "Infrastructure Operations"],
  },
];

export const experience = [
  {
    period: "Jul 2022 — Present",
    role: "Data Platform Engineer",
    company: "PT. Tabel Data Informatika · Bandung, Hybrid",
    note: "Primary data platform role; concurrent project-based software engineering assignments are listed separately below.",
    points: [
      "Research technologies and design infrastructure architecture for enterprise data workloads.",
      "Implement and deploy infrastructure across environments, including Kubernetes and Docker workloads.",
      "Operate containerized platforms, monitor production workloads, and troubleshoot infrastructure and processing issues.",
      "Maintain deployed platforms and support client operations and cross-functional data teams.",
      "Develop reliable orchestration workflows, reusable infrastructure configurations, and deployment templates.",
    ],
    technologies: [
      "Kubernetes", "Docker", "Python", "Kestra", "Dask", "Nutanix",
      "Pandas", "Polars", "pgBackRest", "pglogical", "Milvus", "Elasticsearch",
      "OpenAI Agents SDK", "Ollama", "GPU", "Databricks", "S3", "Delta Lake",
      "Data Lake", "Iceberg", "Polaris", "Keycloak", "Trino", "Synmetrix",
    ],
    highlights: [
      "Optimized compute-heavy pipelines with batching, Dask-based distributed processing, and GPU acceleration.",
      "Improved workflow resilience and deployment consistency through retry logic and reusable Kestra templates.",
    ],
  },
  {
    period: "Dec 2021 — Jul 2025",
    role: "Software Engineer (Data & Integration)",
    company: "PT. Tabel Data Informatika · Bandung, Hybrid",
    note: "Project-based assignments; concurrent with the Data Platform Engineer role from July 2022 to July 2025.",
    points: [
      "Refactor enterprise application architecture, state management, and data flows to improve stability and processing efficiency.",
      "Collaborate with QA and product teams on API integrations and releases, and mentor junior developers through code reviews and testing.",
    ],
    technologies: ["Kotlin", "Dart", "Flutter", "Android", "iOS"],
    highlights: [
      "Reduced production maintenance bugs by 30% through legacy codebase refactoring.",
      "Delivered maintenance and feature improvements for BNI Agency and PT. Hasjrat Abadi applications.",
    ],
  },
  {
    period: "Jul 2021 — Dec 2021",
    role: "Software Engineer",
    company: "Lazaros Technology · Bandung, Remote",
    points: [
      "Develop and optimize application architecture, state management, and data integration.",
      "Collaborate on project planning, system architecture, data models, and deployment strategy.",
    ],
    technologies: ["Dart", "Flutter", "Android", "iOS", "Android Studio", "Xcode"],
    highlights: [
      "Managed the end-to-end deployment lifecycle in alignment with platform standards and release practices.",
    ],
  },
  {
    period: "Jan 2021 — Apr 2021",
    role: "Software Developer",
    company: "BTS.id — PT Intersolusi Teknologi Asia · Bandung, Hybrid",
    points: [
      "Develop modular application components and coordinate with backend engineers on API integration and data rendering.",
      "Collaborate remotely to resolve compatibility issues and keep delivery on track.",
    ],
    technologies: ["VueJS 2", "JavaScript", "Angular"],
    highlights: ["Contributed to the development of a currency exchange application."],
  },
  {
    period: "Jul 2020 — Oct 2020",
    role: "Junior Programmer",
    company: "PT. Torche Indonesia · Bandung, Hybrid",
    points: [
      "Migrate and transform enterprise data from SQL Server to MongoDB using automated ETL workflows.",
      "Analyze relational models, restructure NoSQL schemas, validate data, and troubleshoot transformation logic with senior developers.",
    ],
    technologies: ["Talend Open Studio", "SQL Server", "MongoDB", "PHP"],
    highlights: [
      "Supported the Ministry of Finance data migration while preserving 100% data integrity across multiple datasets.",
    ],
  },
  {
    period: "Mar 2020 — Jul 2020",
    role: "Web Developer",
    company: "PT. Torche Indonesia · Bandung, Hybrid",
    points: [
      "Develop modular backend logic, secure CRUD operations, and structured database interactions for enterprise asset tracking.",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "Google Maps API"],
    highlights: ["Contributed to an inventory web application for PT. KAI Indonesia."],
  },
];

type Project = {
  client: string;
  name: string;
  period: string;
  type: "poc" | "real";
  desc: string;
  tags: string[];
};

// Newest first.
const projects: Project[] = [
  { client: "Tempo", name: "Delta Lake on S3 · Databricks · Nutanix", period: "Oct 2026", type: "poc", desc: "End-to-end proof of concept of a Delta Lake lakehouse on S3 with Databricks, running on Nutanix.", tags: ["Delta Lake", "Databricks", "S3", "Nutanix"] },
  { client: "BPJS TK", name: "Kafka Cluster Migration", period: "Oct 2026", type: "poc", desc: "End-to-end move of a Kafka cluster to another cluster while keeping data safe.", tags: ["Data Migration", "Python", "LLM Deployment"] },
  { client: "PT Tabel Data Informatika", name: "Text2SQL AI Chatbot", period: "Sep 2025 — Nov 2025", type: "poc", desc: "Built an end-to-end Text2SQL AI chatbot.", tags: ["OpenAI Agents SDK", "Python", "MCP", "FastAPI", "CopilotKit", "Svelte"] },
  { client: "PT Tabel Data Informatika", name: "E2E Data Migration (Product)", period: "Sep 2025 — Present", type: "real", desc: "Building an end-to-end data migration product, similar to Airbyte.", tags: ["dlt", "Python", "Temporal", "VueJS", "nginx"] },
  { client: "PT Tabel Data Informatika", name: "E2E Metadata Management (Product)", period: "Jun 2025 — Present", type: "real", desc: "Building an end-to-end metadata management product, similar to OpenMetadata.", tags: ["Iceberg", "S3", "PostgreSQL", "Keycloak", "Polaris", "Trino", "VueJS"] },
  { client: "Pegadaian", name: "Database Backup & Restore", period: "Mar 2025", type: "poc", desc: "Proof of concept for automated database backup and restore systems.", tags: ["pgBackRest", "PostgreSQL", "SCSI Disk", "Nutanix"] },
  { client: "Peruri", name: "End-to-End Big Data Pipeline", period: "Jan 2025", type: "real", desc: "Big data pipeline covering a data warehouse, a chatbot agent and data visualization.", tags: ["Kubernetes", "ClickHouse", "Vector DB", "LLM Deployment", "SQL Server"] },
  { client: "KPU", name: "Chatbot for Election Policy Documents", period: "Jun 2024", type: "poc", desc: "End-to-end chatbot over election policy documents, executed as a data migration proof of concept.", tags: ["Docker", "Kubernetes", "Elasticsearch", "Vector DB", "LLM Deployment"] },
  { client: "Kemnaker", name: "Ministry of Manpower Data Migration", period: "Jan 2024 — Apr 2024", type: "real", desc: "Data migration from Alibaba Cloud to on-premise Nutanix.", tags: ["PostgreSQL", "pglogical", "Data Migration"] },
  { client: "SETPRES", name: "Presidential Palace Journalist App", period: "Jun 2023 — Nov 2023", type: "real", desc: "As Co-Project Manager, delivered a dedicated application for Presidential Palace journalists.", tags: ["Laravel", "VueJS", "Kubernetes", "Docker", "GitLab"] },
  { client: "Jasa Raharja", name: "Data Transformation", period: "Mar 2023 — May 2023", type: "real", desc: "Installation, configuration and maintenance of end-to-end data pipelines.", tags: ["Python", "ClickHouse", "Kestra", "Bare Metal", "Kubernetes"] },
  { client: "Internal R&D", name: "Big Data Research", period: "Jul 2022 — Present", type: "poc", desc: "Researched new tools and frameworks, explored big data pipelines and assisted with infrastructure installation.", tags: ["Kubernetes", "Data Lake", "Delta Lake", "Iceberg", "CDC", "Streaming"] },
  { client: "BNI 46", name: "BNI Agency App Features", period: "Mar 2022 — Jul 2022", type: "real", desc: "Bug fixing and feature additions for the BNI Agency mobile app, plus architecture refactoring that cut production bugs by 30%.", tags: ["Kotlin", "Dart", "Flutter", "Android", "iOS"] },
  { client: "PT. Hasjrat Abadi", name: "App Maintenance & New Features", period: "Dec 2021 — Jul 2025", type: "real", desc: "Led architecture refactoring and performance optimization for enterprise apps, reducing production maintenance bugs by 30%.", tags: ["Kotlin", "Dart", "Flutter", "Android", "iOS"] },
  { client: "Bridge Technology Solution", name: "Money Changer App", period: "Jan 2021 — Mar 2021", type: "real", desc: "Developed a currency exchange application.", tags: ["VueJS 2", "JavaScript", "Angular"] },
  { client: "Kemenkeu", name: "SQL Server → MongoDB Transformation", period: "Jul 2020 — Oct 2020", type: "real", desc: "Migrated Ministry of Finance enterprise data from SQL Server to MongoDB with Talend ETL, preserving 100% data integrity.", tags: ["Talend", "SQL Server", "MongoDB", "PHP"] },
  { client: "PT. KAI Indonesia", name: "Inventory Web App", period: "Mar 2020 — Jul 2020", type: "real", desc: "Modular backend logic with secure CRUD operations for enterprise asset tracking.", tags: ["Laravel", "MySQL", "Google Maps API"] },
  { client: "PT. Insan Inspirasi Indonesia", name: "Event Management Website", period: "Jul 2019 — Dec 2019", type: "real", desc: "Developed an event management website for company seminars.", tags: ["PHP", "WordPress"] },
];

const featuredProjectNames = new Set([
  "Delta Lake on S3 · Databricks · Nutanix",
  "Kafka Cluster Migration",
  "Database Backup & Restore",
  "E2E Data Migration (Product)",
]);

function SectionTitle({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-12 flex items-end gap-4">
      <span className="font-mono text-sm text-primary">{n}</span>
      <h2 className="font-display text-6xl leading-none tracking-wide md:text-8xl">{title}</h2>
      <span className="mb-3 hidden h-px flex-1 bg-border md:block" />
    </div>
  );
}

const filters: [ProjectFilter, string][] = [
  ["all", "All"],
  ["real", "Real Project"],
  ["poc", "Proof of Concept"],
];

function Index() {
  const { type } = Route.useSearch();
  const active: ProjectFilter = type ?? "all";
  const navigate = useNavigate({ from: "/" });
  const shown = active === "all" ? projects : projects.filter((p) => p.type === active);
  const count = (f: ProjectFilter) => (f === "all" ? projects.length : projects.filter((p) => p.type === f).length);

  // A section hash left in the address (e.g. an old #projects link) or a reload that
  // restores the old position makes the page open mid-page, so every visit starts at the top.
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="grain min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-3xl tracking-wider">
            Salman<span className="text-primary">.</span>
          </a>
          <nav className="hidden gap-8 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary">
                {label}
              </a>
            ))}
          </nav>
          <a href={`mailto:${EMAIL}`} className="bg-primary px-4 py-2 font-mono text-xs uppercase tracking-widest text-primary-foreground">
            Hire me
          </a>
        </div>
      </header>

      <main>
        <section id="top" className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-32 md:grid-cols-[1.2fr_1fr] md:pt-40">
          <div className="relative z-10">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-primary">
              — Bandung, Indonesia · Open to work
            </p>
            <h1 className="font-display text-6xl leading-[0.85] sm:text-7xl md:text-[7rem] lg:text-[8rem]">
              Mochamad
              <br />
              <span className="text-stroke">Salman</span>
              <br />
              Ramadhan
            </h1>
            <p className="mt-6 text-2xl font-semibold leading-snug text-foreground">
              Data Platform Engineer
            </p>
            <p className="mt-3 text-base font-medium leading-relaxed text-foreground sm:text-lg">
              Infrastructure · DevOps · Distributed Data Systems
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I specialize in designing, implementing, and operating enterprise data infrastructure and containerized platforms, covering the complete lifecycle from architecture and deployment to production monitoring and maintenance.
            </p>
            <ul aria-label="Key technologies" className="mt-5 flex flex-wrap gap-2">
              {heroTechnologies.map((technology) => (
                <li key={technology} className="rounded px-2.5 py-1 font-mono text-xs text-secondary-foreground bg-secondary">
                  {technology}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="bg-primary px-6 py-3 font-mono text-sm uppercase tracking-widest text-primary-foreground transition-transform hover:-translate-y-0.5">
                See my work
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="border border-foreground px-6 py-3 font-mono text-sm uppercase tracking-widest transition-colors hover:border-primary hover:text-primary">
                LinkedIn ↗
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-primary" />
            <img
              src={portrait.url}
              alt="Portrait of Mochamad Salman Ramadhan"
              width={443}
              height={369}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full object-cover grayscale contrast-125"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary px-5 py-3 font-display text-2xl tracking-wider text-primary-foreground">
              6+ Years
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl border-t border-border px-6 py-28">
          <SectionTitle n="01" title="About" />
          <div className="grid items-start gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm a Data Platform Engineer with a background in software development, infrastructure engineering, and DevOps. Throughout my career, I've transitioned across different engineering disciplines, developing a broad understanding of how applications, infrastructure, and data platforms work together.
              </p>
              <p>
                My current focus is enterprise data infrastructure and platform operations. I work across the engineering lifecycle, from researching technologies and designing architecture to implementing infrastructure, monitoring production workloads, troubleshooting incidents, and maintaining deployed systems.
              </p>
              <p>
                I enjoy solving infrastructure challenges, building reliable systems, and continuously improving the way engineering platforms are designed, deployed, and operated.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px bg-border">
              {stats.map(([v, l]) => (
                <div key={l} className="bg-card p-6">
                  <div className="font-display text-5xl text-primary">{v}</div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="core-expertise" className="border-t border-border py-28">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle n="02" title="Core Expertise" />
            <ul className="grid gap-x-12 gap-y-8 text-base leading-relaxed text-muted-foreground md:grid-cols-2">
              <li className="border-t border-border pt-6">
                <h3 className="mb-3 font-display text-3xl text-foreground">Infrastructure Engineering</h3>
                <p>Designing and implementing infrastructure environments to support enterprise applications and data workloads.</p>
              </li>
              <li className="border-t border-border pt-6">
                <h3 className="mb-3 font-display text-3xl text-foreground">Container Orchestration</h3>
                <p>Deploying and managing containerized workloads using Docker and Kubernetes.</p>
              </li>
              <li className="border-t border-border pt-6">
                <h3 className="mb-3 font-display text-3xl text-foreground">Production Operations</h3>
                <p>Monitoring infrastructure, troubleshooting production incidents, and maintaining platform availability.</p>
              </li>
              <li className="border-t border-border pt-6">
                <h3 className="mb-3 font-display text-3xl text-foreground">Data Platform Engineering</h3>
                <p>Implementing and maintaining data infrastructure, orchestration workflows, and distributed data processing environments.</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="skills" className="border-t border-border bg-card/40 py-28">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle n="03" title="Skills" />
            <div className="grid gap-px bg-border sm:grid-cols-2">
              {skills.map((s, i) => (
                <div key={s.title} className="group bg-background p-8 transition-colors hover:bg-card">
                  <div className="font-mono text-xs text-primary">0{i + 1}</div>
                  <h3 className="mt-3 font-display text-3xl tracking-wide">{s.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {s.items.map((it) => (
                      <li key={it}>— {it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
          <SectionTitle n="04" title="Experience" />
          <div className="divide-y divide-border border-y border-border">
            {experience.map((e) => (
              <article key={e.role + e.period} className="py-8">
                <h3 className="font-display text-3xl tracking-wide md:text-4xl">{e.role}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.company}</p>
                <p className="mt-3 font-mono text-xs uppercase tracking-widest text-primary">{e.period}</p>
                {"note" in e && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{e.note}</p>}
                <div className="mt-6 grid gap-8 md:grid-cols-[1.3fr_1fr]">
                  <div>
                    <h4 className="font-mono text-xs uppercase text-foreground">Main responsibilities</h4>
                    <ul className="mt-3 space-y-2 text-muted-foreground">
                      {e.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden="true" className="text-primary">▸</span>
                          <span className="min-w-0">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    {e.technologies.length > 0 && (
                      <div>
                        <h4 className="font-mono text-xs uppercase text-foreground">Technologies</h4>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {e.technologies.map((technology) => (
                            <li key={technology} className="rounded bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground">{technology}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <h4 className="mt-6 font-mono text-xs uppercase text-foreground">Selected achievements &amp; projects</h4>
                    <ul className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                      {e.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="border border-border p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-primary">Education</div>
              <p className="mt-3">B.Sc. Computer Science — Institut Digital Ekonomi LPKIA <span className="text-muted-foreground">· 2018–2022 · GPA 3.85</span></p>
              <p className="mt-2">B.A. English — Padjadjaran University <span className="text-muted-foreground">· 2013–2017</span></p>
            </div>
            <div className="border border-border p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-primary">Certifications</div>
              <p className="mt-3">Nutanix Certified Associate 6</p>
              <p className="mt-2">EF SET English — C1 Advanced</p>
              <p className="mt-2 text-muted-foreground">DataCamp ML · Dicoding DevOps</p>
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-border bg-card/40 py-28">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle n="05" title="Projects" />
            <div className="-mt-6 mb-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <span className="flex items-center gap-2"><span className="h-3 w-3 bg-primary" /> Real project — delivered to client</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 border border-primary" /> Proof of concept</span>
            </div>
            <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-3">
              {filters.map(([f, label]) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active === f}
                  onClick={() =>
                    navigate({ search: f === "all" ? {} : { type: f }, resetScroll: false, replace: true })
                  }
                  className={
                    active === f
                      ? "bg-primary px-4 py-2 font-mono text-xs uppercase tracking-widest text-primary-foreground"
                      : "border border-border px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  }
                >
                  {label} ({count(f)})
                </button>
              ))}
            </div>
            <h3 className="mb-6 font-display text-4xl">Featured Engineering Projects</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {shown.filter((p) => featuredProjectNames.has(p.name)).map((p) => (
                <article key={p.name} className="group relative flex flex-col border border-border bg-background p-8 transition-all hover:-translate-y-1 hover:border-primary">
                  <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest">
                    <span className="min-w-0 truncate text-primary">{p.client}</span>
                    <span className="shrink-0 text-muted-foreground">{p.period}</span>
                  </div>
                  <span
                    className={
                      p.type === "real"
                        ? "mt-5 self-start bg-primary px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-primary-foreground"
                        : "mt-5 self-start border border-primary px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-primary"
                    }
                  >
                    {p.type === "real" ? "Real project" : "Proof of concept"}
                  </span>
                  <h3 className="mt-4 font-display text-4xl leading-none tracking-wide">{p.client === "Tempo" ? "Enterprise Data Lake" : p.name === "E2E Data Migration (Product)" ? "Data Migration Platform" : p.name}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            {shown.filter((p) => !featuredProjectNames.has(p.name)).length > 0 && (
              <details key={active} className="mt-12 border-y border-border">
                <summary className="cursor-pointer py-6 font-display text-3xl text-foreground marker:text-primary">
                  Other Projects <span className="ml-3 font-mono text-sm text-muted-foreground">({shown.filter((p) => !featuredProjectNames.has(p.name)).length})</span>
                </summary>
                <div className="divide-y divide-border">
                  {shown.filter((p) => !featuredProjectNames.has(p.name)).map((p) => (
                    <article key={p.name} className="grid gap-4 py-6 md:grid-cols-[180px_1fr]">
                      <div className="font-mono text-xs leading-relaxed text-muted-foreground">
                        <p>{p.period}</p>
                        <p className="mt-2 text-primary">{p.type === "real" ? "Real project" : "Proof of concept"}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-primary">{p.client}</p>
                        <h4 className="mt-2 font-display text-2xl">{p.name}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {p.tags.map((tag) => <span key={tag} className="bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground">{tag}</span>)}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </details>
            )}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-32 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">06 — Contact</p>
          <h2 className="mt-6 font-display text-6xl leading-[0.9] md:text-[8rem]">
            Let's build <span className="text-stroke">something</span> solid.
          </h2>
          <a href={`mailto:${EMAIL}`} className="mt-12 inline-block break-all border-b-2 border-primary pb-1 text-xl transition-colors hover:text-primary md:text-3xl">
            {EMAIL}
          </a>
          <div className="mt-10 flex flex-wrap justify-center gap-8 font-mono text-sm uppercase tracking-widest text-muted-foreground">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn ↗</a>
            <a href="tel:+6281224771612" className="hover:text-primary">+62 812 2477 1612</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
        © {new Date().getFullYear()} Mochamad Salman Ramadhan · Bandung
      </footer>
    </div>
  );
}
