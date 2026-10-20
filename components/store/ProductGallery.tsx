"use client";

import { useState } from "react";
import ProductPhoto from "./ProductPhoto";
import type { ProductImage } from "@/content/products";

/** Main image with a thumbnail strip. */
export default function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [i, setI] = useState(0);
  const current = images[i] ?? images[0];
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
        <ProductPhoto image={current} sizes="(min-width:1024px) 45vw, (min-width:768px) 50vw, 100vw" priority />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2" aria-label={`${name} photos`}>
          {images.map((im, k) => (
            <li key={im.src}>
              <button
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show photo ${k + 1} of ${images.length}`}
                aria-pressed={k === i}
                className={`relative block aspect-square w-full overflow-hidden rounded-sm bg-sand outline-offset-2 transition-opacity ${
                  k === i ? "ring-2 ring-earth" : "opacity-70 hover:opacity-100"
                }`}
              >
                <ProductPhoto image={im} alt="" sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
