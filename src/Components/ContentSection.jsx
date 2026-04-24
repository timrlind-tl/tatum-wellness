import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ContentSection = ({ title, text, image, reverse, showButtons = true, button1Text = "Learn More", button2Text = "Contact Us" }) => {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const lineRef = useRef(null);
  const button1Ref = useRef(null);
  const button2Ref = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const line = lineRef.current;
    const buttons = [button1Ref.current, button2Ref.current].filter(Boolean);

    if (!section || !imageWrap || !image || !content || !line) return;

    const ctx = gsap.context(() => {
      // Select all text elements inside content (heading, paragraph, etc.)
      const textElements = content.querySelectorAll("h2, p, .subtitle");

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

      gsap.set(line, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      if (buttons.length) {
        gsap.set(buttons, {
          opacity: 0,
          y: 22,
          scale: 0.94,
        });
      }

      // Main timeline with ScrollTrigger (plays only once)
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
        );

      if (buttons.length) {
        tl.to(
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
      }

      // Parallax on scroll (image moves slightly)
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
    <section className="content-section" ref={sectionRef}>
      <div className="container">
        <div className={`row align-items-center ${reverse ? "flex-row-reverse" : ""}`}>
          <div className="col-lg-6 col-md-6 col-sm-12">
            <div className="content-image-box" ref={imageWrapRef}>
              <img ref={imageRef} src={image} alt={title} className="img-fluid" />
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12">
            <div className="content-box" ref={contentRef}>
              <h2>{title}</h2>
              <p>{text}</p>
              <div className="section-line" ref={lineRef}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;