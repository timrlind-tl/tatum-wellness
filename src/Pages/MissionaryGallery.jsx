import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import InnerBanner from "../Components/InnerBanner";

// Dynamically import gallery images (Vite style)
const images = Object.values(
  import.meta.glob("../assets/images/gallery-*.webp", { eager: true })
).map((mod) => mod.default);

// Sort by number (gallery-1, gallery-2, ...)
const sortedImages = images.sort((a, b) => {
  const numA = parseInt(a.match(/\d+/)[0], 10);
  const numB = parseInt(b.match(/\d+/)[0], 10);
  return numA - numB;
});

gsap.registerPlugin(ScrollTrigger);

const MissionaryGallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };
  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  };
  const prevImage = () =>
    setCurrentIndex((prev) => (prev === 0 ? sortedImages.length - 1 : prev - 1));
  const nextImage = () =>
    setCurrentIndex((prev) => (prev === sortedImages.length - 1 ? 0 : prev + 1));

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (!lightboxOpen) return;
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen]);

  // GSAP entrance animation – each image fades in & slides up
  useEffect(() => {
    const section = sectionRef.current;
    const items = itemsRef.current.filter(Boolean);
    if (!section) return;

    gsap.set(items, { opacity: 0, y: 30 });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
    tl.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.05,
      ease: "back.out(1.2)",
    });
    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <>
      <Helmet>
        <title>Gallery | Tatum Wellness</title>
        <meta
          name="description"
          content="Explore our clinic gallery – real patient stories, facility images, and wellness moments."
        />
      </Helmet>

      <InnerBanner bannertitle="Gallery" />

      <section className="masonry-gallery-sec" ref={sectionRef}>
        <div className="container">
          {/* Masonry grid using CSS columns */}
          <div className="masonry-grid">
            {sortedImages.map((img, idx) => (
              <div
                key={idx}
                className="masonry-item"
                ref={(el) => (itemsRef.current[idx] = el)}
                onClick={() => openLightbox(idx)}
              >
                <img src={img} alt={`Gallery ${idx + 1}`} />
                <div className="overlay">
                  <span>🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal (same as before) */}
      {lightboxOpen && (
        <div className="gallery-lightbox">
          <button className="lightbox-close" onClick={closeLightbox}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
          <button className="lightbox-prev" onClick={prevImage}>
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button className="lightbox-next" onClick={nextImage}>
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
          <img src={sortedImages[currentIndex]} alt={`Gallery ${currentIndex + 1}`} />
          <div className="counter">
            {currentIndex + 1} / {sortedImages.length}
          </div>
        </div>
      )}

      {/* Scoped CSS – Masonry + Lightbox */}
      <style jsx>{`
      
      `}</style>
    </>
  );
};

export default MissionaryGallery;