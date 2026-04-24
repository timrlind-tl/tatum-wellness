import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import gsap from "gsap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import slideImage from '../assets/images/tatum-slider.webp';

const slidesData = [
    {
        id: 1,
        mainHeading: "Disc Injuries Can Cause You to Miss Out on Enjoying Life",
        mainParagraph: "",
        secondHeading: "Get Treatment Today",
        button1Text: "Learn More",
        button2Text: "Text Us",
        imageUrl: slideImage,
    },
    {
        id: 2,
        mainHeading: "99$ New Patient Special",
        mainParagraph: "Include Consultation Exam, and First Treatment",
        secondHeading: "Get Treatment Today",
        button1Text: "Learn More",
        button2Text: "Text Us",
        imageUrl: slideImage,
    },
];

// Helper to split text into word spans
const splitTextIntoSpans = (text) => {
    return text.split(" ").map((word, idx) => (
        <span key={idx} className="word" style={{ display: "inline-block", whiteSpace: "normal" }}>
            {word}&nbsp;
        </span>
    ));
};

const Slider = () => {
    const [slides] = useState(slidesData);
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentSlide = slides[currentIndex];
    const isSingleSlide = slides.length === 1;

    const heading1Ref = useRef(null);
    const paragraphRef = useRef(null);
    const heading2Ref = useRef(null);
    const button1Ref = useRef(null);
    const button2Ref = useRef(null);
    const imageRef = useRef(null);


    const animateText = () => {
        // Animate each word inside heading
        const words = heading1Ref.current?.querySelectorAll(".word");
        if (words && words.length) {
            gsap.fromTo(
                words,
                { opacity: 0, y: -20, rotate: -8 },
                {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    duration: 0.6,
                    stagger: 0.07,
                    ease: "back.out(1.7)",
                }
            );
        }

        if (paragraphRef.current && currentSlide.mainParagraph) {
            gsap.fromTo(
                paragraphRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.5, delay: 0.2 }
            );
        } else if (paragraphRef.current) {
            // Empty paragraph ko visible rakhna hai (kyunki kuch text nahi hai)
            gsap.set(paragraphRef.current, { opacity: 1 });
        }

        // Heading2 and buttons
        const elements = [heading2Ref.current, button1Ref.current, button2Ref.current].filter(Boolean);
        gsap.fromTo(
            elements,
            { opacity: 0, y: 15 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                delay: 0.25,
            }
        );
    };

    const replayAnimation = () => {
        // Reset opacities before replay
        const words = heading1Ref.current?.querySelectorAll(".word");
        if (words) gsap.set(words, { opacity: 0, y: -20, rotate: -8 });
        if (paragraphRef.current && currentSlide.mainParagraph) gsap.set(paragraphRef.current, { opacity: 0, y: 20 });
        gsap.set([heading2Ref.current, button1Ref.current, button2Ref.current], { opacity: 0, y: 15 });
        animateText();
    };

    const handlePrev = () => {
        if (isSingleSlide) {
            replayAnimation();
        } else {
            setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
        }
    };

    const handleNext = () => {
        if (isSingleSlide) {
            replayAnimation();
        } else {
            setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }
    };

    useLayoutEffect(() => {
        const timer = setTimeout(() => {
            animateText();
        }, 50);
        return () => clearTimeout(timer);
    }, [currentIndex]);

    return (
        <>

            <div className="premium-slider">
                <div className="slide-image-wrapper">
                    <img ref={imageRef} className="slide-image" src={currentSlide.imageUrl} alt="banner" />
                </div>
                <div className="slide-content">
                    <div className="container-fluid">
                        <div className="row custom-row g-4 align-items-center">
                            {/* Column 1: col-6 - Main heading with word spans */}
                            <div className="col-12 col-md-6">
                                <h1
                                    ref={heading1Ref}
                                    className="slider-heading"
                                >
                                    {splitTextIntoSpans(currentSlide.mainHeading)}
                                </h1>
                                <p
                                    ref={paragraphRef}
                                    className="lead text-white-80 fs-5 text-shadow-premium"
                                    style={{ opacity: 0, maxWidth: "90%" }}
                                >
                                    {currentSlide.mainParagraph}
                                </p>
                            </div>

                            {/* Column 2: col-5 */}
                            <div className="col-12 col-md-5">
                                <h3
                                    ref={heading2Ref}
                                    className="fw-semibold mb-4 text-white text-shadow-premium"
                                    style={{ opacity: 0, fontSize: "1.8rem" }}
                                >
                                    {currentSlide.secondHeading}
                                </h3>
                                <div className="slider-btns-wrapper">
                                    <button
                                        ref={button1Ref}
                                        className="btn-premium-solid"
                                        style={{ opacity: 0 }}
                                        onClick={() => console.log("Learn More clicked")}
                                    >
                                        {currentSlide.button1Text}
                                    </button>
                                    <button
                                        ref={button2Ref}
                                        className="btn-premium-outline"
                                        style={{ opacity: 0 }}
                                        onClick={() => console.log("Text Us clicked")}
                                    >
                                        {currentSlide.button2Text}
                                    </button>
                                </div>
                            </div>

                            {/* Column 3: col-1 - Arrows */}
                            <div className="col-12 col-md-1">
                                <div className="d-flex flex-row justify-content-md-center justify-content-start gap-3 align-items-center">
                                    <div className="arrow-icon-btn" onClick={handlePrev}>
                                        <FontAwesomeIcon icon={faAngleLeft} />
                                    </div>
                                    <div className="arrow-icon-btn" onClick={handleNext}>
                                        <FontAwesomeIcon icon={faAngleRight} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Slider;