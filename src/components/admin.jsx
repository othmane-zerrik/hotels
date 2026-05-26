import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [activeTab, setActiveTab] = useState('reservations'); 

  const [reservations, setReservations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newRoom, setNewRoom] = useState({ nom: '', prix: '', description: '', stars: 5 });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const loadData = () => {
    fetch("http://localhost:5000/api/admin/reservations")
      .then(res => res.json())
      .then(data => setReservations(data));

    fetch("http://localhost:5000/api/admin/contacts")
      .then(res => res.json())
      .then(data => setMessages(data));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === "admin") {
      setIsAuthenticated(true);
      Swal.fire({ icon: 'success', title: 'Bienvenue', timer: 1500, showConfirmButton: false });
    } else {
      Swal.fire({ icon: 'error', title: 'Erreur', text: 'Mot de passe incorrect' });
    }
  };

  const handleAddRoom = (e) => {
    e.preventDefault();
    if (!imageFile) return Swal.fire('Attention', 'Sélectionnez une image', 'warning');

    const formData = new FormData();
    formData.append('nom', newRoom.nom);
    formData.append('prix', newRoom.prix);
    formData.append('description', newRoom.description);
    formData.append('stars', newRoom.stars);
    formData.append('imageFile', imageFile);

    fetch("http://localhost:5000/api/admin/rooms", { method: "POST", body: formData })
      .then(res => res.json())
      .then(() => {
        Swal.fire('Succès', 'Chambre ajoutée !', 'success');
        setNewRoom({ nom: '', prix: '', description: '', stars: 5 });
        setImageFile(null);
      });
  };

  if (!isAuthenticated) {
    return (
      <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
        <div className="col-md-4 card shadow p-4 border-0 text-center">
          <h2 className="mb-4">Connexion Admin</h2>
          <form onSubmit={handleLogin}>
            <input type="password" className="form-control mb-3" placeholder="Mot de passe" onChange={(e) => setPasswordInput(e.target.value)} required />
            <button className="btn btn-primary w-100 py-2">Entrer</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-5 px-4">
      <div className="d-flex justify-content-between align-items-center mb-4 bg-white p-3 rounded shadow-sm">
        <h2 className="m-0 text-primary"><i className="fa fa-user-shield me-2"></i>Administration Hôtel</h2>
        <button className="btn btn-danger btn-sm" onClick={() => setIsAuthenticated(false)}>Déconnexion</button>
      </div>

    
      <ul className="nav nav-pills nav-fill mb-4 shadow-sm bg-white p-2 rounded">
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'reservations' ? 'active' : ''}`} onClick={() => setActiveTab('reservations')}>
            <i className="fa fa-calendar-check me-2"></i>Réservations
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'messages' ? 'active' : ''}`} onClick={() => setActiveTab('messages')}>
            <i className="fa fa-envelope me-2"></i>Réclamations
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'addRoom' ? 'active' : ''}`} onClick={() => setActiveTab('addRoom')}>
            <i className="fa fa-plus-circle me-2"></i>Ajouter une Chambre
          </button>
        </li>
      </ul>

     
      <div className="tab-content">
        
       
        {activeTab === 'reservations' && (
          <div className="card border-0 shadow-sm animate__animated animate__fadeIn">
            <div className="card-body">
              <h3>Liste des Réservations</h3>
              <div className="table-responsive">
                <table className="table table-hover mt-3">
                  <thead className="table-light">
                    <tr><th>Client</th><th>Email</th><th>Arrivée</th><th>Départ</th><th>Guests</th></tr>
                  </thead>
                  <tbody>
                    {reservations.map(res => (
                      <tr key={res.id}>
                        <td>{res.name}</td><td>{res.email}</td>
                        <td>{new Date(res.checkin).toLocaleDateString()}</td>
                        <td>{new Date(res.checkout).toLocaleDateString()}</td>
                        <td>{res.guests}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

       
        {activeTab === 'messages' && (
          <div className="card border-0 shadow-sm animate__animated animate__fadeIn">
            <div className="card-body">
              <h3>Réclamations Clients</h3>
              <div className="table-responsive">
                <table className="table table-hover mt-3">
                  <thead className="table-light">
                    <tr><th>Date</th><th>Nom</th><th>Sujet</th><th>Message</th></tr>
                  </thead>
                  <tbody>
                    {messages.map(m => (
                      <tr key={m.id}>
                        <td>{new Date(m.date_envoi).toLocaleDateString()}</td>
                        <td>{m.nom}</td>
                        <td><span className="badge bg-info text-dark">{m.sujet}</span></td>
                        <td>{m.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

     
        {activeTab === 'addRoom' && (
          <div className="col-md-8 mx-auto animate__animated animate__fadeIn">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h3>Nouvelle Chambre</h3>
                <form onSubmit={handleAddRoom} className="row g-3 mt-2">
                  <div className="col-md-6">
                    <label className="form-label">Nom</label>
                    <input type="text" className="form-control" onChange={(e) => setNewRoom({...newRoom, nom: e.target.value})} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Prix (DH)</label>
                    <input type="text" className="form-control" onChange={(e) => setNewRoom({...newRoom, prix: e.target.value})} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Image (PC)</label>
                    <input type="file" className="form-control" onChange={(e) => setImageFile(e.target.files[0])} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" rows="3" onChange={(e) => setNewRoom({...newRoom, description: e.target.value})}></textarea>
                  </div>
                  <button className="btn btn-success fw-bold py-2">Enregistrer</button>
                </form>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}