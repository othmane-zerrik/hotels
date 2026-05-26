import React, { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import CommonHeading from "./commonheading";
import { facility } from "../data/data";
import { Link } from "react-router-dom";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/rooms")
      .then((res) => res.json())
      .then((data) => setRooms(data))
      .catch((err) => console.error("Erreur de récupération:", err));
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const renderStars = (count) => {
    return Array.from({ length: count || 5 }, (_, i) => (
      <small key={i} className="fa fa-star text-primary"></small>
    ));
  };

  return (
    <>
      <div className="container-xxl py-5">
        <div className="container">
          <CommonHeading
            heading="nos chambres"
            title="chambres"
            subtitle="Explore nos"
          />

          <Slider {...settings}>
            {rooms.map((item, key) => (
              <div key={key} className="p-2">
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <div className="room-item shadow rounded overflow-hidden">
                        <div className="position-relative">
                          <img
                            src={`http://localhost:5000${item.img}`}
                            alt={item.name}
                            style={{
                              width: "100%",
                              height: "220px",
                              objectFit: "cover",
                              objectPosition: "center",
                            }}
                            className="img-fluid"
                          />

                          <small className="position-absolute start-0 top-100 translate-middle-y bg-primary text-white rounded py-1 px-3 ms-4">
                            {item.price}
                          </small>
                        </div>
                        <div className="p-4 mt-2">
                          <div className="d-flex justify-content-between mb-3">
                            <h5 className="mb-0">{item.name}</h5>
                            {/*  // <img className="img-fluid" src={item.img} alt="img" /> */}
                            <div className="ps-2">
                              {renderStars(item.stars)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="flip-card-back"
                      style={{
                        backgroundImage: `url(${item.img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <div className="room-item shadow rounded overflow-hidden h-100 d-flex flex-column justify-content-between">
                        <div className="p-4 bg-dark bg-opacity-75 text-white h-100 d-flex flex-column justify-content-between">
                          <div>
                            <div className="d-flex mb-3">
                              {facility.map((f, index) => (
                                <small
                                  key={index}
                                  className="border-end me-3 pe-3 text-white"
                                >
                                  {f.icon} {f.quantity} {f.facility}
                                </small>
                              ))}
                            </div>
                            <p className="text-white mb-3">
                              {item.description}
                            </p>
                          </div>
                          <div className="d-flex justify-content-between">
                            <Link
                              to="/reservation"
                              className="btn btn-sm btn-primary rounded py-2 px-4"
                            >
                              Réserver {/* Texte en dur ou item.yellowbtn */}
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
      <style jsx>{`
        .flip-card {
          background-color: transparent;
          width: 100%;
          height: 400px;
          perspective: 1000px;
        }
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }
        .flip-card:hover .flip-card-inner {
          transform: rotateY(180deg);
        }
        .flip-card-front,
        .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
        }
        .flip-card-back {
          transform: rotateY(180deg);
        }
      `}</style>
    </>
  );
}
