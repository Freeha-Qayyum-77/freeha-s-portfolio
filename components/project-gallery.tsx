import Image from "next/image";
import { PopIn } from "./reveal";
import type { Gallery, Picture } from "@/data/projects";

const ratio = (image: Picture) => image.width / image.height;

/**
 * How wide each picture is on a phone, out of six columns.
 * Wide posts take a full row. Tall posts share a row without leaving gaps.
 */
function phoneSpan(row: Picture[], index: number) {
  if (row.some((image) => ratio(image) > 1.2)) return "col-span-6";
  if (row.length === 3) return index === 0 ? "col-span-6" : "col-span-3";
  if (row.length === 5) return index < 2 ? "col-span-3" : "col-span-2";
  return "col-span-3";
}

export function ProjectGallery({ gallery }: { gallery: Gallery }) {
  if (gallery.kind === "phones") {
    const four = gallery.images.length > 3;
    return (
      <div className={`grid gap-5 p-5 sm:gap-8 sm:p-10 ${gallery.tone === "sky" ? "bg-sky" : "bg-lilac"} ${four ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 lg:px-32"}`}>
        {gallery.images.map((image, index) => (
          <PopIn
            key={image.src}
            index={index}
            className={!four && index === 0 ? "max-sm:col-span-2 max-sm:mx-auto max-sm:w-1/2" : ""}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 250px, 44vw"
              className="h-auto w-full rounded-[1.2rem] transition-transform duration-500 hover:-translate-y-2"
            />
          </PopIn>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 sm:gap-2">
      {gallery.rows.map((row) => (
        // From tablet size up, every picture in a row gets the same height.
        <div key={row[0].src} className="grid grid-cols-6 gap-1.5 sm:flex sm:gap-2">
          {row.map((image, index) => (
            <PopIn
              key={image.src}
              index={index}
              className={`relative overflow-hidden sm:basis-0 ${phoneSpan(row, index)}`}
              style={{ aspectRatio: `${image.width} / ${image.height}`, flexGrow: ratio(image) }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={`(min-width: 640px) ${Math.ceil(1080 / row.length)}px, 100vw`}
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </PopIn>
          ))}
        </div>
      ))}
    </div>
  );
}
