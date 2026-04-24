import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerBanner from "../Components/InnerBanner";
import OtherServices from "../Components/OtherServices";
import jessica from "../assets/images/jessica-fields.webp";
import angela from "../assets/images/angela-ajamie.webp";

gsap.registerPlugin(ScrollTrigger);

const teamData = [
  {
    id: 1,
    name: "Jessica Fields",
    image: jessica,
    description:
      "Jessica Fields was born in Illinois. She moved to Arizona in 1990, from Davenport, IA, after her Mother completed Palmer College of Chiropractic. Jessica’s family has four generations of Chiropractors.",
    readMoreLink: "/jessica-fields",
  },
  {
    id: 2,
    name: "Angela Ajamie",
    designation: "Massage Therapist LMT",
    image: angela,
    description:
      "Angela Ajamie, LMT, has been practicing massage for over 25 years. Her journey began when…",
    readMoreLink: "/angela-ajamie",
  },
];

const MeetTheTeam = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section) return;

    gsap.set(cards, { opacity: 0, y: 30 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    tl.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "back.out(1.2)",
    });

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }, []);

  return (
    <>
      <Helmet>
        <title>Meet The Team | Tatum Wellness</title>
        <meta name="description" content="Meet our expert team at Tatum Wellness – Dr. Jessica Fields and Angela Ajamie." />
      </Helmet>

      <InnerBanner bannertitle="Meet The Team" />

      <section className="meet-team-sec" ref={sectionRef}>
        <div className="container">
          <div className="row">
            {teamData.map((member, idx) => (
              <div
                className="col-lg-6 col-md-6 col-sm-12 mb-5"
                key={member.id}
                ref={(el) => (cardsRef.current[idx] = el)}
              >
                <div className="team-card">
                  <div className="team-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="team-info">
                    <h3>{member.name}</h3>
                    <span className="designation">{member.designation}</span>
                    <p>{member.description}</p>
                    <a href={member.readMoreLink} className="readmore-btn">
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </>
  );
};

export default MeetTheTeam;