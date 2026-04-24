import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import chiro from '../assets/images/chiro-img.webp';

gsap.registerPlugin(ScrollTrigger);

const Chiropractic = () => {
    const sectionRef = useRef(null);
    const imageWrapRef = useRef(null);
    const imageRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        const imageWrap = imageWrapRef.current;
        const image = imageRef.current;
        const content = contentRef.current;

        if (!section || !imageWrap || !image || !content) return;

        const ctx = gsap.context(() => {
            const textElements = content.querySelectorAll("h2, p");

            // Initial states
            gsap.set(imageWrap, {
                opacity: 0,
                y: 80,
                rotateY: -10,
                transformPerspective: 1200,
                transformOrigin: "left center",
            });

            gsap.set(image, {
                scale: 1.18,
                filter: "blur(10px)",
            });

            gsap.set(textElements, {
                opacity: 0,
                y: 28,
            });

            // Main timeline with ScrollTrigger (plays only once)
            const tl = gsap.timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    toggleActions: "play none none none", // only once
                },
            });

            tl.to(imageWrap, {
                opacity: 1,
                y: 0,
                rotateY: 0,
                duration: 1.2,
                ease: "power4.out",
            })
                .to(
                    image,
                    {
                        scale: 1,
                        filter: "blur(0px)",
                        duration: 1.5,
                        ease: "power3.out",
                    },
                    "-=1.05"
                )
                .to(
                    textElements,
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.11,
                    },
                    "-=0.8"
                );

            // Subtle parallax on scroll (scrub)
            gsap.to(image, {
                yPercent: -10,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.1,
                },
            });

            // Mouse move 3D tilt effect
            const handlePointerMove = (event) => {
                const bounds = section.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;

                gsap.to(imageWrap, {
                    rotateY: x * 10,
                    rotateX: y * -8,
                    x: x * 16,
                    y: y * 10,
                    duration: 0.9,
                    ease: "power3.out",
                    overwrite: "auto",
                });

                gsap.to(content, {
                    x: x * 6,
                    y: y * 4,
                    duration: 1,
                    ease: "power3.out",
                    overwrite: "auto",
                });
            };

            const handlePointerLeave = () => {
                gsap.to([imageWrap, content], {
                    x: 0,
                    y: 0,
                    rotateX: 0,
                    rotateY: 0,
                    duration: 1,
                    ease: "expo.out",
                    overwrite: "auto",
                });
            };

            section.addEventListener("pointermove", handlePointerMove);
            section.addEventListener("pointerleave", handlePointerLeave);

            return () => {
                section.removeEventListener("pointermove", handlePointerMove);
                section.removeEventListener("pointerleave", handlePointerLeave);
            };
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section className="chiro-sec" ref={sectionRef}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                        <div className="chiro-content-wrapper" ref={contentRef}>
                            <h2>What Makes Tatum Wellness And Chiropractic Different</h2>
                            <p>
                                Tatum Chiropractic and Wellness is a top-rated chiropractor in Cave Creek, AZ. Feel free to visit our clinic if you need the most experienced chiro practitioner near you. Our practitioners are highly experienced and believe in providing quality and affordable chiropractic care. Visit our Cave Creek, AZ chiropractic office if you’re looking for a reliable chiro near you.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                        <div className="chiro-image-wrap" ref={imageWrapRef}>
                            <img
                                ref={imageRef}
                                src={chiro}
                                alt="chiropractic care"
                                className="img-fluid"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Chiropractic;