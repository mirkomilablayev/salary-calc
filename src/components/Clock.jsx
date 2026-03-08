import React, { useState, useEffect } from 'react';

const Clock = ({ elapsedFrom, variant = 'large' }) => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    if (elapsedFrom) {
      const diff = Math.max(0, now - elapsedFrom);
      const seconds = Math.floor(diff / 1000);
      const hh = String(Math.floor(seconds / 3600)).padStart(2, '0');
      const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
      const ss = String(seconds % 60).padStart(2, '0');
      return { hh, mm, ss };
    } else {
      const date = new Date(now);
      const hh = String(date.getHours()).padStart(2, '0');
      const mm = String(date.getMinutes()).padStart(2, '0');
      const ss = String(date.getSeconds()).padStart(2, '0');
      return { hh, mm, ss };
    }
  };

  const { hh, mm, ss } = formatTime();

  return (
    <div className={`clock-container fade-in ${variant}`}>
      <div className="time-display">
        <span className="digit">{hh}</span>
        <span className="separator">:</span>
        <span className="digit">{mm}</span>
        <span className="separator">:</span>
        <span className="digit">{ss}</span>
      </div>
    </div>
  );
};

export default Clock;
