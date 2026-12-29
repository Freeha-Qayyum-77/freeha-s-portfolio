import { Reveal } from "./reveal";

const tones = {
  cream: "bg-cream",
  mist: "bg-mist",
  sky: "bg-[#eaf3fb]",
};

type Props = {
  id: string;
  title: string;
  intro?: string;
  tone?: keyof typeof tones;
  /** Patterns or corner lines drawn behind the content. */
  backdrop?: React.ReactNode;
  children: React.ReactNode;
};

/** One block of the page, with its own background, heading and spacing. */
export function Section({ id, title, intro, tone = "cream", backdrop, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative isolate overflow-hidden border-t border-maroon/15 ${tones[tone]}`}>
      {backdrop}
      <div className="shell py-16 sm:py-24">
        <Reveal className="mb-10 sm:mb-12">
          <h2 id={`${id}-title`} className="h-section">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-[38em] text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
