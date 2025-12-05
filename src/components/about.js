import { about } from "../data/data";

export default function About() {
  return (
    <>
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h6 className="section-title text-start text-primary text-uppercase">
                À propos
              </h6>
              <h1 className="mb-4">
                Bienvenue à{" "}
                <span className="text-primary text-uppercase">Barcelo</span>
              </h1>
              <p className="mb-4">
                Notre hôtel vous ouvre ses portes dans une ambiance chaleureuse,
                conviviale et familiale. Nous mettons tout en œuvre pour que
                vous vous sentiez comme chez vous dès votre arrivée. Profitez de
                chambres confortables, d’un service attentionné et d’un cadre
                agréable pensé pour votre bien-être.
              </p>
              <div className="row g-3 pb-4">
                {about.map((item, key) => (
                  <div className="col-sm-4 wow fadeIn" data-wow-delay="0.1s">
                    <div className="border rounded p-1">
                      <div className="border rounded text-center p-4">
                        {item.icon}
                        <h2 className="mb-1" data-toggle="counter-up">
                          {item.count}
                        </h2>
                        <p className="mb-0">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <a
                className="btn btn-primary py-3 px-5 mt-2"
                href="https://www.google.com/search?q=barcelo&oq=barcelo&gs_lcrp=EgZjaHJvbWUyCQgAEEUYORiABDINCAEQLhiDARixAxiABDIGCAIQRRhAMhYIAxAuGK8BGMcBGIAEGJgFGJkFGJ4FMhAIBBAAGIMBGLEDGIAEGIoFMg0IBRAAGIMBGLEDGIAEMhAIBhAAGIMBGLEDGIAEGIoFMhAIBxAAGIMBGLEDGIAEGIoF0gEJODMyN2owajE1qAIIsAIB8QWkdodA0sXajw&sourceid=chrome&ie=UTF-8"
              >
                Découvrir plus
              </a>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-6 text-end">
                  <img
                    className="img-fluid rounded w-75 wow zoomIn"
                    data-wow-delay="0.1s"
                    src="/assets/img/about-2.jpg"
                    style={{ marginTop: "25%" }}
                  />
                </div>
                <div className="col-6 text-start">
                  <img
                    className="img-fluid rounded w-100 wow zoomIn"
                    data-wow-delay="0.3s"
                    src="/assets/img/about-2.jpg"
                  />
                </div>
                <div className="col-6 text-end">
                  <img
                    className="img-fluid rounded w-50 wow zoomIn"
                    data-wow-delay="0.5s"
                    src="/assets/img/about-3.jpg"
                  />
                </div>
                <div className="col-6 text-start">
                  <img
                    className="img-fluid rounded w-75 wow zoomIn"
                    data-wow-delay="0.7s"
                    src="/assets/img/about-4.jpg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
