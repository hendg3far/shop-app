import { useState } from "react";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";

export default function ProductGallery({ images, title }) {
  const [selected, setSelected] = useState(images[0]);

  return (
    <div className="min-w-0">
      <div className="flex justify-center overflow-hidden rounded-3xl bg-white p-6">
        <InnerImageZoom
          key={selected}
          src={selected}
          zoomSrc={selected}
          zoomType="hover"
          zoomPreload
          imgAttributes={{ alt: title }}
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show image ${index + 1}`}
              onClick={() => setSelected(image)}
              className={`h-20 w-20 shrink-0 rounded-2xl border-2 bg-white p-2 ${
                selected === image ? "border-pink" : "border-transparent"
              }`}
            >
              <img
                src={image}
                alt=""
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
