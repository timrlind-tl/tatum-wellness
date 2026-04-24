import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";

// Import images (make sure the paths match your project)
import backpain from "../assets/images/backpain.webp";
import neckpain from "../assets/images/neckpain.webp";
import headache from "../assets/images/headache.webp";
import sciatica from "../assets/images/scartica.webp";
import scoliosis from "../assets/images/scoliosis.webp";
import vertigo from "../assets/images/vertigo.webp";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

gsap.registerPlugin(ScrollTrigger);

const OurServices = () => {
    const sliderData = [
        {
            id: 1,
            image: backpain,
            heading: "Back Pain",
            text: "If you are living with chronic back pain, then chiropractic care in Cave Creek might be a good treatment option. Almost everyone will experience some form of back pain, ranging from slightly irritating to completely crippling.",
        },
        {
            id: 2,
            image: neckpain,
            heading: "Neck Pain",
            text: "You know the old saying, “It’s a pain in the neck”? Well, when you live with neck pain long enough, you know it's important to find the best chiropractor in Cave Creek.",
        },
        {
            id: 3,
            image: headache,
            heading: "Headache & Migraine",
            text: "Headaches are not fun, and migraines are another level of awful. Living with either of these issues can make you feel grumpy, and in the worst-case scenario...",
        },
        {
            id: 4,
            image: sciatica,
            heading: "Sciatica",
            text: "If you are experiencing pain that radiates from the back or buttocks all the way down the legs, you may have a common condition called sciatica. Many people look for a Cave Creek chiropractor so that they don’t have to suffer from the pain of sciatica.",
        },
        {
            id: 5,
            image: scoliosis,
            heading: "Scoliosis",
            text: "Because individuals of any age can have scoliosis, it’s important to find a chiropractor near you who is trained and experienced in treating scoliosis in Cave Creek, AZ such as Dr. Lind who uses a variety of techniques during treatment.",
        },
        {
            id: 6,
            image: vertigo,
            heading: "Vertigo",
            text: "Vertigo can literally turn your life upside down. Many people with vertigo seek out a Cave Creek chiropractor and find a great deal of improvement in their condition. It is a condition marked by dizziness, and living with it makes even the simplest functions of day...",
        },
    ];

    const sectionRef = useRef(null);
    const sliderRef = useRef(null);

    // GSAP animation for the whole section (heading, paragraph, and slides)
    useEffect(() => {
        const section = sectionRef.current;
        const heading = section.querySelector(".our-services-heading-wrapper");
        const paragraph = section.querySelector(".our-services-text-wrapper");
        const slides = document.querySelectorAll(".service-slide");

        // Set initial states
        gsap.set([heading, paragraph], { opacity: 0, y: 30 });
        gsap.set(slides, { opacity: 0, y: 40 });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none",
            },
        });

        tl.to([heading, paragraph], {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.2,
            ease: "power2.out",
        }).to(
            slides,
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: "back.out(1)",
            },
            "-=0.3"
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <section className="our-services-sec" ref={sectionRef}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 col-sm-12">
                        <div className="our-services-heading-wrapper">
                            <h2>Our Services</h2>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12">
                        <div className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="our-services-text-wrapper">
                                <div className="para-arrow">
                                    <p>
                                        Over the years, we have used chiropractic care to improve the
                                        lives of countless patients from Cave Creek, North Phoenix,
                                        North Scottsdale, Carefree, and the surrounding areas.
                                    </p>
                                </div>
                                <div className="slider-arrows ms-3 d-flex gap-2">
                                    <button className="swiper-button-prev-custom arrow-btn">
                                        <FontAwesomeIcon icon={faAngleLeft} />
                                    </button>
                                    <button className="swiper-button-next-custom arrow-btn">
                                        <FontAwesomeIcon icon={faAngleRight} />
                                    </button>
                                </div>
                            </div>
                            {/* Custom navigation arrows (FontAwesome) */}
                        </div>
                    </div>
                </div>

                {/* Swiper Slider */}
                <div className="our-services-slider-trigger mt-5">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={24}
                        slidesPerView={1}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        navigation={{
                            prevEl: ".swiper-button-prev-custom",
                            nextEl: ".swiper-button-next-custom",
                        }}
                        onInit={(swiper) => {
                            // Optional: store swiper instance
                        }}
                    >
                        {sliderData.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="service-slide">
                                    <div className="service-img">
                                        <img src={item.image} alt={item.heading} />
                                    </div>
                                    <h4>{item.heading}</h4>
                                    <p>{item.text}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

        </section>
    );
};

export default OurServices;