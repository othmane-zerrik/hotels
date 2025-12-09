import { useState, useMemo } from 'react';
import { motion, useAnimation } from 'framer-motion';

const CreditCard = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });

  const controls = useAnimation();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({ ...cardDetails, [name]: value });
    controls.start({ scale: [1, 1.1, 1], transition: { duration: 0.3 } });
  };

  const handleFocus = (field) => {
    setIsFlipped(field === 'cvv');
  };

  const cardVariants = {
    front: { rotateY: 0, scale: 1 },
    back: { rotateY: 180, scale: 1.05 },
    hover: { scale: 1.1, rotateX: 10, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' },
    drag: { rotateY: 45, scale: 0.9 }
  };

  const hologramVariants = {
    idle: { opacity: 0.5 },
    active: { opacity: 1, scale: 1.2, transition: { repeat: Infinity, duration: 2 } }
  };
  {/* le compte doit etre separe par des espace entre chaque 4 nbr et le reste completer par des etoile */}
  const formattedNumber = useMemo(() => {
    return cardDetails.number.replace(/(\d{4})(?=\d)/g, '$1 ').padEnd(19, '*');
  }, [cardDetails.number]);

  return (
    <div
      style={{
        perspective: '1200px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        padding: '20px'
      }}
    >
      {/*motion div permet d utiliser animatuion css dans code reacr*/}
      {/* Carte */}
      <motion.div
        style={{
          width: '350px',
          height: '200px',
          position: 'relative',
          transformStyle: 'preserve-3d',
          cursor: 'grab'
        }}
        variants={cardVariants}
        animate={isFlipped ? 'back' : 'front'}
        whileHover="hover"
        whileDrag="drag"
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        onClick={() => setIsFlipped(!isFlipped)}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Face Avant */}
        <motion.div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            background: 'linear-gradient(135deg, #eac566ff 0%, #764ba2 100%)',
            borderRadius: '15px',
            padding: '20px',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}
        >
          {/*motion div permet d utiliser animatuion css dans code reacr*/}
          <motion.div
            style={{
              width: '40px',
              height: '30px',
              background: 'gold',
              borderRadius: '5px',
              alignSelf: 'flex-end'
            }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          />
          <motion.div animate={controls}>
            Numéro : {formattedNumber}
          </motion.div>
          <div>Nom : {cardDetails.name || 'Votre Nom'}</div>
          <div>Expiration : {cardDetails.expiry || 'MM/AA'}</div>

          <motion.div
            style={{
              position: 'absolute',
              top: '10%',
              left: '10%',
              width: '80%',
              height: '80%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
              borderRadius: '15px',
              pointerEvents: 'none'
            }}
            variants={hologramVariants}
            initial="idle"
            whileHover="active"
          />
        </motion.div>

        {/* Face Arrière */}
        <motion.div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5b357ff 100%)',
            borderRadius: '15px',
            padding: '20px',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}
        >
          <div
            style={{
              background: 'black',
              height: '50px',
              width: '100%',
              marginBottom: '10px',
              borderRadius: '5px'
            }}
          ></div>
          <motion.div animate={controls}>
            CVV : {cardDetails.cvv || '***'}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Formulaire */}
      <motion.form
        style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <motion.input
          type="text"
          name="number"
          placeholder="Numéro de Carte"
          value={cardDetails.number}
          maxLength="16"
          onChange={handleInputChange}
          onFocus={() => handleFocus('number')}
          whileFocus={{ scale: 1.05, borderColor: '#667eea', boxShadow: '0 0 10px rgba(102,126,234,0.5)' }}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' }}
        />

        <motion.input
          type="text"
          name="name"
          placeholder="Nom"
          value={cardDetails.name}
          onChange={handleInputChange}
          onFocus={() => handleFocus('name')}
          whileFocus={{ scale: 1.05, borderColor: '#667eea', boxShadow: '0 0 10px rgba(102,126,234,0.5)' }}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' }}
        />

        <motion.input
          type="text"
          name="expiry"
          placeholder="Expiration (MM/AA)"
          value={cardDetails.expiry}
          maxLength="5"
          onChange={handleInputChange}
          onFocus={() => handleFocus('expiry')}
          whileFocus={{ scale: 1.05, borderColor: '#667eea', boxShadow: '0 0 10px rgba(102,126,234,0.5)' }}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' }}
        />

        <motion.input
          type="text"
          name="cvv"
          placeholder="CVV"
          value={cardDetails.cvv}
          maxLength="3"
          onChange={handleInputChange}
          onFocus={() => handleFocus('cvv')}
          whileFocus={{ scale: 1.05, borderColor: '#667eea', boxShadow: '0 0 10px rgba(102,126,234,0.5)' }}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' }}
        />
      </motion.form>

      {/* Bouton simple */}
      <motion.button
        style={{
          marginTop: '20px',
          padding: '15px 30px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '25px',
          fontSize: '18px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => alert("Paiement cliqué")}
      >
        Payer Maintenant
      </motion.button>
    </div>
  );
};

export default CreditCard;
