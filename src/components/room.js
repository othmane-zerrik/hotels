import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import CommonHeading from "./commonheading";
import { facility, roomItems } from "../data/data";
import { Link } from "react-router-dom";

export default function Rooms() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <>
      <div className="container-xxl py-5">
        <div className="container">
          <CommonHeading
            heading="Our Rooms"
            title="Rooms"
            subtitle="Explore Our"
          />

          {/* SLIDER */}
          <Slider {...settings}>
            {roomItems.map((item, key) => (
              <div key={key} className="p-2">
                <div className="flip-card">
                  <div className="flip-card-inner">
                    {/*face de  */}
                    <div className="flip-card-front">
                      <div className="room-item shadow rounded overflow-hidden">
                        <div className="position-relative">
                          <img className="img-fluid" src={item.img} alt="img" />
                          <small className="position-absolute start-0 top-100 translate-middle-y bg-primary text-white rounded py-1 px-3 ms-4">
                            {item.price}
                          </small>
                        </div>
                        <div className="p-4 mt-2">
                          <div className="d-flex justify-content-between mb-3">
                            <h5 className="mb-0">{item.name}</h5>
                            <div className="ps-2">{item.star}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ariere card*/}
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
                              {facility.map((item, index) => (
                                <small
                                  key={index}
                                  className="border-end me-3 pe-3 text-white"
                                >
                                  {item.icon}
                                  {item.quantity} {item.facility}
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
                              {item.yellowbtn}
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

      {/* Add this CSS to your stylesheet or component */}
      <style jsx>{`
        .flip-card {
          background-color: transparent;
          width: 100%;
          height: 400px; /* Adjust height as needed */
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
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }

        .flip-card-back {
          transform: rotateY(180deg);
        }
      `}</style>
    </>
  );
}
