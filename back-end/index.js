const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();


app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', 
  database: 'hotel_db'
});

db.connect((err) => {
  if (err) console.error("Erreur de connexion MySQL:", err);
  else console.log("Connecté à la base de données MySQL");
});


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  }
});
const upload = multer({ storage: storage });


if (!fs.existsSync('./uploads')){
    fs.mkdirSync('./uploads');
}


app.get('/api/rooms', (req, res) => {
  const sql = "SELECT * FROM rooms";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});


app.post('/api/reservations', (req, res) => {
  const { name, email, checkin, checkout, guests, message } = req.body;
  const sql = "INSERT INTO reservations (name, email, checkin, checkout, guests, message) VALUES (?, ?, ?, ?, ?, ?)";
  
  db.query(sql, [name, email, checkin, checkout, guests, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erreur lors de l'enregistrement" });
    }
    res.status(200).json({ message: "Réservation enregistrée !" });
  });
});


app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    const sql = "INSERT INTO contacts (nom, email, sujet, message) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [name, email, subject, message], (err, result) => {
        if (err) {
            console.error("Erreur MySQL contact:", err);
            return res.status(500).json({ error: "Erreur lors de l'envoi" });
        }
        res.status(200).json({ message: "Message enregistré avec succès !" });
    });
});


app.get('/api/admin/reservations', (req, res) => {
  const sql = "SELECT * FROM reservations ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


app.get('/api/admin/contacts', (req, res) => {
    const sql = "SELECT * FROM contacts ORDER BY date_envoi DESC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: "Erreur récupération contacts" });
        res.json(results);
    });
});

app.post('/api/admin/rooms', upload.single('imageFile'), (req, res) => {
  console.log("Données reçues :", req.body); // <-- Ligne de test 1
  console.log("Fichier reçu :", req.file);   // <-- Ligne de test 2

  const { nom, prix, description, stars } = req.body;
  
  if (!req.file) return res.status(400).json({ error: "Pas d'image" });

  const imageURL = `/uploads/${req.file.filename}`;
  const sql = "INSERT INTO rooms (name, price, img, description, stars) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [nom, prix, imageURL, description, stars || 5], (err, result) => {
    if (err) {
      console.log("ERREUR SQL :", err);
      return res.status(500).json(err);
    }
    console.log(" RÉUSSI ! Nouvelle ligne ID :", result.insertId);
    res.json({ message: "OK" });
  });
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Serveur lancé sur http://localhost:${PORT}`);
});