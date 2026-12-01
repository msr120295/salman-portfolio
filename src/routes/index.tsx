import { useEffect, useState } from "react";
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
        content: "Fault-tolerant K8s, baremetal & distributed data pipelines for high-volume enterprise operations. Python, Docker, Kestra, Apache Iceberg, AI infra.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "mochsalmanr.work@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/salman1295/";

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

const ticker = [
  "Python",
  "Kubernetes",
  "Docker",
  "Kestra",
  "Apache Iceberg",
  "Dask",
  "Delta Lake",
  "PostgreSQL",
  "S3",
  "AI Infra",
  "GPU",
  "Nutanix",
];

const skills = [
  {
    title: "Data Engineering",
    items: ["ETL / ELT pipelines", "Dask distributed processing", "Kestra orchestration", "Data migration"],
  },
  {
    title: "Cloud-Native",
    items: ["Kubernetes", "Docker", "Nutanix virtualization", "On-prem cloud"],
  },
  {
    title: "Languages & Core",
    items: ["Python", "SQL", "Bash", "Linux (Ubuntu / Rocky)"],
  },
  {
    title: "Storage",
    items: ["PostgreSQL · MySQL · SQL Server", "MongoDB", "S3", "Kafka · Delta Lake"],
  },
  {
    title: "High-Performance",
    items: ["GPU acceleration", "Batching strategies", "Performance tuning", "LLM deployment"],
  },
  {
    title: "Platform & DevOps",
    items: ["Git / GitHub", "Reusable infra templates", "Monitoring & debugging", "Technical training"],
  },
];

