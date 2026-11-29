import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import {
  awards,
  capaikara,
  clients,
  education,
  experience,
  languages,
  principles,
  products,
  profile,
  sideProjects,
  skills,
  stats,
  telaahIlmu,
  type CaseStudy,
} from "@/content/site";
import { ContactBlock, Footer, Header, Pipeline, SectionHead, StatusBadge } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <Products />
        <Clients />
        <Principles />
        <Experience />
        <Skills />
        <SideProjects />
        <Background />
        <ContactBlock />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="wrap relative grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:pb-24 lg:pt-28">
        <div className="min-w-0">
          <p className="rise chip mb-7 max-w-full whitespace-normal border-line-strong bg-elev py-2 text-[0.75rem] leading-snug">
            <span className="dot-live" aria-hidden /> {profile.availability}
          </p>
          <h1 className="rise rise-1 text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            I build LLM products that{" "}
            <span className="font-serif font-normal italic text-accent">cite their sources</span> and know what
            they cost.
          </h1>
          <p className="rise rise-2 mt-7 max-w-2xl text-lg leading-relaxed text-ink-2 text-pretty">
            {profile.name}, AI engineer and co-founder of Capaikara. I design RAG pipelines grounded in real
            documents, agents with tool calling and structured output, and eval suites that gate every prompt
            change. Shipped for tax, healthcare and education, plus MLOps pipelines for Pertamina at the ITB AI
            Center.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
            <Link href="#products" className="btn btn-primary">
              See the work <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href={`mailto:${profile.email}`} className="btn">
              <Mail className="size-4" aria-hidden /> Email me
            </a>
            <a href={profile.cv} className="btn" download>
              <Download className="size-4" aria-hidden /> CV (PDF)
            </a>
          </div>
        </div>

        <aside className="rise rise-4 card min-w-0 overflow-hidden" aria-label="At a glance">
          <div className="flex items-center gap-4 border-b border-line p-5">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-sunk">
              <Image
                src="/images/hero-portrait.jpg"
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="64px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <p className="font-medium">{profile.name}</p>
              <p className="text-sm text-muted">{profile.role} · Co-founder, Capaikara</p>
            </div>
          </div>
          <dl className="divide-y divide-line text-sm">
            {[
              ["Focus", "RAG, agents, evals, LLMOps"],
              ["Shipping", "Paham Pajak (live), Piawai Guru (paid)"],
              ["Clients", "Seha, Hagia, GSI"],
              ["Based in", profile.location],
              ["Works in", "Indonesian, English"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3">
                <dt className="font-mono text-[0.72rem] uppercase tracking-wider text-muted">{k}</dt>
                <dd className="text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section aria-label="Highlights" className="border-y border-line bg-elev">
      <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-7 sm:py-9 ${i % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${
              i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""
            } ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block text-4xl font-semibold tracking-tight sm:text-5xl">{s.value}</span>
              <span className="mt-2 block max-w-[14rem] text-sm text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Products() {
  const [lead, ...rest] = products;
  return (
    <section className="wrap py-20 sm:py-28">
      <SectionHead
        id="products"
        index="01"
        eyebrow={capaikara.name}
        title={
          <>
            Products I build and run as <span className="font-serif font-normal italic">co-founder</span>
          </>
        }
        lead={capaikara.blurb}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <ProductFeature study={lead} />
        <div className="grid gap-5">
          {rest.map((p) => (
            <ProductCard key={p.slug} study={p} />
          ))}
          <div className="card flex flex-col justify-between gap-3 border-dashed bg-transparent p-6 shadow-none sm:flex-row sm:items-center">
            <div>
              <p className="font-medium">{telaahIlmu.name}</p>
              <p className="text-sm text-muted">{telaahIlmu.oneLiner}</p>
            </div>
            <StatusBadge status={telaahIlmu.status} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductFeature({ study }: { study: CaseStudy }) {
  const img = study.images?.[0];
  return (
    <Link href={`/work/${study.slug}`} className="card group flex flex-col overflow-hidden transition hover:border-line-strong">
      {img && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-sunk">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={study.status} />
          <span className="chip">{study.period}</span>
        </div>
        <h3 className="text-2xl font-semibold tracking-tight">{study.name}</h3>
        <p className="leading-relaxed text-ink-2">{study.oneLiner}</p>
        {study.pipeline && (
          <div className="rounded-xl border border-line bg-sunk/60 p-4">
            <p className="eyebrow mb-3">How it answers</p>
            <Pipeline steps={study.pipeline} compact />
          </div>
        )}
        <CardFooter study={study} />
      </div>
    </Link>
  );
}

function ProductCard({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/work/${study.slug}`} className="card group flex flex-col gap-4 p-6 transition hover:border-line-strong sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={study.status} />
      </div>
      <h3 className="text-xl font-semibold tracking-tight">{study.name}</h3>
      <p className="leading-relaxed text-ink-2">{study.oneLiner}</p>
      <ul className="grid gap-1.5 text-sm text-ink-2">
        {study.highlights.slice(0, 2).map((h) => (
          <li key={h.title} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>
              <span className="font-medium text-ink">{h.title}.</span> {h.body}
            </span>
          </li>
        ))}
      </ul>
      <CardFooter study={study} />
    </Link>
  );
}

function CardFooter({ study }: { study: CaseStudy }) {
  return (
    <div className="mt-auto flex items-end justify-between gap-4 pt-2">
      <div className="flex flex-wrap gap-1.5">
        {study.stack.slice(0, 4).map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong transition group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
        <ArrowUpRight className="size-4" aria-hidden />
        <span className="sr-only">Read the {study.name} case study</span>
      </span>
    </div>
  );
}

function Clients() {
  return (
    <section className="border-y border-line bg-elev py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          id="clients"
          index="02"
          eyebrow="Client work"
          title="Platforms delivered on fixed-term contracts"
          lead="Real clients, real data, real deadlines. Each was scoped, built, tested and handed over within the contract."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {clients.map((c) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className="group flex flex-col gap-4 rounded-[18px] border border-line bg-bg p-6 transition hover:border-line-strong"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">{c.period}</p>
                <ArrowUpRight className="size-4 text-muted transition group-hover:text-accent" aria-hidden />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{c.org}</h3>
                <p className="mt-1 text-sm text-muted">{c.role}</p>
              </div>
              <p className="leading-relaxed text-ink-2">{c.oneLiner}</p>
              <ul className="grid gap-1.5 text-sm text-ink-2">
                {c.highlights.slice(0, 3).map((h) => (
                  <li key={h.title} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {h.title}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {c.stack.slice(0, 4).map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="wrap py-20 sm:py-28">
      <SectionHead
        index="03"
        eyebrow="How I build"
        title="Four rules I hold every AI system to"
        lead="The same habits run through every project on this page, from a tax assistant to a clinical chatbot."
      />
      <div className="grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2">
        {principles.map((p, i) => (
          <div key={p.title} className="bg-bg p-6 sm:p-8">
            <p className="font-mono text-sm text-accent">0{i + 1}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="border-y border-line bg-elev py-20 sm:py-28">
      <div className="wrap">
        <SectionHead id="experience" index="04" eyebrow="Experience" title="Where I have worked" />
        <ol className="grid">
          {experience.map((r) => (
            <li key={r.org + r.period} className="grid gap-2 border-t border-line py-6 first:border-t-0 first:pt-0 md:grid-cols-[10rem_1fr] md:gap-8">
              <div>
                <p className="font-mono text-[0.78rem] text-muted">{r.period}</p>
                <p className="text-sm text-muted">{r.place}</p>
              </div>
              <div>
                <h3 className="font-semibold tracking-tight">
                  {r.role} <span className="font-normal text-muted">at</span> {r.org}
                </h3>
                <ul className="mt-2 grid gap-1.5 text-ink-2">
                  {r.points.map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="wrap py-20 sm:py-28">
      <SectionHead id="skills" index="05" eyebrow="Skills" title="Toolbox" />
      <div className="grid gap-x-10 gap-y-8 md:ml-[12rem] md:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group}>
            <h3 className="eyebrow mb-3 text-ink">{g.group}</h3>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SideProjects() {
  return (
    <section className="border-y border-line bg-elev py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          id="more"
          index="06"
          eyebrow="More work"
          title="Side products, research and experiments"
          lead="Smaller builds and ML work. Public repositories are linked; the rest are private."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sideProjects.map((p) => {
            const body = (
              <>
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow">{p.kind}</p>
                  {p.href ? (
                    <ArrowUpRight className="size-4 text-muted transition group-hover:text-accent" aria-hidden />
                  ) : (
                    <span className="font-mono text-[0.68rem] text-muted">private</span>
                  )}
                </div>
                <h3 className="font-semibold tracking-tight">{p.name}</h3>
                <p className="text-sm leading-relaxed text-ink-2">{p.body}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  {p.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </>
            );
            const cls = "group flex flex-col gap-3 rounded-[18px] border border-line bg-bg p-5 transition";
            return p.href ? (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-line-strong`}>
                {body}
              </a>
            ) : (
              <div key={p.name} className={cls}>
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section className="wrap pt-20 sm:pt-28">
      <SectionHead index="07" eyebrow="Background" title="Education and recognition" />
      <div className="grid gap-5 md:ml-[12rem] md:grid-cols-3">
        <div className="card p-6">
          <p className="eyebrow mb-3">Education</p>
          <p className="font-semibold">{education.degree}</p>
          <p className="text-ink-2">{education.school}</p>
          <p className="mt-1 font-mono text-sm text-muted">{education.year}</p>
        </div>
        <div className="card p-6">
          <p className="eyebrow mb-3">Competitive programming</p>
          <ul className="grid gap-2 text-ink-2">
            {awards.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <p className="eyebrow mb-3">Languages</p>
          <ul className="grid gap-2 text-ink-2">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
