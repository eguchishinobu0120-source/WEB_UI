import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Clock, Phone, Sparkles } from 'lucide-react';

export default function SuccessView({ data }) {
    useEffect(() => {
        // Fire confetti
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-glass success-card"
        >
            <div className="success-icon">
                <Check size={40} />
            </div>

            <h2>予約完了！</h2>
            <p className="subtitle">
                {data.date}のどこかで<br />
                <strong>{data.character}</strong> から電話がかかってくるよ！
            </p>

            <div className="info-box">
                <div className="info-item">
                    <Clock size={20} className="icon" />
                    <span>時間は... <strong>ヒミツ</strong> だよ</span>
                </div>
                <div className="info-item">
                    <Phone size={20} className="icon" />
                    <span>{data.phone} に着信するよ</span>
                </div>
            </div>

            <p className="footer-message">
                ドキドキして待っててね
                <Sparkles size={16} style={{ display: 'inline', marginLeft: 4 }} />
            </p>

            <style jsx="true">{`
        .card-glass {
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          padding: 3rem 2rem;
          box-shadow: var(--shadow-lg);
          max-width: 500px;
          margin: 0 auto;
          text-align: center;
        }
        .success-icon {
          width: 80px;
          height: 80px;
          background: var(--color-secondary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          box-shadow: 0 4px 10px rgba(181, 234, 215, 0.5);
        }
        h2 {
          color: var(--color-primary);
          margin-bottom: 0.5rem;
          font-size: 1.8rem;
        }
        .subtitle {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          color: #666;
        }
        .info-box {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border: 1px solid #EEE;
          margin-bottom: 2rem;
        }
        .info-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 1rem;
          color: #555;
        }
        .icon {
          color: var(--color-accent);
        }
        .footer-message {
          font-weight: 700;
          color: var(--color-text);
          font-size: 0.9rem;
        }
      `}</style>
        </motion.div>
    );
}
