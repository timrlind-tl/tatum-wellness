import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./Pages/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import './Responsive.css'
import About from "./Pages/About";
import MeetTheDoctor from "./Pages/MeetTheDoctor";
import ToolsTrade from "./Pages/ToolsOfTheTrade";
import BackPain from "./Pages/BackPain";
import NeckPain from "./Pages/NeckPain";
import Headache from "./Pages/Headache";
import Sciatica from "./Pages/Sciatica";
import Scoliosis from "./Pages/Scoliosis";
import Vertigo from "./Pages/Vertigo";
import DiscInjury from "./Pages/DiscInjury";
import Whiplash from "./Pages/Whiplash";
import WorkInjury from "./Pages/WorkInjury";
import LegArm from "./Pages/LegArms";
import CarpelTunnel from "./Pages/CarpelTunnel";
import ShoulderPain from "./Pages/ShoulderPain";
import ChiropracticKids from "./Pages/ChiropracticKids";
import PregnancyCare from "./Pages/PregnancyCare";
import WellnessCare from "./Pages/WellnessCare";
import ChiropracticTreatment from "./Pages/ChiropracticTreatment";
import PiezowaveTreatments from "./Pages/PiezowaveTreatments";
import MeetTheTeam from "./Pages/MeetTheTeam";
import Jessica from "./Pages/JessicaFields";
import AngelaAjamie from "./Pages/AngelaAjamie";
import MissionaryGallery from "./Pages/MissionaryGallery";
import BlogsInner from "./Pages/BlogsInner";
import BlogDetail from "./Pages/BlogsDetails";
import ContactUs from "./Pages/ContactUs";
import Testimonials from "./Pages/Testimonials";
import ScrollToTop from "./Components/ScrollToTop";
import Policy from "./Pages/Policy";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/meet-the-doctor" element={<MeetTheDoctor />} />
          <Route path="/tools-of-the-trade" element={<ToolsTrade />} />
          <Route path="/back-pain" element={<BackPain />} />
          <Route path="/neck-pain" element={<NeckPain />} />
          <Route path="/headache-migraine" element={<Headache />} />
          <Route path="/sciatica" element={<Sciatica />} />
          <Route path="/scoliosis" element={<Scoliosis />} />
          <Route path="/vertigo" element={<Vertigo />} />
          <Route path="/disc-injury" element={<DiscInjury />} />
          <Route path="/whiplash" element={<Whiplash />} />
          <Route path="/work-injury" element={<WorkInjury />} />
          <Route path="/arm-and-leg-pain" element={<LegArm />} />
          <Route path="/carpal-tunnel" element={<CarpelTunnel />} />
          <Route path="/shoulder-pain" element={<ShoulderPain />} />
          <Route path="/chiropractic-care-for-kids" element={<ChiropracticKids />} />
          <Route path="/pregnancy-chiropractic-care" element={<PregnancyCare />} />
          <Route path="/wellness-care" element={<WellnessCare />} />
          <Route path="/tmj-and-chiropractic-treatment" element={<ChiropracticTreatment />} />
          <Route path="/piezowave-2" element={<PiezowaveTreatments />} />
          <Route path="/meet-the-team" element={<MeetTheTeam />} />
          <Route path="/jessica-fields" element={<Jessica />} />
          <Route path="/angela-ajamie" element={<AngelaAjamie />} />
          <Route path="/gallery" element={<MissionaryGallery />} />
          <Route path="/blogs" element={<BlogsInner />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/privacy-policy" element={<Policy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;