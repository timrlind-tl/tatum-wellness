import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import doctor from '../assets/images/doctor.webp';

gsap.registerPlugin(ScrollTrigger);

const Doctor = () => {
    const sectionRef = useRef(null);
    const imageWrapRef = useRef(null);
    const imageRef = useRef(null);
    const contentRef = useRef(null);
    const nameTagRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        const imageWrap = imageWrapRef.current;
        const image = imageRef.current;
        const content = contentRef.current;
        const nameTag = nameTagRef.current;

        if (!section || !imageWrap || !image || !content || !nameTag) return;

        const ctx = gsap.context(() => {
            // Select text elements inside content
            const textElements = content.querySelectorAll("h4, h2, p");

            // Initial states
            gsap.set(imageWrap, {
                opacity: 0,
                scale: 0.9,
                rotateY: -12,
                transformPerspective: 1000,
                transformOrigin: "center center",
            });

            gsap.set(image, {
                scale: 1.2,
                filter: "blur(8px)",
            });

            gsap.set(nameTag, {
                opacity: 0,
                y: 30,
                scale: 0.95,
            });

            gsap.set(textElements, {
                opacity: 0,
                y: 25,
            });

            // Main timeline (plays only once)
            const tl = gsap.timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    toggleActions: "play none none none",
                },
            });

            tl.to(imageWrap, {
                opacity: 1,
                scale: 1,
                rotateY: 0,
                duration: 1.2,
                ease: "back.out(1.2)",
            })
                .to(
                    image,
                    {
                        scale: 1,
                        filter: "blur(0px)",
                        duration: 1.5,
                        ease: "power3.out",
                    },
                    "-=1.0"
                )
                .to(
                    nameTag,
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: "elastic.out(1, 0.5)",
                    },
                    "-=0.7"
                )
                .to(
                    textElements,
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        stagger: 0.12,
                    },
                    "-=0.5"
                );

            // Parallax on scroll (image moves slightly)
            gsap.to(image, {
                yPercent: -8,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // Mouse move 3D effect on image wrap
            const handlePointerMove = (event) => {
                const bounds = section.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;

                gsap.to(imageWrap, {
                    rotateY: x * 8,
                    rotateX: y * -6,
                    x: x * 12,
                    y: y * 8,
                    duration: 0.8,
                    ease: "power2.out",
                    overwrite: "auto",
                });
            };

            const handlePointerLeave = () => {
                gsap.to(imageWrap, {
                    rotateY: 0,
                    rotateX: 0,
                    x: 0,
                    y: 0,
                    duration: 1,
                    ease: "elastic.out(1, 0.3)",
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
        <section className="doctor-sec" ref={sectionRef}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                        <div className="doctor-image-sec" ref={imageWrapRef}>
                            <img
                                ref={imageRef}
                                src={doctor}
                                alt="doctor"
                                className="img-fluid"
                            />
                            <div className="doctor-name-sec" ref={nameTagRef}>
                                <h3>Dr. Tim Lind</h3>
                                <p>D.C</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                        <div className="doctor-content-wrapper" ref={contentRef}>
                            <h4>Meet The</h4>
                            <h2>Doctor</h2>
                            <p>
                                Dr. Tim Lind is originally from Central Oregon, where he practiced chiropractic for 28 years. He recently relocated to Phoenix with his wife, Shelley, to spend more time with their grown daughters and enjoy all Arizona has to offer. Dr. Lind graduated from Los Angeles Chiropractic College in 1990. He enjoys treating individuals based on their particular needs, using a variety of techniques to help with both acute and chronic conditions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Doctor;