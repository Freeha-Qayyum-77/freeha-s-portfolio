import Image from "next/image";
import { PopIn, Sticker } from "./reveal";
import type { Picture, Preview } from "@/data/projects";

function Tile({ image, ratio, sizes, preload }: { image: Picture; ratio?: string; sizes: string; preload?: boolean }) {
  return (
    <div className="relative" style={{ aspectRatio: ratio ?? `${image.width} / ${image.height}` }}>
      <Image src={image.src} alt="" fill sizes={sizes} preload={preload} className="object-cover object-top" />
    </div>
  );
}

const frame = "border-4 border-maroon bg-maroon";

/** Decorative: the same pictures appear with descriptions in the gallery below. */
export function ProjectPreview({ preview, number }: { preview: Preview; number: number }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[440px]">
      <PreviewBody preview={preview} />
<Sticker className="sticker absolute -right-1 -bottom-7 text-5xl sm:-right-5 sm:text-6xl">project {number}</Sticker>
    </div>
  );
}

function PreviewBody({ preview }: { preview: Preview }) {
  const { images } = preview;
  switch (preview.kind) {
    case "grid":
      return (
        <div className={`${frame} grid gap-1 ${preview.columns === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
          {images.map((image, index) => (
            <PopIn key={image.src} index={index}>
              <Tile image={image} ratio={preview.columns === 2 ? "1" : undefined} sizes="220px" preload />
            </PopIn>
          ))}
        </div>
      );
    case "feature":
      return (
        <div className={`${frame} grid grid-cols-[2.02fr_1fr] gap-1`}>
          <PopIn className="relative">
            <Image src={images[0].src} alt="" fill sizes="360px" preload className="object-cover" />
          </PopIn>
          <div className="grid gap-1">
            {images.slice(1, 3).map((image, index) => (
              <PopIn key={image.src} index={index + 1}>
                <Tile image={image} sizes="150px" />
              </PopIn>
            ))}
          </div>
        </div>
      );
    case "stack":
      return (
        <div className={`${frame} grid grid-cols-2 gap-1`}>
          {images.slice(0, 5).map((image, index) => (
            <PopIn key={image.src} index={index} className={index === 0 ? "col-span-2" : ""}>
              <Tile image={image} sizes={index === 0 ? "440px" : "220px"} preload={index === 0} />
            </PopIn>
          ))}
        </div>
      );
    case "phones":
      return (
        <div className="flex justify-center gap-[5%]">
          {images.slice(0, 2).map((image, index) => (
            <PopIn key={image.src} index={index} className={`w-[43%] ${index === 1 ? "mt-[14%]" : "mb-[14%]"}`}>
              <Image
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                sizes="200px"
                preload
                className="h-auto w-full rounded-[1.2rem]"
              />
            </PopIn>
          ))}
        </div>
      );
  }
}
