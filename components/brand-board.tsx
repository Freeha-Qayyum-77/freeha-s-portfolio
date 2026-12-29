import type { Project } from "@/data/projects";

/** Colour swatches and a short menu. */
export function BrandBoard({ brand }: { brand: NonNullable<Project["brand"]> }) {
  return (
    <div className="grid gap-1.5 md:grid-cols-2">
      <ul className="flex h-44 md:h-auto md:min-h-[260px]">
        {brand.colors.map((color) => (
          <li
            key={color.name}
            className="flex flex-1 items-end p-3 text-sm font-semibold transition-[flex-grow] duration-500 hover:grow-[1.6] sm:p-5 sm:text-base"
            style={{ background: color.hex, color: color.text }}
          >
            {color.name}
          </li>
        ))}
      </ul>
      <div className="flex flex-col justify-between gap-6 bg-[#f6f1e3] p-6 text-[#1f3a2d] sm:px-12 sm:py-9">
        <h3 className="text-2xl">{brand.menuTitle}</h3>
        <ul>
          {brand.menu.map((item) => (
            <li key={item.name} className="flex justify-between gap-4 border-t border-current py-3">
              <span className="font-semibold">{item.name}</span>
              <span>{item.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
