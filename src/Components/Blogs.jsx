import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight, faArrowRight } from "@fortawesome/free-solid-svg-icons";

import blog1 from "../assets/images/blog-1.webp";
import blog2 from "../assets/images/blog-2.webp";
import blog3 from "../assets/images/blog-3.webp";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
    const blogsData = [
        {
            id: 1,
            title: "Chiropractic Care for Whole Body Health",
            desc: "If you’ve never considered chiropractic care as an integral part of your mind and body health connection, the following information will explain more about this important aspect of total body health. Even if you believe your body is already at peak performance, there are some benefits to chiropractic care near you that you may find […]",
            image: blog1,
        },
        {
            id: 2,
            title: "How Effective Is Chiropractic Care In Treating Headaches?",
            desc: "Headaches are quite common that statistics show that averagely nine out of ten Americans usually suffer from headaches. The headaches can be occasional, mild, dull, throbbing and can even be debilitating and disrupt your daily activities. Most people will pop pills, and others will lie down with the hopes of managing the pain. Popping pills […]",
            image: blog2,
        },
        {
            id: 3,
            title: "Back Pain Diagnosis and Treatment",
            desc: "Fortunately, you can prevent back pain by following some basic home routines, as advised by your chiropractor. However, if you experience back pain, you should seek medical attention to prevent further complications. For mild back pain, simple home treatments, and proper body mechanics, can help to heal your back within a few weeks. A patient […]",
            image: blog3,
        },
    ];
    const loopedBlogs = [...blogsData, ...blogsData];
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const cardsRef = useRef([]);
    const swiperRef = useRef(null);

    // GSAP animation on scroll (only once)
    useEffect(() => {
        const section = sectionRef.current;
        const heading = headingRef.current;
        const cards = cardsRef.current.filter(Boolean);

        if (!section) return;

        gsap.set(heading, { opacity: 0, y: 30 });
        gsap.set(cards, { opacity: 0, y: 40, scale: 0.95 });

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
        }).to(
            cards,
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                stagger: 0.15,
                ease: "back.out(1.2)",
            },
            "-=0.4"
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <section className="blog-sec" ref={sectionRef}>
            <div className="container">
                {/* Heading row with custom arrows */}
                <div className="row align-items-center mb-5">
                    <div className="col-12">
                        <div className="blog-heading-wrapper d-flex justify-content-between align-items-center flex-wrap" ref={headingRef}>
                            <h2>Our Blogs</h2>
                            <div className="slider-arrows d-flex gap-2">
                                <button className="swiper-button-prev-custom arrow-btn">
                                    <FontAwesomeIcon icon={faAngleLeft} />
                                </button>
                                <button className="swiper-button-next-custom arrow-btn">
                                    <FontAwesomeIcon icon={faAngleRight} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Swiper Slider */}
                <div className="blogs-slider-trigger">
                    <Swiper
                        key={blogsData.length}
                        modules={[Navigation]}
                        spaceBetween={24}
                        slidesPerView={1}
                        rewind={true}
                        onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = ".swiper-button-prev-custom";
                            swiper.params.navigation.nextEl = ".swiper-button-next-custom";
                        }}
                        navigation={{
                            prevEl: ".swiper-button-prev-custom",
                            nextEl: ".swiper-button-next-custom",
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                    >
                        {loopedBlogs.map((blog, index) => (
                            <SwiperSlide key={blog.id}>
                                <div
                                    className="blog-card"
                                    ref={(el) => (cardsRef.current[index] = el)}
                                >
                                    <div className="blog-img">
                                        <img src={blog.image} alt={blog.title} />
                                    </div>
                                    <div className="blog-content">
                                        <h3>{blog.title}</h3>
                                        <p>{blog.desc}</p>
                                        <a href="#" className="learn-more-btn">
                                            Learn More <FontAwesomeIcon icon={faArrowRight} />
                                        </a>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default Blog;