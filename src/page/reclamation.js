import  { useState } from 'react';
import { motion } from 'framer-motion';

const HotelReclamationForm = () => {
  const [isPulled, setIsPulled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    room: '',
    complaint: ''
  });

  const handleDragEnd = (event, info) => {
    if (info.offset.y > 50) {
      setIsPulled(true);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Réclamation soumise ! Merci pour votre feedback.');
    setFormData({ name: '', email: '', room: '', complaint: '' });
    setIsPulled(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', padding: '20px', color: 'white' }}>
      {/* Lampe Moderne */}
      <div style={{ position: 'relative', marginBottom: '50px' }}>
        {/* Base de la Lampe (métallique) */}
        <motion.div
          style={{
            width: '80px',
            height: '20px',
            background: 'linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)',
            borderRadius: '10px',
            margin: '0 auto',
            boxShadow: '0 5px 15px rgba(0,0,0,0.5)'
          }}
        ></motion.div>

        {/* Corps de la Lampe (cylindrique moderne) */}
        <motion.div
          style={{
            width: '60px',
            height: '120px',
            background: 'linear-gradient(135deg, #E8E8E8 0%, #B0B0B0 100%)',
            borderRadius: '30px',
            margin: '10px auto 0',
            position: 'relative',
            boxShadow: isPulled ? '0 0 30px #FFD700, 0 0 60px #FFD700' : '0 5px 15px rgba(0,0,0,0.3)',
            border: '2px solid #D4AF37'
          }}
          animate={{ scale: isPulled ? 1.05 : 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* LED/Glow Interne */}
          <motion.div
            style={{
              position: 'absolute',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '30px',
              height: '30px',
              background: isPulled ? 'radial-gradient(circle, #FFD700 0%, #FFA500 50%, transparent 100%)' : 'transparent',
              borderRadius: '50%',
              filter: 'blur(5px)'
            }}
            animate={{ opacity: isPulled ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          ></motion.div>

          {/* Ligne de Design (moderne) */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '10px',
            width: '40px',
            height: '2px',
            background: '#D4AF37',
            borderRadius: '1px'
          }}></div>
        </motion.div>

        {/* Cordon (tiré vers le bas) */}
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 100 }}
          onDragEnd={handleDragEnd}
          style={{
            width: '3px',
            height: '150px',
            background: 'linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)',
            margin: '10px auto 0',
            borderRadius: '2px',
            cursor: 'grab',
            boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
          }}
          whileDrag={{ scaleY: 1.1, background: '#FFD700' }}
        >
          {/* Boucle en bas (stylisée) */}
          <div style={{
            width: '15px',
            height: '15px',
            background: 'linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)',
            borderRadius: '50%',
            margin: '0 auto',
            marginTop: '135px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
          }}></div>
        </motion.div>

        <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', fontFamily: 'Arial, sans-serif' }}>
          Tirez le cordon pour allumer la lampe et afficher le formulaire
        </p>
      </div>

      {/* Formulaire (monte à la place de la lampe) */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ y: 200, opacity: 0 }} // Commence en bas
        animate={isPulled ? { y: -200, opacity: 1 } : { y: 200, opacity: 0 }} // Monte vers la lampe
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          backdropFilter: 'blur(10px)',
          width: '100%',
          maxWidth: '500px',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
          fontFamily: 'Arial, sans-serif',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#FFD700' }}>Réclamation Client Hôtel</h2>

        <input
          type="text"
          name="name"
          placeholder="Votre Nom"
          value={formData.name}
          onChange={handleInputChange}
          required
          style={{
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
            background: 'rgba(255, 255, 255, 0.8)',
            color: '#333'
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Votre Email"
          value={formData.email}
          onChange={handleInputChange}
          required
          style={{
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
            background: 'rgba(255, 255, 255, 0.8)',
            color: '#333'
          }}
        />

        <input
          type="text"
          name="room"
          placeholder="Numéro de Chambre"
          value={formData.room}
          onChange={handleInputChange}
          required
          style={{
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
            background: 'rgba(255, 255, 255, 0.8)',
            color: '#333'
          }}
        />

        <textarea
          name="complaint"
          placeholder="Décrivez votre réclamation..."
          value={formData.complaint}
          onChange={handleInputChange}
          required
          rows="5"
          style={{
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
            background: 'rgba(255, 255, 255, 0.8)',
            color: '#333',
            resize: 'vertical'
          }}
        />

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: '15px',
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
            color: '#333',
            border: 'none',
            borderRadius: '25px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
          }}
        >
          Soumettre Réclamation
        </motion.button>
      </motion.form>
    </div>
  );
};

export default HotelReclamationForm;
