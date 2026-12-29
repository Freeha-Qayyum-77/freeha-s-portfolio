import { contact } from "@/data/site";
import { Reveal } from "./reveal";
import { Rings } from "./rings";

export function Contact() {
  return (
    <footer id="contact">
      <div className="stripes h-10 [--stripe:28px] sm:h-14 sm:[--stripe:40px]" />
      <div className="relative isolate overflow-hidden bg-maroon text-cream">
        <Rings corner="bottom-right" className="right-0 bottom-0 -z-10 text-[#7b2c3c]" />
        <Reveal className="shell flex flex-col gap-10 py-16 sm:gap-14 sm:py-20">
          <h2 className="text-[clamp(2.25rem,5vw,3.75rem)]">Let&apos;s talk</h2>
          <dl className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {contact.map((item) => (
              <div key={item.label}>
                <dt className="font-semibold">{item.label}</dt>
                <dd className="text-lg wrap-anywhere">
                  {item.href ? (
                    <a href={item.href} className="line-grow inline-block py-1">
                      {item.value}
                    </a>
                  ) : (
                    <span className="inline-block py-1">{item.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </footer>
  );
}
