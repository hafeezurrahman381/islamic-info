import images3 from "../assets/images3.jpg";
import images4 from "../assets/images4.jpg";
import images5 from "../assets/images5.jpg";
import images6 from "../assets/images6.jpg";
import images7 from "../assets/images7.jpg";
import images8 from "../assets/images8.jpg";
import "../Components/IslamFeatures.css";
import { useNavigate } from "react-router-dom";

function IslamFeatures() {
     const navigate = useNavigate();
  return (
    <div className="islam-features">

      <h1 className="main-title">Islam 360 Features</h1>

      {/* Quran Section */}
      <div className="feature-row">
        <div className="feature-text">
          <h2>The Holy Quran</h2>
          <h4>Read and understand the Holy Quran with reliable translations and Tafseer</h4>
          <p>
            Islam360 delivers an exceptional Quran reading experience with
            multi-language translations and Tafseer from renowned Islamic scholars.
          </p>
          <p>Search for verses and chapters in the Quran in a single tap.</p>
        </div>

        <div className="feature-image flip-slider">
          <img src={images3} alt="Holy Quran" />
          <img src={images5} alt="Holy Quran" />
          <img src={images6} alt="Holy Quran" />
        </div>
      </div>

      {/* Hadith Section */}
      <div className="feature-row reverse">
        <div className="feature-text">
          <h2>Hadiths</h2>
          <h4>Review a comprehensive collection of Hadith in one place.</h4>
          <p>
            Islam360 has a digitized collection of authentic Hadith for users
            to review and analyze.
          </p>
          <p>Users can search for Hadith in one app with a single tap.</p>
        </div>

        <div className="feature-image flip-slider">
          <img src={images4} alt="Hadith Collection" />
          <img src={images7} alt="Hadith Collection" />
          <img src={images8} alt="Hadith Collection" />
        </div>
      </div>
        <button
          className="view-all-btn"
          onClick={() => navigate("/features")}
        >
          View All Features
        </button>
    </div>
  );
}

export default IslamFeatures;
