import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/salman-portrait.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mochamad Salman Ramadhan — Data Platform Engineer" },
      {
        name: "description",
        content:
          "Data Platform Engineer in Bandung building scalable big data infrastructure with Python, Kubernetes, Docker and Kestra.",
      },
      { property: "og:title", content: "Mochamad Salman Ramadhan — Data Platform Engineer" },
      {
        property: "og:description",
        content: "Scalable big data infrastructure, orchestration and distributed systems. 6+ years in IT.",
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
    items: ["PostgreSQL · MySQL · SQL Server", "MongoDB", "MinIO / S3", "Kafka · Delta Lake"],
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
    company: "PT. Tabel Data Informatika",
    points: [
      "Architected high-availability big data infrastructure on Kubernetes, Docker and Python.",
      "Cut pipeline execution times with batching, Dask-based processing and GPU acceleration.",
      "Standardized Kestra orchestration with refined retry logic and reusable templates.",
      "Technical unblocker for Data Scientists, Analysts and DBAs.",
    ],
  },
  {
    period: "Dec 2021 — Jul 2025",
    role: "Software Engineer (Data & Integration)",
    company: "PT. Tabel Data Informatika",
    points: [
      "Led architecture refactoring and performance optimization for enterprise apps.",
      "Reduced production maintenance bugs by 30% with scalable data flow patterns.",
      "Mentored junior developers and enforced code review and test coverage.",
    ],
  },
  {
    period: "Jul 2021 — Dec 2021",
    role: "Software Engineer",
    company: "Lazaros Technology",
    points: ["Defined system architecture, data models and deployment strategies end to end."],
  },
  {
    period: "Jan 2021 — Apr 2021",
    role: "Software Developer",
    company: "BTS.id — PT Intersolusi Teknologi Asia",
    points: ["Built modular, component-based enterprise application with seamless API integration."],
  },
  {
    period: "Mar 2020 — Oct 2020",
    role: "Junior Programmer · Web Developer",
    company: "PT. Torche Indonesia",
    points: ["Migrated enterprise data from SQL Server to MongoDB with Talend, keeping 100% data integrity."],
  },
];

const projects = [
  { client: "Tempo", name: "Delta Lake on S3 · Databricks · Nutanix", tags: ["Delta Lake", "S3", "R&D"], year: "2026" },
  { client: "BPJS TK", name: "Kafka Cluster Migration", tags: ["Kafka", "Python", "Migration"], year: "2026" },
  { client: "Pegadaian", name: "Database Backup & Restore", tags: ["pgBackRest", "PostgreSQL"], year: "2025" },
  { client: "Peruri", name: "End-to-End Big Data Pipeline", tags: ["Kubernetes", "Vector DB", "LLM"], year: "2025" },
  { client: "KPU", name: "Big Data Pipeline & Election Policy Chatbot", tags: ["Elasticsearch", "LLM", "Docker"], year: "2024" },
  { client: "Kemnaker", name: "Ministry of Manpower Database Replication", tags: ["PostgreSQL", "pglogical"], year: "2024" },
  { client: "SETPRES", name: "Presidential Secretariat Platform", tags: ["Laravel", "VueJS", "Kubernetes"], year: "2023" },
  { client: "Kemenkeu", name: "SQL Server → MongoDB Transformation", tags: ["Talend", "MongoDB"], year: "2020" },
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

function Index() {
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
            <p className="mt-8 max-w-md text-lg text-muted-foreground">
              Data Platform Engineer architecting scalable big data infrastructure, orchestration and distributed systems.
            </p>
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

        <div className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground">
          <div className="flex gap-10 whitespace-nowrap font-display text-3xl tracking-wider">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ["Python", "Kubernetes", "Docker", "Kestra", "Dask", "Kafka", "PostgreSQL", "MinIO", "GPU", "Nutanix"].map((t) => (
                <span key={`${k}-${t}`}>{t} ✦</span>
              )),
            )}
          </div>
        </div>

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
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => (
                <article key={p.name} className="group relative border border-border bg-background p-8 transition-all hover:-translate-y-1 hover:border-primary">
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                    <span className="text-primary">{p.client}</span>
                    <span className="text-muted-foreground">{p.year}</span>
                  </div>
                  <h3 className="mt-6 font-display text-4xl leading-none tracking-wide">{p.name}</h3>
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