const experience = [
  {
    period: "Jul 2022 — Present",
    role: "Data Platform Engineer",
    company: "PT. Tabel Data Informatika · Bandung, Hybrid",
    points: [
      "Architected and maintained high-availability big data infrastructure utilizing Kubernetes, Docker, and Python, serving as the technical foundation for cross-functional data operations.",
      "Optimized compute-heavy workloads and significantly reduced pipeline execution times by implementing batching strategies, Dask-based distributed processing, and GPU acceleration.",
      "Engineered reliable workflow orchestration by optimizing Kestra, refining retry logic, and standardizing reusable templates across the organization.",
      "Acted as the core technical unblocker for Data Scientists, Analysts, and DBAs by providing architectural guidance, code reviews, and performance tuning for complex data models.",
      "Increased deployment consistency and system resilience across multiple environments by establishing scalable infrastructure configurations.",
    ],
  },
  {
    period: "Dec 2021 — Present (Project-based)",
    role: "Software Engineer (Data & Integration)",
    company: "PT. Tabel Data Informatika · Bandung, Hybrid",
    points: [
      "Led architecture refactoring and performance optimization for enterprise applications, significantly improving system stability and processing efficiency.",
      "Refactored legacy codebases to implement modern state management and scalable data flow patterns, reducing production maintenance bugs by 30%.",
      "Collaborated cross-functionally with QA and product teams to ensure high-performance data delivery and seamless API integrations.",
      "Mentored junior developers and enforced engineering best practices, including rigorous code reviews and automated test coverage.",
    ],
  },
  {
    period: "Jul 2021 — Dec 2021",
    role: "Software Engineer",
    company: "Lazaros Technology · Bandung, Remote",
    points: [
      "Developed and optimized application architecture, focusing on efficient state management and seamless data integration.",
      "Directed project planning and collaborated with team members to define system architecture, data models, and deployment strategies.",
      "Managed the end-to-end deployment lifecycle, aligning releases with strict platform standards and best practices.",
    ],
  },
  {
    period: "Jan 2021 — Apr 2021",
    role: "Software Developer",
    company: "BTS.id — PT Intersolusi Teknologi Asia · Bandung, Hybrid",
    points: [
      "Contributed to the development of a dynamic enterprise application by designing modular, component-based architectures.",
      "Coordinated closely with backend engineering teams to ensure seamless API integration, efficient data rendering, and optimal system compatibility.",
      "Fostered clear communication and collaborative problem-solving in a fully remote environment to maintain project velocity.",
    ],
  },
  {
    period: "Jul 2020 — Oct 2020",
    role: "Junior Programmer",
    company: "PT. Torche Indonesia · Bandung, Hybrid",
    points: [
      "Assisted in the migration and transformation of enterprise data from Microsoft SQL Server to MongoDB as part of a system modernization project.",
      "Utilized Talend Open Studio to automate ETL workflows, ensuring clean data transfers and preserving 100% data integrity across multiple datasets.",
      "Supported database restructuring efforts by analyzing relational data models and converting them into NoSQL-compatible schemas.",
      "Conducted data validation and integrity checks, minimizing errors during transition and improving post-migration query performance.",
      "Collaborated with senior developers to troubleshoot and resolve transformation logic issues, accelerating migration timelines.",
    ],
  },
  {
    period: "Mar 2020 — Jul 2020",
    role: "Web Developer",
    company: "PT. Torche Indonesia · Bandung, Hybrid",
    points: [
      "Developed modular backend logic using PHP frameworks, enabling secure CRUD operations and structured database interactions for enterprise asset tracking.",
    ],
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
  { client: "Tempo", name: "Delta Lake on S3 · Databricks · Nutanix", period: "Oct 2026", type: "poc", desc: "Evaluated a Delta Lake lakehouse on S3-compatible storage running on Nutanix infrastructure, integrated with Databricks.", tags: ["Delta Lake", "S3", "Databricks", "Nutanix"] },
  { client: "BPJS TK", name: "Kafka Cluster Migration", period: "Oct 2026", type: "poc", desc: "End-to-end move of a Kafka cluster to another cluster while keeping data safe.", tags: ["Kafka", "Python", "Data Migration"] },
  { client: "Pegadaian", name: "Database Backup & Restore", period: "Mar 2025", type: "poc", desc: "Proof of concept for automated database backup and restore systems.", tags: ["pgBackRest", "PostgreSQL", "SCSI Disk"] },
  { client: "Peruri", name: "End-to-End Big Data Pipeline", period: "Jan 2025", type: "real", desc: "Big data pipeline covering a data warehouse, a chatbot agent and data migration.", tags: ["Kubernetes", "Vector DB", "LLM", "Python"] },
  { client: "KPU", name: "Big Data Pipeline & Chatbot", period: "Jun 2024 — Dec 2024", type: "real", desc: "Built a big data pipeline and integrated an automated chatbot for the General Elections Commission.", tags: ["Docker", "Kubernetes", "Elasticsearch", "LLM"] },
  { client: "KPU", name: "Chatbot for Election Policy Documents", period: "Jun 2024", type: "poc", desc: "Executed a data migration proof of concept for an end-to-end chatbot over election policy documents.", tags: ["Docker", "Kubernetes", "Elasticsearch", "LLM"] },
  { client: "Kemnaker", name: "Ministry of Manpower Data Migration", period: "Jan 2024 — Apr 2024", type: "real", desc: "Migrated data from Alibaba Cloud to on-premise Nutanix infrastructure.", tags: ["PostgreSQL", "pglogical", "Nutanix"] },
  { client: "SETPRES", name: "Presidential Palace Journalist App", period: "Jun 2023 — Nov 2023", type: "real", desc: "Developed a dedicated application for Presidential Palace journalists.", tags: ["Laravel", "VueJS", "Kubernetes", "Docker"] },
  { client: "Internal R&D", name: "Big Data Research", period: "Jul 2022 — Present", type: "poc", desc: "Research on new tools and frameworks, exploring big data pipelines, orchestration and migration.", tags: ["Python", "Kubernetes", "Orchestration"] },
  { client: "BNI 46", name: "BNI Agency App Features", period: "Mar 2022 — Jul 2022", type: "real", desc: "Bug fixing and feature additions for the BNI Agency mobile application.", tags: ["Kotlin", "Dart", "Flutter"] },
  { client: "PT. Hasjrat Abadi", name: "App Maintenance & New Features", period: "Dec 2021 — Jul 2025", type: "real", desc: "Led architecture refactoring and performance optimization for the company's enterprise apps.", tags: ["Kotlin", "Dart", "Flutter"] },
  { client: "Money Changer", name: "Currency Exchange App", period: "Jan 2021 — Mar 2021", type: "real", desc: "Developed a currency exchange application.", tags: ["VueJS 2", "JavaScript"] },
  { client: "Kemenkeu", name: "SQL Server → MongoDB Transformation", period: "Jul 2020 — Oct 2020", type: "real", desc: "Migrated Ministry of Finance enterprise data from SQL Server to MongoDB with automated ETL.", tags: ["Talend", "SQL Server", "MongoDB"] },
  { client: "PT. KAI Indonesia", name: "Inventory Web App", period: "Mar 2020 — Jul 2020", type: "real", desc: "Built secure CRUD backend logic for enterprise asset tracking.", tags: ["Laravel", "MySQL", "Google Maps API"] },
  { client: "Company Event", name: "Event Management Website", period: "Jul 2019 — Dec 2019", type: "real", desc: "Developed an event management website for company seminars.", tags: ["PHP", "WordPress"] },
];

function SectionTitle({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-12 flex items-end gap-4">
      <span className="font-mono text-sm text-primary">{n}</span>
      <h2 className="font-display text-6xl leading-none tracking-wide md:text-8xl">{title}</h2>
      <span className="mb-3 hidden h-px flex-1 bg-border md:block" />
    </div>
  );
}

const arrowCls =
  "grid size-10 shrink-0 place-items-center border border-primary-foreground/40 font-mono text-lg transition-colors hover:border-primary-foreground hover:bg-primary-foreground hover:text-primary";

function SkillCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = ticker.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((p) => (p + 1) % total), 2200);
    return () => clearInterval(id);
  }, [paused, total]);

  const step = (dir: number) => setIndex((p) => (p + dir + total) % total);

  return (
    <div
      className="border-y border-border bg-primary py-6 text-primary-foreground"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6">
        <button type="button" onClick={() => step(-1)} aria-label="Previous skill" className={arrowCls}>
          ←
        </button>
        <div className="relative flex-1 overflow-hidden" aria-roledescription="carousel" aria-label="Tech stack">
          <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {ticker.map((t) => (
              <div
                key={t}
                className="flex min-w-full shrink-0 items-center justify-center gap-4 font-display text-4xl tracking-wider md:text-6xl"
              >
                <span>{t}</span>
                <span aria-hidden className="text-xl opacity-60 md:text-2xl">
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Next skill" className={arrowCls}>
          →
        </button>
      </div>
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-center gap-4 px-6">
        <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
          {String(index + 1).padStart(2, "0")} / {total}
        </span>
        <div className="flex items-center gap-1.5">
          {ticker.map((t, k) => (
            <button
              key={t}
              type="button"
              onClick={() => setIndex(k)}
              aria-label={`Show ${t}`}
              aria-current={k === index}
              className={`h-2 transition-all ${k === index ? "w-6 bg-primary-foreground" : "w-2 bg-primary-foreground/30 hover:bg-primary-foreground/60"}`}
            />
          ))}
        </div>
      </div>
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
              — Bandung, Indonesia · Available for projects
            </p>
            <h1 className="font-display text-7xl leading-[0.85] md:text-[9rem]">
              Mochamad
              <br />
              <span className="text-stroke">Salman</span>
              <br />
              Ramadhan
            </h1>
            <div className="mt-8 max-w-xl border-l-2 border-primary pl-5">
              <p className="font-display text-4xl leading-none tracking-wide">Data Platform Engineer</p>
              <p className="mt-3 text-lg leading-snug text-muted-foreground">
                Building Fault-Tolerant K8s, Baremetal &amp; Distributed Data Pipelines for High-Volume Enterprise
                Operations
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Python • Docker • Kestra • Apache Iceberg • AI Infra
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Technical Speaker
              </p>
            </div>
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

        <SkillCarousel />

        <section id="about" className="mx-auto max-w-6xl px-6 py-28">
          <SectionTitle n="01" title="About" />
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                I design the foundational architectures that keep data systems <span className="text-foreground">scalable, resilient and aligned with business needs</span>. With over 6 years in IT and 3+ focused on complex data infrastructure, I build cloud-native, containerized platforms that let Data Scientists, Analysts and DBAs work without friction.
              </p>
              <p>
                Across government, banking and media clients, I've modernized legacy data platforms into future-proof infrastructure — and I love sharing what I learn through public speaking and technical training on orchestration and platform engineering.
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

        <section id="skills" className="border-t border-border bg-card/40 py-28">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle n="02" title="Skills" />
            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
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
          <SectionTitle n="03" title="Experience" />
          <div className="divide-y divide-border border-y border-border">
            {experience.map((e) => (
              <div key={e.role + e.period} className="grid gap-4 py-8 md:grid-cols-[200px_1fr]">
                <div className="font-mono text-xs uppercase tracking-widest text-primary">{e.period}</div>
                <div>
                  <h3 className="font-display text-3xl tracking-wide md:text-4xl">{e.role}</h3>
                  <p className="text-sm text-muted-foreground">{e.company}</p>
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="text-primary">▸</span>
                        <span className="min-w-0">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
            <SectionTitle n="04" title="Projects" />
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
                    navigate({ search: f === "all" ? {} : { type: f }, hash: "projects", resetScroll: false, replace: true })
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
            <div className="grid gap-6 md:grid-cols-2">
              {shown.map((p) => (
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
                  <h3 className="mt-4 font-display text-4xl leading-none tracking-wide">{p.name}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-32 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">05 — Contact</p>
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
