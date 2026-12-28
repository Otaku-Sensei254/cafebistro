import { useEffect, useState } from 'react';
import { LOGO_IMAGE } from '../utils/menuImages';
import './LoadingScreen.css';

export default function LoadingScreen({ hidden = false }) {
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (hidden) return;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 92) return p;
        return Math.min(92, p + Math.random() * 18 + 8);
      });
    }, 110);
    return () => clearInterval(timer);
  }, [hidden]);

  const displayProgress = hidden ? 100 : progress;

  return (
    <div className={`loading-screen${hidden ? ' hidden' : ''}`} aria-hidden={hidden}>
      <div className="loading-content">
        <div className="brand-mark">
          <img src={LOGO_IMAGE} alt="Cafe Bistro logo" className="loading-logo-img" />
        </div>
        <h2 className="loading-title">Cafe Bistro</h2>
        <p className="loading-subtitle">Nairobi, Kenya</p>
        <div className="progress-track">
          <div className="progress-bar" style={{ width: `${displayProgress}%` }} />
        </div>
        <p className="loading-hint">Brewing something special…</p>
      </div>
    </div>
  );
}
