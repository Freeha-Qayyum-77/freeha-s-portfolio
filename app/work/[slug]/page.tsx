import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandBoard } from "@/components/brand-board";
import { Contact } from "@/components/contact";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectPreview } from "@/components/project-preview";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

// Every project page is built ahead of time. Any other address shows the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getProject((await params).slug);
  if (!found) return {};
  const { title, about, cover } = found.project;
  return { title, description: about, openGraph: { title, description: about, images: [cover.src] } };
}

export default async function ProjectPage({ params }: Props) {
  const found = getProject((await params).slug);
  if (!found) notFound();
  const { project, number, previous, next } = found;

  return (
    <>
      <main id="main">
        <section className={`relative isolate overflow-hidden ${project.backdrop === "dots" ? "bg-mist" : ""}`}>
          {project.backdrop && (
            <div className={`pattern-edge ${project.backdrop === "dots" ? "dots" : "pinstripes"}`} />
          )}
          <div className="shell pt-10 pb-20 sm:pt-14 sm:pb-24">
            <Link href="/#work" className="line-grow inline-block py-1 font-medium">
              All work
            </Link>
            <div className="mt-8 grid items-center gap-14 lg:grid-cols-[1fr_440px] lg:gap-20">
              <Reveal>
                <p className="font-medium">
                  Project {number}, {project.type}
                </p>
                <h1 className="mt-3 text-[clamp(2.2rem,4.6vw,3.5rem)]">{project.title}</h1>
                <dl className="mt-7 grid gap-6 text-lg">
                  <div>
                    <dt className="font-semibold">About the project</dt>
                    <dd className="mt-1">{project.about}</dd>
                  </div>
                  <div className="border-t border-maroon/20 pt-6">
                    <dt className="font-semibold">Result</dt>
                    <dd className="mt-1">{project.result}</dd>
                  </div>
                </dl>
              </Reveal>
              <ProjectPreview preview={project.preview} number={number} />
            </div>
          </div>
        </section>

        <Section id="gallery" title="Gallery" tone={project.backdrop === "dots" ? "cream" : "mist"}>
          <ProjectGallery gallery={project.gallery} />
        </Section>

        {project.brand && (
          <Section id="brand" title="Brand" tone="cream">
            <Reveal>
              <BrandBoard brand={project.brand} />
            </Reveal>
          </Section>
        )}

        <nav aria-label="Projects" className="border-t border-maroon/15 bg-[#eaf3fb]">
          <div className="shell flex flex-wrap justify-between gap-x-10 gap-y-6 py-12">
            {previous ? <Neighbour label="Previous" slug={previous.slug} title={previous.title} /> : <span />}
            {next && <Neighbour label="Next" slug={next.slug} title={next.title} end />}
          </div>
        </nav>
      </main>
      <Contact />
    </>
  );
}

function Neighbour({ label, slug, title, end }: { label: string; slug: string; title: string; end?: boolean }) {
  return (
    <Link href={`/work/${slug}`} className={`group ${end ? "ml-auto text-right" : ""}`}>
      <span className="block">{label}</span>
      <span className="line-grow font-display text-xl font-semibold tracking-tight [font-stretch:125%] sm:text-2xl">{title}</span>
    </Link>
  );
}
