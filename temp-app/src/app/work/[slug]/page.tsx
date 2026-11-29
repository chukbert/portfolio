import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { allCaseStudies } from "@/content/site";
import { ContactBlock, ExternalLink, Footer, Header, Pipeline, StatusBadge } from "@/components/ui";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return allCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = allCaseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.name} case study`,
    description: c.oneLiner,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { title: `${c.name} · case study`, description: c.oneLiner, images: c.images?.[0]?.src },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = allCaseStudies.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = allCaseStudies[i];
  const next = allCaseStudies[(i + 1) % allCaseStudies.length];
  const [hero, ...gallery] = c.images ?? [];

  return (
    <>
      <Header />
      <main id="main">
        <article>
          <header className="wrap pb-12 pt-10 sm:pt-14">
            <Link
              href={c.kind === "product" ? "/#products" : "/#clients"}
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
            >
              <ArrowLeft className="size-4" aria-hidden /> All work
            </Link>
            <p className="eyebrow mt-10">
              {c.kind === "product" ? "Product" : "Client work"} · {c.org}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{c.name}</h1>
            <p className="mt-5 max-w-3xl text-xl leading-relaxed text-ink-2 text-pretty">{c.oneLiner}</p>

            <dl className="mt-10 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Role", c.role],
                ["Period", c.period],
                ["Status", <StatusBadge key="s" status={c.status} />],
                [
                  "Access",
                  c.link ? (
                    <ExternalLink key="l" href={c.link.href}>
                      {c.link.label}
                    </ExternalLink>
                  ) : (
                    <span key="p" className="inline-flex items-center gap-1.5 text-ink-2">
                      <Lock className="size-3.5" aria-hidden /> Private, demo on request
                    </span>
                  ),
                ],
              ].map(([k, v]) => (
                <div key={k as string} className="bg-elev p-5">
                  <dt className="eyebrow mb-2">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </header>

          {hero && (
            <div className="wrap">
              <div className="card overflow-hidden bg-sunk">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  width={hero.w}
                  height={hero.h}
                  sizes="(min-width: 1152px) 1088px, 100vw"
                  className="mx-auto h-auto max-h-[70vh] w-auto max-w-full object-contain"
                  priority
                />
              </div>
            </div>
          )}

          <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <div className="grid gap-12">
              <section>
                <h2 className="eyebrow mb-4">Overview</h2>
                <p className="text-lg leading-relaxed text-ink-2 text-pretty">{c.overview}</p>
              </section>

              {c.problem && (
                <section className="rounded-[18px] border-l-2 border-accent bg-accent-soft/60 p-6">
                  <h2 className="eyebrow mb-3 text-accent">The hard part</h2>
                  <p className="text-lg leading-relaxed text-ink text-pretty">{c.problem}</p>
                </section>
              )}

              {c.pipeline && (
                <section>
                  <h2 className="eyebrow mb-4">How it works</h2>
                  <div className="card p-5 sm:p-6">
                    <Pipeline steps={c.pipeline} />
                  </div>
                </section>
              )}

              <section>
                <h2 className="eyebrow mb-5">What I built</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {c.highlights.map((h, n) => (
                    <div key={h.title} className="card p-6">
                      <p className="font-mono text-sm text-accent">{String(n + 1).padStart(2, "0")}</p>
                      <h3 className="mt-2 font-semibold tracking-tight">{h.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink-2">{h.body}</p>
                    </div>
                  ))}
                </div>
              </section>

              {gallery.length > 0 && (
                <section>
                  <h2 className="eyebrow mb-5">Screens</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {gallery.map((g) => (
                      <figure key={g.src} className="card overflow-hidden bg-sunk">
                        <Image
                          src={g.src}
                          alt={g.alt}
                          width={g.w}
                          height={g.h}
                          sizes="(min-width: 1024px) 400px, 100vw"
                          className="mx-auto h-72 w-auto max-w-full object-contain"
                        />
                        <figcaption className="border-t border-line bg-elev px-4 py-3 text-sm text-muted">
                          {g.alt}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="grid content-start gap-6 lg:sticky lg:top-24">
              {c.metrics && (
                <div className="card grid gap-5 p-6">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-3xl font-semibold tracking-tight">{m.value}</p>
                      <p className="text-sm text-muted">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="card p-6">
                <p className="eyebrow mb-3">Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {c.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              {c.note && <p className="text-sm text-muted">{c.note}</p>}
            </aside>
          </div>
        </article>

        <nav aria-label="Next case study" className="wrap">
          <Link
            href={`/work/${next.slug}`}
            className="card group flex items-center justify-between gap-6 p-6 transition hover:border-line-strong sm:p-8"
          >
            <div>
              <p className="eyebrow">Next</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{next.name}</p>
              <p className="mt-1 text-ink-2">{next.oneLiner}</p>
            </div>
            <ArrowRight className="size-6 shrink-0 transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
          </Link>
        </nav>
        <ContactBlock />
      </main>
      <Footer />
    </>
  );
}
