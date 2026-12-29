import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { PopIn, Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { Rings } from "@/components/rings";
import { Section } from "@/components/section";
import { moreDesigns, projects } from "@/data/projects";
import { experience, site, skills, tools } from "@/data/site";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />

        <Section
          id="about"
          title="About me"
          backdrop={
            <>
              <div className="pattern-edge pinstripes" />
              <Rings corner="bottom-right" className="right-0 bottom-0 -z-10 text-sky" />
            </>
          }
        >
          <div className="grid items-center gap-10 md:grid-cols-[300px_1fr] lg:gap-16">
            <Reveal className="stripes mx-auto w-full max-w-[300px] p-4 [--stripe:16px]">
              <div className="overflow-hidden">
                <Image
                  src="/freeha-portrait.jpg"
                  alt="Freeha Qayyum looking to the side, wearing a camel hijab and jacket, with green plants behind her"
                  width={720}
                  height={952}
                  sizes="300px"
                  className="h-auto w-full transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <h3 className="text-2xl sm:text-3xl">Hi, I&apos;m {site.name}</h3>
              <p className="mt-5 max-w-[36em] text-lg">{site.intro}</p>
            </Reveal>
          </div>
        </Section>

        <Section id="skills" title="Skills" tone="mist">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <StaggerItem key={group.title}>
                <div className="h-full border border-maroon/15 bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:border-maroon hover:shadow-[0_12px_28px_rgb(90_18_32/0.1)]">
                  <h3 className="font-sans text-lg font-semibold tracking-normal [font-stretch:100%]">{group.title}</h3>
                  <ul className="mt-3 space-y-1">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <h3 className="mt-12 font-sans text-lg font-semibold tracking-normal [font-stretch:100%]">Tools</h3>
          <Stagger className="mt-4 flex flex-wrap gap-2.5">
            {tools.map((tool) => (
              <StaggerItem key={tool}>
                <span className="block bg-sky px-4 py-2 transition-colors duration-300 hover:bg-maroon hover:text-cream">{tool}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        <Section id="experience" title="Experience">
          <div className="border-b border-maroon/30">
            {experience.map((group) => (
              <div key={group.year} className="border-t border-maroon/30 md:grid md:grid-cols-[180px_1fr]">
                <h3 className="pt-5 font-sans text-base font-semibold tracking-normal [font-stretch:100%]">{group.year}</h3>
                <Stagger className="divide-y divide-maroon/10">
                  {group.items.map((item) => (
                    <StaggerItem key={item.name}>
                      <div className="flex flex-col gap-0.5 py-4 transition-transform duration-300 hover:translate-x-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <span className="font-display text-lg font-semibold tracking-tight [font-stretch:125%] sm:text-xl">
                          {item.name}
                        </span>
                        <span className="shrink-0 sm:w-[250px]">{item.role}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        </Section>

        <Section id="work" title="Work" tone="sky">
          <Stagger className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <StaggerItem key={project.slug}>
                <Link href={`/work/${project.slug}`} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-lilac">
                    <Image
                      src={project.cover.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 92vw"
                      className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-4">
                    <span className="line-grow font-display text-xl font-semibold tracking-tight [font-stretch:125%]">{project.title}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                  </span>
                  <span className="mt-0.5 block">{project.tagline}</span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        <Section
          id="designs"
          title="More designs"
          backdrop={<Rings corner="bottom-left" className="bottom-0 left-0 -z-10 text-[#d9c9ef]" />}
        >
          {/* The columns are sized so the poster and the two squares end level. */}
          <div className="mx-auto grid max-w-[900px] gap-4 md:grid-cols-[1.459fr_1fr] md:gap-5">
            <PopIn className="overflow-hidden">
              <Image
                src={moreDesigns.large.src}
                alt={moreDesigns.large.alt}
                width={moreDesigns.large.width}
                height={moreDesigns.large.height}
                sizes="(min-width: 768px) 530px, 92vw"
                className="h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
              />
            </PopIn>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-5">
              {moreDesigns.small.map((image, index) => (
                <PopIn key={image.src} index={index + 1} className="relative aspect-square overflow-hidden bg-black md:aspect-auto">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 365px, 46vw"
                    className="object-contain transition-transform duration-700 hover:scale-105"
                  />
                </PopIn>
              ))}
            </div>
          </div>
        </Section>
      </main>
      <Contact />
    </>
  );
}
