import React from "react";
import { Helmet } from "react-helmet-async";
import InnerBanner from "../Components/InnerBanner";
import ContentSection from "../Components/ContentSection";
import doctor from '../assets/images/doctor.webp';

function MeetTheDoctor() {
    return (
        <>
            <Helmet>
                <title>Meet The Doctor | Tatum Wellness</title>
                <meta name="description" content="My website description" />
            </Helmet>
            <InnerBanner bannertitle="Meet The Doctor" />
            <ContentSection
                title="Dr. Tim Lind D.C."
                text={
                    <>
                        Dr. Tim Lind is originally from Central Oregon, where he practiced chiropractic for 28 years. He recently relocated to Phoenix with his wife, Shelley, to spend more time with their grown daughters and enjoy all Arizona has to offer.
                        <br /><br />
                        Dr. Lind graduated from Los Angeles Chiropractic College in 1990. He enjoys treating individuals based on their particular needs, using a variety of techniques to help with both acute and chronic conditions.
                        <br /><br />
                        Dr. Lind is skilled in adjusting techniques including Gonstead, Thompson drop table, flexion/distraction, diversified, and the use of <strong>instrument adjusting</strong> . He has completed over 300 hours of post-graduate studies, including functional neurology, functional medicine, functional blood work analysis, endocrinology, neurotransmitters, and the non-surgical treatment of <strong>disc degeneration</strong>, herniation, and <strong>bulging spinal discs</strong>. He also utilizes trigenics, which helps restore joint and extremity function.
                        <br /><br />
                        Dr. Lind enjoys playing golf, fly fishing and fly tying, hiking, and time with his family and friends.
                    </>
                }
                image={doctor}
            />

        </>
    );
}

export default MeetTheDoctor;