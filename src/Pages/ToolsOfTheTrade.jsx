import React from "react";
import { Helmet } from "react-helmet-async";
import InnerBanner from "../Components/InnerBanner";
import ContentSection from "../Components/ContentSection";
import tools1 from '../assets/images/gallery-5.webp';
import tools2 from '../assets/images/about-img.webp';

function ToolsTrade() {
    return (
        <>
            <Helmet>
                <title>Tools of the Trade | Tatum Wellness</title>
                <meta name="description" content="My website description" />
            </Helmet>
            <InnerBanner bannertitle="Tools of the Trade" />
            <ContentSection
                title="Tools of the Trade"
                text="When you have pain and discomfort in the body, chiropractic treatment can help offer solutions. Based on your situation, a chiropractor in Phoenix, AZ can plan a treatment plan tailored to help ease or alleviate symptoms related to injuries, health complications, or for overall wellness. A treatment plan created by Dr. Tim Lind and his team might involve the use of one or multiple chiropractic tools, as briefly described below. A visit to Tatum Chiropractic allows you to get chiropractic therapy backed by innovative technologies, tools, and a trained and knowledgeable team."
                image={tools1}
            />
            <ContentSection
                title="Chiropractic Care Backed by Inventive Tools and Technologies"
                text={
                    <>
                        Dr. Lind uses an Arthrostim, which provides relief in particular parts of the body. The tool helps to provide adjustments and manipulations in a precise, low-force, and comfortable way. Individuals experiencing severe pain are able to benefit from Arthrostim.

                        <br /><br />For those with chronic low back pain, the chiropractic team at Tatum Chiropractic may choose to utilize the <strong>Flexion Distraction Table</strong>.  This allows the team to utilize chiropractic technique to safely adjust the spine therapeutically to alleviate pain and take off pressure from the lumbar. The Flexion-Distraction Table is suitable for use in reducing disc protrusion, increasing flexibility of tendons and ligaments, and reducing the effects of sciatica.


                    </>
                }
                image={tools2}
                reverse={true}
            />

            <section className="tools-content">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                            <p>We may use our <strong>Drop Table</strong>  when choosing to treat pain with less force to get the spinal column in place. This body manipulation and adjustment technique mostly uses gravity to enhance the movement.
                                <br /><br />
                                Tatum Chiropractic also has a <strong>Percussor</strong> . This device helps distribute waves into the tissues of the body. The percussive impulses from the waves promote the flow and circulation of lymphatic fluid. We are able to treat a variety of conditions with this handheld tool, including loosening fixed areas like scar tissue, loosening tight muscles, releasing joints, and reducing muscle spasms. We also employ Release Muscle Stimulation, which helps improve pain and swelling in joints.
                                <br /><br />
                                To find out more about our chiropractic techniques and the tools and technologies we utilize to facilitate effective treatment, talk to us at Tatum Chiropractic. Dr. Tim Lind’s team will be happy to discuss ways they can help alleviate pain and restore comfort in your body.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
}

export default ToolsTrade;