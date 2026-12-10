import Image from "next/image";
import type { CSSProperties } from "react";

import type { CoverCrop } from "@/lib/works";
import { cn } from "@/lib/utils";

interface CoverImageProps {
  src: string;
  alt: string;
  /** Screenshot rectangle for padded covers. Full-bleed covers leave it out. */
  crop?: CoverCrop;
  /** Frame width divided by height. Must match aspectClassName. */
  aspect: number;
  /** Tailwind aspect class for the frame, such as "aspect-video". */
  aspectClassName: string;
  /**
   * Rendered frame width per breakpoint, most specific first, like the `sizes`
   * attribute: [{ media: "(min-width: 768px)", width: "30vw" }, { width: "92vw" }].
   * A cropped image renders wider than its frame, so the widths are scaled to match.
   */
  frameSizes: { media?: string; width: string }[];
  /** Where to keep the screenshot when the frame cuts its sides. */
  align?: "start" | "center";
  priority?: boolean;
  className?: string;
  /** Classes for the layer that holds the image, such as a hover scale. */
  imageClassName?: string;
}

/**
 * CoverImage: fills its frame edge to edge with a project screenshot.
 * For covers exported on a padded canvas it scales and positions the image so only
 * the screenshot below the browser bar shows; full-bleed covers use object-cover.
 */
export function CoverImage({
  src,
  alt,
  crop,
  aspect,
  aspectClassName,
  frameSizes,
  align = "start",
  priority,
  className,
  imageClassName,
}: CoverImageProps) {
  const layout = crop ? cropLayout(crop, aspect, align) : null;
  const scale = layout ? layout.width / 100 : 1;
  const sizes = frameSizes
    .map(({ media, width }) => {
      const scaled = scale === 1 ? width : `calc(${width} * ${scale.toFixed(3)})`;
      return media ? `${media} ${scaled}` : scaled;
    })
    .join(", ");

  return (
    <div className={cn("relative overflow-hidden", aspectClassName, className)}>
      <div className={cn("absolute inset-0", imageClassName)}>
        {crop && layout ? (
          <Image
            src={src}
            alt={alt}
            width={crop.imageWidth}
            height={crop.imageHeight}
            sizes={sizes}
            priority={priority}
            className="absolute top-(--cover-top) left-(--cover-left) h-(--cover-height) w-(--cover-width) max-w-none"
            style={
              {
                "--cover-width": `${layout.width}%`,
                "--cover-height": `${layout.height}%`,
                "--cover-left": `${layout.left}%`,
                "--cover-top": `${layout.top}%`,
              } as CSSProperties
            }
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top"
          />
        )}
      </div>
    </div>
  );
}

/**
 * Size and offset of the whole image, as percentages of the frame (set explicitly,
 * so the geometry holds before the image loads), so the crop
 * rectangle covers a frame of the given aspect ratio. Anchored to the top; when
 * the crop is wider than the frame, its sides are cut according to `align`.
 */
function cropLayout(crop: CoverCrop, aspect: number, align: "start" | "center") {
  const round = (n: number) => Math.round(n * 1000) / 1000;
  const cropAspect = crop.width / crop.height;

  if (cropAspect >= aspect) {
    // Fit the crop's height to the frame; the frame is (crop.height * aspect) image px wide.
    const visibleWidth = crop.height * aspect;
    const offsetX = crop.x + (align === "center" ? (crop.width - visibleWidth) / 2 : 0);
    return {
      width: round((crop.imageWidth / visibleWidth) * 100),
      height: round((crop.imageHeight / crop.height) * 100),
      left: round((-offsetX / visibleWidth) * 100),
      top: round((-crop.y / crop.height) * 100),
    };
  }

  // Fit the crop's width to the frame; the frame is (crop.width / aspect) image px tall.
  const visibleHeight = crop.width / aspect;
  return {
    width: round((crop.imageWidth / crop.width) * 100),
    height: round((crop.imageHeight / visibleHeight) * 100),
    left: round((-crop.x / crop.width) * 100),
    top: round((-crop.y / visibleHeight) * 100),
  };
}
