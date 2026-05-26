import React, { useState } from "react";
import Heading from "../components/heading";
import CommonHeading from "../components/commonheading";
import { contact } from "../data/data";
import Swal from 'sweetalert2';
export default function Contact() {
 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [alert, setAlert] = useState({ msg: "", type: "" });

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

    if (response.ok) {
     
      Swal.fire({
        icon: 'success',
        title: 'Envoyé !',
        text: 'Votre réclamation a été envoyée avec succès.',
        confirmButtonColor: '#FEA116', 
        timer: 3000,
        timerProgressBar: true,
      });
      
      setFormData({ name: "", email: "", subject: "", message: "" }); // Reset
    } else {
    
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Un problème est survenu lors de l\'envoi.',
        confirmButtonColor: '#d33'
      });
    }
  } catch (error) {
    
    Swal.fire({
      icon: 'warning',
      title: 'Serveur hors ligne',
      text: 'Impossible de joindre le serveur. Vérifiez Laragon.',
    });
  }}

  return (
    <>
      <Heading heading="Contact" title="Home" subtitle="Contact" />

      <div className="container-xxl py-5">
        <div className="container">
          <CommonHeading
            heading="Contact Us"
            subtitle="Contact "
            title="For Any Query"
          />

          {alert.msg && (
            <div className={`alert alert-${alert.type} text-center shadow-sm mb-4`}>
              {alert.msg}
            </div>
          )}

          <div className="row g-4">
            <div className="col-12">
              <div className="row gy-4">
                {contact.map((item, index) => (
                  <div className="col-md-4" key={index}>
                    <h6 className="section-title text-start text-primary text-uppercase">
                      {item.title}
                    </h6>
                    <p>
                      {item.icon} {item.email}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-md-6 wow fadeIn" data-wow-delay="0.1s">
              <iframe
                className="position-relative rounded w-100 h-100"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.123456789!2d-5.0000000!3d34.0000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM0TCsDAwJzAwLjAiTiA1wrAwMCcwMC4wIlc!5e0!3m2!1sfr!2sma!4v123456789"
                frameBorder="0"
                style={{ minHeight: "350px", border: "0" }}
                allowFullScreen=""
                aria-hidden="false"
                tabIndex="0"
              ></iframe>
            </div>

            <div className="col-md-6">
              <div className="wow fadeInUp" data-wow-delay="0.2s">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="name">Ton nom</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="email">Ton Email</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="subject"
                          placeholder="Subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                        <label htmlFor="subject">Sujet</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea
                          className="form-control"
                          placeholder="Leave a message here"
                          id="message"
                          style={{ height: "150px" }}
                          value={formData.message}
                          onChange={handleChange}
                          required
                        ></textarea>
                        <label htmlFor="message">Message</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="btn btn-primary w-100 py-3" type="submit">
                        Envoyer
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}