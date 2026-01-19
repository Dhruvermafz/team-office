import React, { useState, useEffect } from "react";
import Gallery from "../../component/Extras/Gallery";
import SliderBrand from "../../component/HomePage/SliderBrand";
import Slider2 from "../../component/HomePage/Slider2";
import Slider from "react-slick";
import reviews from "../../assets/testimonials";
import slider1 from "../../assets/Image/Hero/Slider1.png";
import slider2 from "../../assets/Image/Hero/Slider2.png";
import slider3 from "../../assets/Image/Hero/Slider3.png";
import slider4 from "../../assets/Image/Hero/Slider4.png";
import slider5 from "../../assets/Image/Hero/Slider5.png";
import slider6 from "../../assets/Image/Hero/Slider6.png";
import image1 from "../../assets/Image/whatsnew/image1.png";
import image2 from "../../assets/Image/whatsnew/image2.png";
import image3 from "../../assets/Image/whatsnew/image3.png";
import image4 from "../../assets/Image/whatsnew/image4.png";
import img1 from "../../assets/Image/ourclinetsN/1.jpg";
import img2 from "../../assets/Image/ourclinetsN/2.jpg";
import img3 from "../../assets/Image/ourclinetsN/3.jpg";
import img4 from "../../assets/Image/ourclinetsN/4.jpg";
import img5 from "../../assets/Image/ourclinetsN/5.jpg";
import img6 from "../../assets/Image/ourclinetsN/6.jpg";
import { Link } from "react-router-dom";
import "../../styles/home.css";

const features = [
  {
    icon: "fas fa-shipping-fast",
    title: "Free Shipping",
    description: "Free shipping on all US orders or orders above $200",
  },
  {
    icon: "fas fa-headset",
    title: "24/7 Support",
    description: "Contact us 24 hours a day, 7 days a week",
  },
  {
    icon: "fas fa-undo",
    title: "30 Days Return",
    description: "Simply return it within 30 days for an exchange",
  },
  {
    icon: "fas fa-lock",
    title: "Payment Secure",
    description: "Secure payment options for all transactions",
  },
];

const slides = [
  {
    id: 1,
    imgSrc: slider1,
    title: "Biometric Attendance",
    description:
      "Advanced biometric systems for accurate and secure attendance tracking.",
    alt: "Biometric Attendance System",
  },
  {
    id: 2,
    imgSrc: slider2,
    title: "Access Control Systems",
    description:
      "Comprehensive solutions for secure access control and monitoring.",
    alt: "Access Control Systems",
  },
  {
    id: 3,
    imgSrc: slider3,
    title: "Door Locks & Controllers",
    description:
      "Robust door locks and controllers for enhanced security across various applications.",
    alt: "Door Locks and Controllers",
  },
  {
    id: 4,
    imgSrc: slider4,
    title: "Barcode Scanners",
    description:
      "High-performance wireless and handheld barcode scanners for efficient operations.",
    alt: "Barcode Scanners",
  },
  {
    id: 5,
    imgSrc: slider5,
    title: "Switches for Access Control",
    description:
      "Versatile switches designed for seamless integration with access control systems.",
    alt: "Access Control Switches",
  },
  {
    id: 6,
    imgSrc: slider6,
    title: "Accessories",
    description:
      "A wide range of locks, brackets, cards, and tags to complement security systems.",
    alt: "Security Accessories",
  },
];

const whatsNew = [
  { img: image1, alt: "Pad Lock", title: "Pad Lock", link: "/store" },
  { img: image2, alt: "Push Button", title: "Push Button", link: "/store" },
  { img: image3, alt: "Smart Cards", title: "Smart Cards", link: "/store" },
  { img: image4, alt: "Power Supply", title: "Power Supply", link: "/store" },
];

const clients = [
  { img: img1, alt: "Client 1 Logo" },
  { img: img2, alt: "Client 2 Logo" },
  { img: img3, alt: "Client 3 Logo" },
  { img: img4, alt: "Client 4 Logo" },
  { img: img5, alt: "Client 5 Logo" },
  { img: img6, alt: "Client 6 Logo" },
];

