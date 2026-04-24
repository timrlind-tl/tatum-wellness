import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImg from "../assets/images/about-img.webp";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

gsap.registerPlugin(ScrollTrigger);

const AboutComponent = () => {
    const sectionRef = useRef(null);
    const imageWrapRef = useRef(null);
    const imageRef = useRef(null);
    const contentRef = useRef(null);
    const lineRef = useRef(null);
    const buttonRefs = useRef([]);

    useEffect(() => {
        const section = sectionRef.current;
        const imageWrap = imageWrapRef.current;
        const image = imageRef.current;
        const content = contentRef.current;
        const line = lineRef.current;
        const buttons = buttonRefs.current.filter(Boolean);

        if (!section || !imageWrap || !image || !content || !line) return;

        const ctx = gsap.context(() => {
            const textElements = content.querySelectorAll(
                ".about-eyebrow, .about-title, .about-copy, .about-subtitle, .about-copy-secondary"
            );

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

            gsap.set(line, {
                scaleX: 0,
                transformOrigin: "left center",
            });

            gsap.set(buttons, {
                opacity: 0,
                y: 22,
                scale: 0.94,
            });

            const tl = gsap.timeline({
                defaults: {
                    ease: "power3.out",
                },
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    toggleActions: "play none none none",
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
                    line,
                    {
                        scaleX: 1,
                        duration: 0.75,
                    },
                    "-=0.95"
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
                )
                .to(
                    buttons,
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.65,
                        stagger: 0.1,
                        ease: "back.out(1.4)",
                    },
                    "-=0.45"
                );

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

        return () => {
            ctx.revert();
        };
    }, []);

    return (
        <section className="about-sec" ref={sectionRef}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                        <div className="about-image-shell" ref={imageWrapRef}>
                            <img src={aboutImg} alt="about" className="img-fluid" ref={imageRef} />
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                        <div className="about-content-wrapper" ref={contentRef}>
                            <div className="about-content-part-I">
                                <h3 className="about-eyebrow">About Us</h3>
                                <div className="horizontal-line" ref={lineRef}></div>
                                <h2 className="about-title">Chiropractic Care in Cave Creek, AZ</h2>
                                <p className="about-copy">
                                    Trying to find an experienced chiropractor near you? Welcome to Tatum
                                    Chiropractic and Wellness, located in Cave Creek, Arizona! Chiropractic is one
                                    of the most amazing healthcare professions, but very few people understand what
                                    it&apos;s all about. We are here to help you gain a basic understanding of how
                                    our Cave Creek chiropractors can help you and your family.
                                </p>
                            </div>
                            <div className="about-content-part-II">
                                <h2 className="about-subtitle">How Can We Help?</h2>
                                <p className="about-copy-secondary">
                                    Over the years, we have used chiropractic care to improve the lives of
                                    countless patients from Cave Creek, North Phoenix, North Scottsdale, Carefree,
                                    and the surrounding areas.
                                </p>
                            </div>
                            <div className="about-btns-wrapper">
                                <div
                                    className="learn-more about-action"
                                    ref={(element) => {
                                        buttonRefs.current[0] = element;
                                    }}
                                >
                                    <NavLink to="/about-us">Learn More</NavLink>
                                </div>
                                <div
                                    className="book-now about-action"
                                    ref={(element) => {
                                        buttonRefs.current[1] = element;
                                    }}
                                >
                                    <NavLink to="https://www.zhealthehr.com/appointmentPortal/5f1c8699-601f-444f-a3ed-13ef10a8a670">
                                        Book Now <FontAwesomeIcon icon={faArrowRight} />
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutComponent;
