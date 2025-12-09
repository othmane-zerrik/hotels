import { useState } from "react";
import { motion } from "framer-motion";

const HotelReclamationForm = () => {
  const [isPulled, setIsPulled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    room: "",
    complaint: "",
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
    alert("Réclamation soumise ! Merci pour votre feedback.");
    setFormData({ name: "", email: "", room: "", complaint: "" });
    setIsPulled(false);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        padding: "20px",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* -------- LAMPE ULTRA-MODERNE -------- */}
      <div style={{ position: "relative", marginBottom: "40px" }}>
        {/* Glow mural */}
        <motion.div
          animate={{ opacity: isPulled ? 0.6 : 0.15 }}
          transition={{ duration: 0.6 }}
          style={{
            position: "absolute",
            width: "280px",
            height: "260px",
            borderRadius: "50%",
            background: isPulled
              ? "radial-gradient(circle, rgba(255,225,150,0.6) 0%, rgba(255,200,120,0.15) 60%, transparent 100%)"
              : "radial-gradient(circle, rgba(180,180,180,0.25) 0%, transparent 70%)",
            filter: "blur(25px)",
            top: "-40px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: -1,
          }}
        />

        {/* Base circulaire */}
        <motion.div
          style={{
            width: "110px",
            height: "18px",
            borderRadius: "40px",
            background:
              "linear-gradient(135deg, #E1C16E 0%, #CFA84A 50%, #8A6D2F 100%)",
            margin: "0 auto",
            boxShadow: "0 8px 25px rgba(0,0,0,0.5)",
          }}
        />

        {/* Tige métallique */}
        <motion.div
          style={{
            width: "6px",
            height: "95px",
            margin: "0 auto",
            background:
              "linear-gradient(180deg, #EAD8A6 0%, #C9A64E 70%, #876C2B 100%)",
            borderRadius: "5px",
            boxShadow: isPulled
              ? "0 0 18px rgba(255,215,140,0.9)"
              : "0 4px 12px rgba(0,0,0,0.4)",
          }}
          animate={{ scaleY: isPulled ? 1.05 : 1 }}
          transition={{ duration: 0.4 }}
        />

        {/* Abat-jour LED moderne */}
        <motion.div
          style={{
            width: "180px",
            height: "55px",
            background:
              "linear-gradient(135deg, #ffffff 0%, #f3f3f3 60%, #e5e5e5 100%)",
            margin: "0 auto",
            borderRadius: "14px",
            border: "4px solid #D4AF37",
            boxShadow: isPulled
              ? "0 0 40px rgba(255,220,140,0.95)"
              : "0 6px 25px rgba(0,0,0,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "12px",
            fontWeight: "600",
            letterSpacing: "1px",
            color: "#555",
            textTransform: "uppercase",
            backdropFilter: "blur(6px)",
          }}
          animate={{ y: isPulled ? -6 : 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          LUMINA TECH
        </motion.div>

        {/* Cordon à tirer */}
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 100 }}
          onDragEnd={handleDragEnd}
          style={{
            width: "3px",
            height: "140px",
            background:
              "linear-gradient(180deg, #CFCFCF 0%, #CEB566 80%, #B89A3C 100%)",
            margin: "10px auto 0",
            borderRadius: "2px",
            cursor: "grab",
            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          }}
          whileDrag={{
            background:
              "linear-gradient(180deg, #FFD671 0%, #FFC04A 80%, #E3A328 100%)",
            scaleX: 1.2,
          }}
        >
          {/* Bouton rond */}
          <div
            style={{
              width: "18px",
              height: "18px",
              background:
                "linear-gradient(135deg, #F6DFA4 0%, #E7BE5A 50%, #B38A30 100%)",
              borderRadius: "50%",
              margin: "0 auto",
              marginTop: "120px",
              boxShadow: "0 3px 8px rgba(0,0,0,0.4)",
            }}
          />
        </motion.div>

        <p
          style={{
            textAlign: "center",
            marginTop: "10px",
            fontSize: "14px",
            color: "#dddddd",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Tirez pour activer la lampe et afficher le formulaire
        </p>
      </div>

      {/* -------- FORMULAIRE DE RÉCLAMATION -------- */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ y: 200, opacity: 0 }}
        animate={isPulled ? { y: -200, opacity: 1 } : { y: 200, opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          background: "rgba(255, 255, 255, 0.1)",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          backdropFilter: "blur(10px)",
          width: "100%",
          maxWidth: "500px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          fontFamily: "Arial, sans-serif",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#FFD700",
          }}
        >
          Réclamation Client Hôtel
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Votre Nom"
          value={formData.name}
          onChange={handleInputChange}
          required
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            background: "rgba(255, 255, 255, 0.8)",
            color: "#333",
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
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            background: "rgba(255, 255, 255, 0.8)",
            color: "#333",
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
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            background: "rgba(255, 255, 255, 0.8)",
            color: "#333",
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
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            background: "rgba(255, 255, 255, 0.8)",
            color: "#333",
            resize: "vertical",
          }}
        />

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: "15px",
            background:
              "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
            color: "#333",
            border: "none",
            borderRadius: "25px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
          }}
        >
          Soumettre Réclamation
        </motion.button>
      </motion.form>
    </div>
  );
};

export default HotelReclamationForm;