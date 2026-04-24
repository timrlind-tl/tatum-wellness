import React from "react";
import Slider from "../Components/Slider";
import InfoBoxes from "../Components/InfoBoxes";
import AboutComponent from "../Components/AboutComponent";
import OurServices from "../Components/OurServices";
import Chiropractic from "../Components/Chiropractic";
import Doctor from "../Components/Doctor";
import Gallery from "../Components/Gallery";
import Blog from "../Components/Blogs";
import { Helmet } from "react-helmet-async";


function Home() {
    return (
        <>
            <Helmet>
                <title>Home | Tatum Wellness</title>
                <meta name="description" content="My website description" />
            </Helmet>
            <Slider />
            <InfoBoxes />
            <AboutComponent />
            <OurServices />
            <Chiropractic />
            <Doctor />
            <Gallery />
            <Blog />
        </>
    );
}

export default Home;