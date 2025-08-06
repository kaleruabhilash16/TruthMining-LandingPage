import React, { useState } from "react";
import FsLightbox from "fslightbox-react";

const images = [
  "/assets/gallery/img1.jpg",
  "/assets/gallery/img2.jpg",
  "/assets/gallery/img3.jpg",
  "/assets/gallery/img4.jpg",
];

export default function Gallery() {
  const [toggler, setToggler] = useState(false);
  const [slide, setSlide] = useState(1);
  return (
    <section className="gallery">
      <div className="inner">
        <h1>Gallery</h1>
        <div className="grid">
          {images.map((src, i) => (
            <div
              key={i}
              className="thumb"
              onClick={() => {
                setSlide(i + 1);
                setToggler((v) => !v);
              }}
            >
              <img src={src} alt={`Gallery ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
        <FsLightbox toggler={toggler} sources={images} slide={slide} />
      </div>
    </section>
  );
}
