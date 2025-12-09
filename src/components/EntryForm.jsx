import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, Heart, User, Sparkles } from 'lucide-react';

const characters = [
    { id: 'A', name: 'A-kun', type: 'Cool', color: '#A0C4FF', icon: '🎸' },
    { id: 'B', name: 'B-chan', type: 'Cute', color: '#FFB7B2', icon: '🎀' },
    { id: 'C', name: 'C-san', type: 'Gentle', color: '#B5EAD7', icon: '☕' },
];

export default function EntryForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        phone: '',
        character: '',
        date: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.phone && formData.character && formData.date) {
            const char = characters.find(c => c.id === formData.character);
            onSubmit({ ...formData, characterName: char ? char.name : '' });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-glass"
        >
            <div className="header">
                <Sparkles className="icon-sparkle" size={24} />
                <h2>エントリー</h2>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label><Phone size={18} /> 電話番号</label>
                    <input
                        type="tel"
                        placeholder="090-0000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        pattern="[\d-]+"
                    />
                </div>

                <div className="form-group">
                    <label><Heart size={18} /> 推しを選択</label>
                    <div className="character-grid">
                        {characters.map((char) => (
                            <div
                                key={char.id}
                                className={`character-card ${formData.character === char.id ? 'selected' : ''}`}
                                onClick={() => setFormData({ ...formData, character: char.id })}
                                style={{ '--char-color': char.color }}
                            >
                                <div className="char-icon">{char.icon}</div>
                                <div className="char-name">{char.name}</div>
                                <div className="char-type">{char.type}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label><Calendar size={18} /> 希望日</label>
                    <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                        min={new Date().toISOString().split('T')[0]}
                    />
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="submit-btn"
                >
                    予約する
                </motion.button>
            </form>

            <style jsx="true">{`
        .card-glass {
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          padding: 2.5rem;
          box-shadow: var(--shadow-lg);
          max-width: 500px;
          margin: 0 auto;
        }
        .header {
          text-align: center;
          margin-bottom: 2rem;
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .icon-sparkle {
          color: var(--color-primary);
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          color: var(--color-text);
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }
        input {
          width: 100%;
          padding: 0.8rem 1rem;
          border: 2px solid #EEE;
          border-radius: 12px;
          font-size: 1rem;
          background: white;
          transition: 0.2s;
          box-sizing: border-box;
          outline: none;
        }
        input:focus {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 4px rgba(255, 154, 162, 0.1);
        }
        .character-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.8rem;
        }
        .character-card {
          background: white;
          border: 2px solid #EEE;
          border-radius: 16px;
          padding: 1rem 0.5rem;
          text-align: center;
          cursor: pointer;
          transition: 0.2s;
        }
        .character-card:hover {
          transform: translateY(-2px);
          border-color: var(--char-color);
        }
        .character-card.selected {
          border-color: var(--char-color);
          background: #FDFDFD;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          transform: translateY(-2px);
        }
        .char-icon {
          font-size: 1.8rem;
          margin-bottom: 0.2rem;
        }
        .char-name {
          font-weight: 700;
          font-size: 0.9rem;
          color: #444;
        }
        .char-type {
          font-size: 0.75rem;
          color: #888;
        }
        .submit-btn {
          width: 100%;
          padding: 1rem;
          background: var(--color-primary);
          color: white;
          border: none;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 700;
          margin-top: 1rem;
          box-shadow: 0 4px 15px rgba(255, 154, 162, 0.4);
        }
        .submit-btn:hover {
          background: var(--color-primary-hover);
        }
      `}</style>
        </motion.div>
    );
}
