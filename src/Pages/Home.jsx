import NavBar from "../Components/NavBar";
import { FaApple } from "react-icons/fa";
import quran from "../assets/quran.png";
import "../Pages/Home.css";
import DailyIslamic from "../Components/DailyIslamic";
import IslamFeatures from "../Components/IslamFeatures";
import TestimonialSlider from "../Components/TestimonialSlider";
import Footer from "../Components/Footer";

function Home() {
  return (
    <div>
      <NavBar />

      {/* Main Container */}
      <div className="home-container">

        {/* Left Side */}
        <div className="home-left">
          <h4 className="home-tagline">World’s 1st & Only</h4>

          <h1 className="home-title">
            Islamic <br /> Search Engine
          </h1>

          <p className="home-desc">
            A comprehensive Islamic app that empowers and connects Muslims globally.
          </p>

          <button className="download-btn-2">
            Download App
          </button>

          <div className="available-section">
            <span>Available on</span>
            <FaApple className="apple-icon" />
          </div>
        </div>

        {/* Right Side */}
        <div className="home-right">
          <img src={quran} alt="Quran" />
        </div>

      </div>
       <DailyIslamic />
       <IslamFeatures />
       <TestimonialSlider />
       <Footer />
    </div>
  );
}

export default Home;
