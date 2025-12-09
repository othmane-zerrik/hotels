import "./RotatingCarousel.css";

export default function RotatingCarousel() {
  return (
    <div className="carousel-3d-container">
      <div className="carousel-3d">
        <div className="item"><img src="/assets/img/about-3.jpg" /></div>
        <div className="item"><img src="/assets/img/about-2.jpg" /></div>
        <div className="item"><img src="/assets/img/about-3.jpg" /></div>
        <div className="item"><img src="/assets/img/about-4.jpg" /></div>
      </div>
    </div>
  );
}