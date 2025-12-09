import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EntryForm from './components/EntryForm';
import SuccessView from './components/SuccessView';
import './App.css';

function App() {
  const [step, setStep] = useState('entry'); // 'entry' or 'success'
  const [data, setData] = useState(null);

  const handleEntrySubmit = (formData) => {
    // In a real app, this is where we would send data to the backend API.
    // For now, we simulate the "save" and random time generation locally for display.
    console.log('Submitting data:', formData);
    setData(formData);
    setStep('success');
  };

  return (
    <div className="container">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '3rem' }}
      >
        <h1 style={{ color: '#4A4A4A', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Oshi-Call
          <span style={{ fontSize: '1rem', display: 'block', color: '#888', fontWeight: 400, marginTop: '0.5rem' }}>
            〜推しから突然、電話がかかってくる。〜
          </span>
        </h1>
      </motion.header>

      <AnimatePresence mode="wait">
        {step === 'entry' ? (
          <motion.div
            key="entry"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
          >
            <EntryForm onSubmit={handleEntrySubmit} />
          </motion.div>
        ) : (
          <motion.div
            key="success"
            exit={{ opacity: 0, scale: 0.95 }}
          >
            {/* We pass characterName instead of ID for display if available */}
            <SuccessView data={{ ...data, character: data.characterName || data.character }} />
          </motion.div>
        )}
      </AnimatePresence>

      <footer style={{ textAlign: 'center', marginTop: '4rem', color: '#BBB', fontSize: '0.8rem' }}>
        © 2025 Oshi-Call Project
      </footer>
    </div>
  );
}

export default App;