const Home = () => {
  const [sliderIndex, setSliderIndex] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const nextSlide = () => {
    setSliderIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const prevSlide = () => {
    setSliderIndex(
      (prevIndex) => (prevIndex - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const clientCarousels = document.querySelectorAll(".client-carousel");
      clientCarousels.forEach((carousel) => {
        carousel.setAttribute("data-animated", true);
        const carouselWrapper = carousel.querySelector(
          ".client-carousel__wrapper"
        );
        const carouselItems = Array.from(carouselWrapper.children);
        carouselItems.forEach((item) => {
          const clonedItem = item.cloneNode(true);
          clonedItem.setAttribute("aria-hidden", true);
          carouselWrapper.appendChild(clonedItem);
        });
      });
    }
  }, []);

  return (
    <>
      <section className="slider">
        <div className="list">
          {slides.map((slide, index) => (
            <div
              className={`item ${index === sliderIndex ? "active" : ""}`}
              key={slide.id}
            >
              <img src={slide.imgSrc} alt={slide.alt} loading="lazy" />
              <div className="content">
                <div className="title">{slide.title}</div>
                <div className="description">{slide.description}</div>
                <div className="button">
                  <Link to="/store">
                    <button>Shop Now</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="thumbnail">
          {slides.map((slide, index) => (
            <div
              className={`item ${index === sliderIndex ? "active" : ""}`}
              key={slide.id}
              onClick={() => setSliderIndex(index)}
              role="button"
              aria-label={`Select slide ${slide.title}`}
            >
              <img src={slide.imgSrc} alt={slide.alt} loading="lazy" />
            </div>
          ))}
        </div>
        <div className="nextPrevArrows">
          <button
            className="prev"
            onClick={prevSlide}
            aria-label="Previous Slide"
          >
            &lt;
          </button>
          <button className="next" onClick={nextSlide} aria-label="Next Slide">
            &gt;
          </button>
        </div>
      </section>

      <section className="feature-page">
        <div className="container">
          <div className="row">
            {features.map((feature, index) => (
              <div className="col-lg-3 col-md-6 col-sm-12" key={index}>
                <div className="single-feature">
                  <div className="feature-content">
                    <span className="feature-icon">
                      <i className={feature.icon}></i>
                    </span>
                    <h3 className="feature-title">{feature.title}</h3>
                  </div>
                  <span className="feature-circle-before"></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Gallery />
      <SliderBrand />
      <Slider2 />

      <section className="whats-new">
        <div className="container">
          <h2 className="slider1_head">What’s New</h2>
          <div className="row">
            {whatsNew.map((item, index) => (
              <div className="col-lg-3 col-md-6 col-sm-12" key={index}>
                <div className="card_inner">
                  <img src={item.img} alt={item.alt} loading="lazy" />
                  <p>{item.title}</p>
                  <Link className="link" to={item.link}>
                    {item.title}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="btnView">
            <Link to="/store">
              <button>View More</button>
            </Link>
          </div>
        </div>
      </section>

      <section className="main-slider-testo slider-container">
        <div className="container">
          <h2>
            What Our <span>Customers</span> Say
          </h2>
          <Slider {...settings}>
            {reviews.map((review, index) => (
              <div key={index}>
                <div className="outer-testo">
                  <div className="inner-testo">
                    <div className="col1">
                      <div className="box-testo"></div>
                    </div>
                    <div className="col2">
                      <hr />
                      <p>"{review.message}"</p>
                    </div>
                  </div>
                  <div className="img_testomonial">
                    <img
                      src={review.image}
                      alt={`${review.name}'s profile`}
                      loading="lazy"
                    />
                    <h3>{review.name}</h3>
                    <p>{review.position}</p>
                    <ul className="d-flex text-warning m-0 list-unstyled">
                      {Array.from({ length: 5 }, (_, i) => (
                        <li key={i}>
                          <i
                            className={
                              i < review.rating
                                ? "bx bxs-star"
                                : "bx bxs-star-half"
                            }
                          ></i>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      <section>
        <h2 className="clients_heading">
          Our <span>Clients</span>
        </h2>
        <div
          className="client-carousel"
          data-direction="right"
          data-speed="slow"
        >
          <div className="client-carousel__wrapper">
            {clients.map((client, index) => (
              <img
                key={index}
                src={client.img}
                alt={client.alt}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
