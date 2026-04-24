import React from "react";
import { Helmet } from "react-helmet-async";
import InnerBanner from "../Components/InnerBanner";
import ContentSection from "../Components/ContentSection";
import About1 from '../assets/images/inner-about-1.webp';
import About2 from '../assets/images/inner-about-2.webp';



function About() {
    return (
        <>
            <Helmet>
                <title>About Us | Tatum Wellness</title>
                <meta name="description" content="My website description" />
            </Helmet>
            <InnerBanner bannertitle="About Us" />
            <ContentSection
                title="Chiropractic Care in Cave Creek, AZhiropractic & Wellness"
                text="Trying to find an experienced chiropractor near you? Welcome to Tatum Chiropractic and Wellness, located in Cave Creek, Arizona! Chiropractic is one of the most amazing healthcare professions, but very few people understand what it’s all about. We are here to help you gain a basic understanding of how our Cave Creek chiropractors can help you and your family."
                image={About1}
            />
            <ContentSection
                title="How Can We Help?"
                text="Over the years, we have used chiropractic care to improve the lives of countless patients from Cave Creek, North Phoenix, North Scottsdale, Carefree, and the surrounding areas. Chiropractic care is the practice of using spinal alignment to alleviate a wide variety of physical ailments, including muscle strain, neck pain, chronic back pain, and more. This is accomplished by adjusting the position of the spinal column to its proper shape, providing a non-invasive solution for pain relief."
                image={About2}
                reverse={true}
            />

        </>
    );
}

export default About;