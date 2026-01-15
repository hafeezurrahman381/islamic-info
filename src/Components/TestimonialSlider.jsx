import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../Components/TestimonialSlider.css"; 

import images9 from "../assets/images9.jpg";
import images10 from "../assets/images10.jpg";
import images11 from "../assets/images11.jpg";
import images12 from "../assets/images12.jpg";

const AutoSlider = () => {
  const testimonials = [
    {
      name: "Mufti Saqaib Sab",
      title: "Mufti (Pakistan Islamic Scholar)",
      text: "Mufti Saqaib Sab Calls Islam 360 application a fully-featured platform for Muslims around the world that can help them to stay on the 'straight path'",
      img: images9,
    },
    {
      name: "Orya Maqbool Jan",
      title: "Pakistani columnist, and former civil servant of BS-21 grade",
      text: "Orya maqbool Jan called Islamic 360 the world's biggest online library which gives you the chance to search any topic in The Holy Quran and Hadith.",
      img: images10,
    },
    {
      name: "Zulfiqar Ahmad Naqshbandi Sab",
      title: "Pakistan Islamic Scholar",
      text: "Zulfiqar Ahmad Naqshbandi Sab called Islamic 360 the world's biggest online library which gives you the chance to search any topic in The Holy Quran and Hadith.",
      img: images11,
    },
    {
      name: "Molna Tariq Jameel Sab",
      title: "Pakistan Islamic Scholar",
      text: "Molna Tariq Jameel Sab called Islamic 360 the world's biggest online library which gives you the chance to search any topic in The Holy Quran and Hadith.",
      img: images12,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="slider-wrapper">
      <h1 className="section-title">People About Islam-360</h1>

      <Slider {...settings}>
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card-container">
            <div className="testimonial-card">
              <div className="profile-img-box">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="card-content">
                <h3 className="user-name">{item.name}</h3>
                <p className="user-title">{item.title}</p>
                
                <div className="quote-container">
                    <span className="quote-icon top">“</span>
                    <p className="testimonial-text">{item.text}</p>
                    <span className="quote-icon bottom">”</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AutoSlider;


