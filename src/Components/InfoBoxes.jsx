import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import shadowImage from '../assets/images/shape.webp';
import info1 from '../assets/images/info-1.webp';
import info2 from '../assets/images/info-2.webp';
import info3 from '../assets/images/info-3.webp';
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

gsap.registerPlugin(ScrollTrigger);

const InfoBoxes = () => {
    const infoData = [
        {
            id: 1,
            title: "Experienced Doctor",
            desc: "Dr. Lind has over thirty years of experience in helping patients optimize their well-being through chiropractic care.",
            img: info1,
        },
        {
            id: 2,
            title: "Personalized Care",
            desc: "We focus on your unique health situation as an individual, so you pay for only what you need, nothing more.",
            img: info2,
            highlight: true,
        },
        {
            id: 3,
            title: "Modern Office",
            desc: "When you visit our local office, you'll notice that we combine advanced technology and techniques with all the comforts of home.",
            img: info3,
        },
    ];

    const sectionRef = useRef(null);
    const cardsRef = useRef([]);
    const animationPlayed = useRef(false); // extra safeguard

    useEffect(() => {
        const section = sectionRef.current;
        const cards = cardsRef.current;

        if (!section || animationPlayed.current) return;

        // Set initial hidden state
        gsap.set(cards, {
            opacity: 0,
            y: 50,
            scale: 0.95,
        });

        // Create timeline that plays only once
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none", // play once, never reverse or restart
                onEnter: () => {
                    animationPlayed.current = true;
                },
            },
        });

        tl.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.2)",
        });

        return () => {
            if (tl.scrollTrigger) tl.scrollTrigger.kill();
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <section className="info-sec" ref={sectionRef}>
            <div className="container">
                <div className="row justify-content-center">
                    {infoData.map((item, index) => (
                        <div className="col-lg-4 col-md-6 col-sm-12" key={item.id}>
                            <div
                                className="info-wrapper"
                                ref={(el) => (cardsRef.current[index] = el)}
                            >
                                <div className={`info-box ${item.highlight ? "active" : ""}`}>
                                    <div className="info-img">
                                        <img src={item.img} alt={item.title} />
                                    </div>
                                    <h5>{item.title}</h5>
                                    <p>{item.desc}</p>
                                    <NavLink to="#" className="info-btn">
                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </NavLink>
                                </div>
                                <div className="info-shadow">
                                    <img src={shadowImage} alt="shadow" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InfoBoxes;