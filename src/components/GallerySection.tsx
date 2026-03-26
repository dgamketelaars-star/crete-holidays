import { useState } from "react";
import img1 from "@/assets/bedroom-main.jpg";
import img2 from "@/assets/bedroom-kitchen.jpg";
import img3 from "@/assets/kitchen.jpg";
import img4 from "@/assets/bathroom.jpg";
import img5 from "@/assets/terrace-lounge.jpg";
import img6 from "@/assets/terrace-sunbeds.jpg";
import img7 from "@/assets/terrace-overview.jpg";
import img8 from "@/assets/pool-terrace.jpg";

const images = [
  { src: img1, alt: "Bedroom with wave art" },
  { src: img2, alt: "Studio with kitchenette" },
  { src: img5, alt: "Roof garden lounge area" },
  { src: img8, alt: "Pool and terrace" },
  { src: img3, alt: "Fully equipped kitchen" },
  { src: img4, alt: "Modern bathroom" },
  { src: img6, alt: "Sunbeds and parasol" },
  { src: img7, alt: "Terrace overview" },
];

const GallerySection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-primary text-sm tracking-[0.2em] uppercase mb-3 font-medium">Gallery</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground">
            Take a Look Inside
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`overflow-hidden rounded-sm cursor-pointer group ${
                i === 0 || i === 3 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-6 text-primary-foreground text-3xl font-light"
            onClick={() => setSelected(null)}
          >
            ✕
          </button>
          <img
            src={images[selected].src}
            alt={images[selected].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
