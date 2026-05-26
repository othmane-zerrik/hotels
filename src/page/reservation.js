import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkin: "",
    checkout: "",
    guests: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Succès",
          text: "Votre réservation a été enregistrée avec succès",
          timer: 3000,
          showConfirmButton: false,
        });

        setFormData({
          name: "",
          email: "",
          checkin: "",
          checkout: "",
          guests: "",
          message: "",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Erreur",
          text: "Erreur lors de l'enregistrement",
        });
      }
    } catch (error) {
      console.error("Erreur:", error);

      Swal.fire({
        icon: "error",
        title: "Serveur indisponible",
        text: "Le serveur est hors ligne",
      });
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Réservation</h2>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <form
            className="p-4 border rounded shadow"
            onSubmit={handleSubmit}
            style={{ background: "#fff" }}
          >
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="Nom complet"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="Email"
              required
            />

            <div className="row">
              <div className="col-md-6 mb-3">
                <input
                  type="date"
                  name="checkin"
                  value={formData.checkin}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <input
                  type="date"
                  name="checkout"
                  value={formData.checkout}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
            </div>

            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="form-select mb-3"
              required
            >
              <option value="">Choisir...</option>
              <option value="1">1 personne</option>
              <option value="2">2 personnes</option>
              <option value="3">3 personnes</option>
              <option value="4">4 personnes</option>
              <option value="5">5 personnes</option>
            </select>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="form-control mb-3"
              rows="4"
              placeholder="Message"
            />

            <div className="d-flex align-items-center">
              <button type="submit" className="btn btn-primary">
                Envoyer la Réservation
              </button>

              <Link to="/Paiment" className="btn btn-success ms-3">
                Paiement
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}