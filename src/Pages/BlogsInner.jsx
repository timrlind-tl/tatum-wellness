import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarAlt, faComment } from "@fortawesome/free-solid-svg-icons";
import InnerBanner from "../Components/InnerBanner";
import blog1 from "../assets/images/blog-1.webp";
import blog2 from "../assets/images/blog-2.webp";
import blog3 from "../assets/images/blog-3.webp";
import blog4 from "../assets/images/blog-4.webp";
import blog5 from "../assets/images/blog-5.webp";
import blog6 from "../assets/images/blog-6.webp";


// Sample blog data (replace with real data from CMS/API)
const blogsData = [
  {
    id: 1,
    title: "Chiropractic Care for Whole Body Health",
    excerpt:
      "If you’ve never considered chiropractic care as an integral part of your mind and body health connection, the following information will explain more about this important aspect of total body health. Even if you believe your body is already at peak performance, there are some benefits to chiropractic care near",
    image: blog1,
    date: "March 15, 2025",
    commentCount: 12,
  },
  {
    id: 2,
    title: "How Effective Is Chiropractic Care In Treating Headaches?",
    excerpt:
      "Headaches are quite common that statistics show that averagely nine out of ten Americans usually suffer from headaches. The headaches can be occasional, mild, dull, throbbing and can even be debilitating and disrupt your daily activities. Most people will pop pills, and others will lie down with the hopes of",
    image: blog2,
    date: "March 10, 2025",
    commentCount: 8,
  },
  {
    id: 3,
    title: "Back Pain Diagnosis and Treatment",
    excerpt:
      "Fortunately, you can prevent back pain by following some basic home routines, as advised by your chiropractor. However, if you experience back pain, you should seek medical attention to prevent further complications. For mild back pain, simple home treatments, and proper body mechanics, can help to heal your back within",
    image: blog3,
    date: "March 5, 2025",
    commentCount: 15,
  },
  {
    id: 4,
    title: "11 Health Benefits of Massages",
    excerpt:
      "Over the past few years, the field of massage therapy has been revolutionized, with more people realizing the numerous benefits massage brings. Depending on your needs, massages can relieve stress, pain, improve posture, or relax muscles. This article explores the various benefits that massages have on your health. Relieves Stress",
    image: blog4,
    date: "February 28, 2025",
    commentCount: 9,
  },
  {
    id: 5,
    title: "What Does Chiropractic Neck Treatment Involve?",
    excerpt:
      "During a chiropractic adjustment, trained specialists called chiropractors use their hands or a medical instrument to position the spinal joint. Chiropractic treatment is done when you have neck pain, headaches, or low back pains. These are the most common reasons why people seek chiropractic treatment. The practice is a popular",
    image: blog5,
    date: "February 20, 2025",
    commentCount: 14,
  },
  {
    id: 6,
    title: "Causes, Diagnosis, and Treatment of Backpain",
    excerpt:
      "Backpain is a symptom of many medical body problems. People of any age can get affected by backpain, regardless of their health status. However, as people grow older, their chances of suffering lower backpain tend to increase. This is due to factors such as fatigue from previous occupations and degenerative",
    image: blog6,
    date: "February 10, 2025",
    commentCount: 6,
  },
];

gsap.registerPlugin(ScrollTrigger);

const BlogsInner = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section) return;

    gsap.set(cards, { opacity: 0, y: 40 });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
    tl.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "back.out(1.2)",
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <>
      <Helmet>
        <title>Blogs | Tatum Wellness</title>
        <meta
          name="description"
          content="Read our latest articles on chiropractic care, wellness tips, and patient stories."
        />
      </Helmet>

      <InnerBanner bannertitle="Blogs" />

      <section className="blogs-listing-sec" ref={sectionRef}>
        <div className="container">
          <div className="row g-4">
            {blogsData.map((blog, idx) => (
              <div
                className="col-lg-4 col-md-6 col-sm-12"
                key={blog.id}
                ref={(el) => (cardsRef.current[idx] = el)}
              >
                <div className="blog-card">
                  <Link to={`/blogs/${blog.id}`} className="blog-img-link">
                    <div className="blog-img">
                      <img src={blog.image} alt={blog.title} />
                    </div>
                  </Link>
                  <div className="blog-content">
                    <div className="blog-meta">
                      <span>
                        <FontAwesomeIcon icon={faCalendarAlt} /> {blog.date}
                      </span>
                      <span>
                        <FontAwesomeIcon icon={faComment} /> {blog.commentCount} Comments
                      </span>
                    </div>
                    <h3>
                      <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                    </h3>
                    <p>{blog.excerpt}</p>
                    <Link to={`/blogs/${blog.id}`} className="readmore-btn">
                      Read More →
                    </Link>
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

export default BlogsInner;