import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom"; // 👈 import NavLink

// Import your images (replace with actual paths)
import other1 from "../assets/images/scartica.webp";
import other2 from "../assets/images/scoliosis.webp";
import other3 from "../assets/images/vertigo.webp";
import other4 from "../assets/images/discsplash.webp";
import other5 from "../assets/images/workinjury.webp";
import other6 from "../assets/images/whiplash.webp";
import other7 from "../assets/images/legpain.webp";
import other8 from "../assets/images/carpeltunnel.webp";
import other9 from "../assets/images/shouldertunnel.webp";
import other10 from "../assets/images/careforkids.webp";
import other11 from "../assets/images/wellness.webp";
import other12 from "../assets/images/pregnent.webp";
import other13 from "../assets/images/tmjcare.webp";
import other14 from "../assets/images/pizzowave.webp";
import other15 from "../assets/images/backpainslider.webp";
import other16 from "../assets/images/neckpainslider.webp";
import other17 from "../assets/images/massage.webp";

import "swiper/css";
import "swiper/css/navigation";

gsap.registerPlugin(ScrollTrigger);

const OtherServices = () => {
  const sliderData = [
    {
      id: 1,
      image: other1,
      heading: "Sciatica",
      text: "If you are experiencing pain that radiates from the back or buttocks all the way down the legs, you may have a common condition called sciatica. Many people look for a Cave Creek chiropractor so that they don’t have to suffer from the pain of sciatica",
      path: "/sciatica",
    },
    {
      id: 2,
      image: other2,
      heading: "Scoliosis",
      text: "Because individuals of any age can have scoliosis, it’s important to find a chiropractor near you who is trained and experienced in treating scoliosis in Cave Creek, AZ such as Dr. Lind who uses a variety of techniques during treatment. Additionally, Dr. Lind",
      path: "/scoliosis",
    },
    {
      id: 3,
      image: other3,
      heading: "Vertigo",
      text: "Vertigo can literally turn your life upside down. Many people with vertigo seek out a Cave Creek chiropractor and find a great deal of improvement in their condition. It is a condition marked by dizziness, and living with it makes even the simplest functions of day ",
      path: "/vertigo",
    },
    {
      id: 4,
      image: other4,
      heading: "Disc Injury",
      text: "Are you in North Scottsdale, and you’re looking for disc injury treatment near you from a top-rated wellness and chiropractic clinic in Cave Creek, AZ? If so, you’ll be happy to read that whether your pain is mild or severe, Dr. Lind ",
      path: "/disc-injury",
    },
    {
      id: 5,
      image: other5,
      heading: "Work Injury ",
      text: "Most people associate work-related injuries to be as a result of a slip and fall in the workplace. But did you know that most work injuries manifest as a result of repetitive motion that can occur in a wide range of occupations ranging from warehouse and construction work ",
      path: "/work-injury",
    },
    {
      id: 6,
      image: other6,
      heading: "Whiplash ",
      text: "Many people will seek out chiropractic care in Cave Creek after having an auto injury. A common auto injury, whiplash, occurs when the head and neck are whipped from back to front, similar to how a whip is cracked.",
      path: "/whiplash",
    },
    {
      id: 7,
      image: other7,
      heading: "Arms and Leg Pain ",
      text: "The shoulder and hip joints are two of the most mobile and frequently used joints in the body. They are also a frequent site of injury and pain for many people we see in our Cave Creek chiropractic clinic. From overuse to sports injuries, ",
      path: "/arm-and-leg-pain",
    },
    {
      id: 8,
      image: other8,
      heading: "Carpel Tunnel",
      text: "Are you looking for non-surgical carpal tunnel treatment near you to provide relief from the numbness, tingling, and weakness you may be experiencing in your hand(s) and/or arm(s)? If so, you’ll be happy to learn that our chiropractor in Cave Creek, ",
      path: "/carpal-tunnel",
    },
    {
      id: 9,
      image: other9,
      heading: "Shoulder Pain",
      text: "We don’t think much about our shoulders until they start to give us pain. Most people immediately start looking for the best chiropractic care in Cave Creek because they are always using their shoulders to lift and extend their arms, to carry, wave, and perform",
      path: "/shoulder-pain",
    },
    {
      id: 10,
      image: other10,
      heading: "Chiropractic Care for Kids",
      text: "A child’s nervous system is the controller and regulator of all the other systems in their growing body. From blood flow to brain function and bone growth, the nervous system plays a central role in keeping things working and healthy.",
      path: "/chiropractic-care-for-kids",
    },
    {
      id: 11,
      image: other11,
      heading: "Wellness Care",
      text: "Just because you don’t feel sick, does not mean you feel as great as you could. Far too many people wait until they are sick to find a chiropractic clinic in Cave Creek. It is common in our culture to accept a slow decline in health as we age,",
      path: "/wellness-care",
    },
    {
      id: 12,
      image: other12,
      heading: "Pregnancy Chiropractic",
      text: "If you’re reading this and pregnant, we first want to say congratulations! What an amazing time for you! Soon there will be so many changes in your life, and we want you to know that our chiropractor near you is here to help ensure that your pregnancy is a time of delight ",
      path: "/pregnancy-chiropractic-care",
    },
    {
      id: 13,
      image: other13,
      heading: "Chiropractic Care for TMJ Patients",
      text: "According to the TMJ Association, an estimated 12 percent of Americans are impacted by TMJ disorder at any time. The condition contributes to pain and discomfort centered within the jaw and can bring about other issues like chronic headaches.",
      path: "/tmj-and-chiropractic-treatment",
    },
    {
      id: 14,
      image: other14,
      heading: "Piezowave 2",
      text: "Tatum Chiropractic and Wellness offers cutting-edge Piezowave treatments designed to alleviate a range of painful conditions. This advanced therapy uses acoustic waves to stimulate healing and provide relief naturally. Here are the conditions we effectively treat with Piezowave therapy:",
      path: "/piezowave-2",
    },
    {
      id: 15,
      image: other15,
      heading: "Back Pain",
      text: "Whether due to repeated stress, poor posture, or degenerative conditions, it is not uncommon for most people to experience some form of prolonged back pain. This pain can be symptomatic of a wide range of",
      path: "/back-pain",
    },
    {
      id: 16,
      image: other16,
      heading: "Neck Pain",
      text: "Even though your neck is not a large area of your body, its health is essential as a part of everyday life. The muscles in your neck are responsible for moving and holding up your",
      path: "/neck-pain",
    },
    {
      id: 17,
      image: other17,
      heading: "Massage",
      text: "Our massage therapists in Cave Creek, AZ, provide a wide variety of services for patients from all backgrounds. Whether you are looking to improve athletic performance,",
      path: "#",
    },
  ];

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textWrapperRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const textWrapper = textWrapperRef.current;
    const slides = document.querySelectorAll(".other-service-slide");

    if (!section) return;

    gsap.set([heading, textWrapper], { opacity: 0, y: 30 });
    gsap.set(slides, { opacity: 0, y: 40 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    tl.to([heading, textWrapper], {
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

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }, []);

  return (
    <section className="other-services-sec" ref={sectionRef}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-12 col-md-12 col-sm-12 text-center">
            <div className="other-services-heading-wrapper" ref={headingRef}>
              <h2>Other Services</h2>
            </div>
          </div>
        </div>

        <div className="other-services-slider-wrapper">
          <Swiper
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation={{
              prevEl: ".other-swiper-button-prev",
              nextEl: ".other-swiper-button-next",
            }}
            className="other-services-swiper"
          >
            {sliderData.map((item) => (
              <SwiperSlide key={item.id}>
                <NavLink to={item.path} className="other-service-card-link">
                  <div className="other-service-slide">
                    <div className="other-service-img">
                      <img src={item.image} alt={item.heading} />
                    </div>
                    <h4>{item.heading}</h4>
                    <p>{item.text}</p>
                  </div>
                </NavLink>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows - positioned absolutely on sides */}
          <div className="other-swiper-button-prev arrow-btn">
            <FontAwesomeIcon icon={faAngleLeft} />
          </div>
          <div className="other-swiper-button-next arrow-btn">
            <FontAwesomeIcon icon={faAngleRight} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OtherServices;