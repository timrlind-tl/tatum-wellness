import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gallery1 from '../assets/images/gallery-1.webp';
import gallery2 from '../assets/images/gallery-2.webp';
import gallery3 from '../assets/images/gallery-3.webp';
import gallery4 from '../assets/images/gallery-4.webp';
import gallery5 from '../assets/images/gallery-5.webp';
import gallery6 from '../assets/images/gallery-6.webp';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const galleryItemsRef = useRef([]);

    // Open lightbox with clicked image
    const openLightbox = (index) => {
        setCurrentImageIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => setLightboxOpen(false);
    const prevImage = () => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    const nextImage = () => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

    // GSAP scroll animation
    useEffect(() => {
        const section = sectionRef.current;
        const heading = headingRef.current;
        const items = galleryItemsRef.current.filter(Boolean);

        if (!section) return;

        gsap.set(heading, { opacity: 0, y: 40 });
        gsap.set(items, { opacity: 0, scale: 0.9, filter: "blur(4px)" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none",
            },
        });

        tl.to(heading, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
        }).to(items, {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.2)",
        }, "-=0.4");

        return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }, []);

    return (
        <>
            <section className="gallery-sec" ref={sectionRef}>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="gallery-heading-sec" ref={headingRef}>
                                <h2>Our Gallery</h2>
                            </div>
                        </div>
                    </div>
                    <div className="gallery-grid">
                        <div className="gallery-left">
                            <div className="gallery-col-left">
                                <div className="gallery-item" onClick={() => openLightbox(0)}>
                                    <img src={images[0]} alt="" />
                                    <div className="overlay"><span>🔍</span></div>
                                </div>

                                <div className="gallery-item" onClick={() => openLightbox(1)}>
                                    <img src={images[1]} alt="" />
                                    <div className="overlay"><span>🔍</span></div>
                                </div>
                            </div>
                            <div className="gallery-col-middle">
                                <div className="gallery-item" onClick={() => openLightbox(2)}>
                                    <img src={images[2]} alt="" />
                                    <div className="overlay"><span>🔍</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="gallery-col-right">
                            <div className="gallery-sub-row">
                                <div className="gallery-item" onClick={() => openLightbox(3)}>
                                    <img src={images[3]} alt="" />
                                    <div className="overlay"><span>🔍</span></div>
                                </div>
                                <div className="gallery-item" onClick={() => openLightbox(4)}>
                                    <img src={images[4]} alt="" />
                                    <div className="overlay"><span>🔍</span></div>
                                </div>
                            </div>
                            <div className="gallery-sub-row single">
                                <div className="gallery-item" onClick={() => openLightbox(5)}>
                                    <img src={images[5]} alt="" />
                                    <div className="overlay"><span>🔍</span></div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            {lightboxOpen && (
                <div className="lightbox-modal">
                    <button className="lightbox-close" onClick={closeLightbox}>
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                    <button className="lightbox-prev" onClick={prevImage}>
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </button>
                    <button className="lightbox-next" onClick={nextImage}>
                        <FontAwesomeIcon icon={faChevronRight} />
                    </button>
                    <img src={images[currentImageIndex]} alt={`Gallery ${currentImageIndex + 1}`} />
                </div>
            )}
        </>
    );
};

export default Gallery;