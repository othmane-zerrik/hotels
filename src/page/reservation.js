import  { useState } from "react";
import { Link } from "react-router-dom";

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkin: "",
    checkout: "",
    guests: "",
    message: "",
  });

  const [alertMsg, setAlertMsg] = useState("");


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   
    localStorage.setItem("reservation", JSON.stringify(formData));

   
    setAlertMsg("Votre réservation a été enregistrée avec succès !");

   
    setTimeout(() => setAlertMsg(""), 4000);

    // Réinitialiser le formulaire
    setFormData({
      name: "",
      email: "",
      checkin: "",
      checkout: "",
      guests: "",
      message: "",
    });
  };

  return (
    <div className="container py-5">

  
      {alertMsg && (
        <div
          className="alert alert-success text-center fw-bold"
          style={{ fontSize: "18px" }}
        >
          {alertMsg}
        </div>
      )}

      <h2 className="text-center mb-4">Reservation</h2>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <form
            className="p-4 border rounded shadow"
            onSubmit={handleSubmit}
            style={{ background: "#fff" }}
          >
            <div className="mb-3">
              <label className="form-label">Nom complet</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Date d'arrivée</label>
                <input
                  type="date"
                  name="checkin"
                  value={formData.checkin}
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Date de départ</label>
                <input
                  type="date"
                  name="checkout"
                  value={formData.checkout}
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Nombre de personnes</label>
              <select
                name="guests"
                value={formData.guests}
                className="form-select"
                onChange={handleChange}
                required
              >
                <option value="">Choisir...</option>
                <option value="1">1 personne</option>
                <option value="2">2 personnes</option>
                <option value="3">3 personnes</option>
                <option value="4">4 personnes</option>
                <option value="5">5 personnes</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Message (optionnel)</label>
              <textarea
                name="message"
                value={formData.message}
                className="form-control"
                rows="4"
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-20">
              Envoyer la Réservation
            </button>
    <Link
  to="/Paiment"
  className="btn btn-success ms-3" // bouton vert + margin-left
>
  paiyment
</Link>
          </form>
        </div>
      </div>
    </div>
  );
}
