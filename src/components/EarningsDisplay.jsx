import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { translations } from '../constants';

const EarningsDisplay = ({ monthlySalary, currency, language, onReset }) => {
    const [earnings, setEarnings] = useState(0);
    const [elapsedStr, setElapsedStr] = useState("00:00:00");
    const [toast, setToast] = useState(null);
    const [isFlashing, setIsFlashing] = useState(false);
    const triggeredMilestones = useRef(new Set());
    const startTime = useRef(Date.now());

    const t = translations[language];

    // Rate calculation
    const hourlyRate = monthlySalary / 160;
    const perSecondRate = hourlyRate / 3600;
    const perMsRate = perSecondRate / 1000;

    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            const elapsed = now - startTime.current;

            // Earnings
            const currentEarnings = elapsed * perMsRate;
            setEarnings(currentEarnings);
            checkMilestones(currentEarnings);

            // Elapsed Time String
            const totalSeconds = Math.floor(elapsed / 1000);
            const hh = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
            const mm = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
            const ss = String(totalSeconds % 60).padStart(2, '0');
            setElapsedStr(`${hh}:${mm}:${ss}`);
        }, 10);

        return () => clearInterval(interval);
    }, [perMsRate]);

    const checkMilestones = (amount) => {
        let milestones = [];
        if (currency.code === 'USD') {
            milestones = [1, 5, 10, 50, 100, 500, 1000];
        } else if (currency.code === 'UZS') {
            milestones = [1000, 10000, 100000, 1000000, 10000000];
        } else {
            milestones = [
                monthlySalary * 0.0001,
                monthlySalary * 0.001,
                monthlySalary * 0.01,
                monthlySalary * 0.1
            ].filter(m => m >= 1);
        }

        for (const m of milestones) {
            if (amount >= m && !triggeredMilestones.current.has(m)) {
                triggerCelebration(m);
                break;
            }
        }
    };

    const triggerCelebration = (milestoneValue) => {
        triggeredMilestones.current.add(milestoneValue);

        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#00ff88', '#ffffff', '#00aa55'],
        });

        const messages = [t.milestoneHit, t.milestoneRecord, t.milestoneRoll];
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        const formattedAmount = `${milestoneValue.toLocaleString()} ${currency.code}`;
        setToast(randomMsg.replace('{amount}', formattedAmount));

        setTimeout(() => setToast(null), 3000);

        setIsFlashing(true);
        setTimeout(() => setIsFlashing(false), 500);
    };

    return (
        <>
            <div className="toast-container">
                {toast && <div className="toast">{toast}</div>}
            </div>

            <div className="magic-view">
                <div className="earnings-container">
                    <div className="divider" style={{ margin: '1.5rem auto' }}></div>

                    <h2 className="earnings-title small">{t.earned}</h2>

                    <div className={`money-display ${isFlashing ? 'milestone-flash' : ''}`}>
                        <div className="amount-row">
                            <span className="currency">{currency.symbol}</span>
                            <span className="amount">
                                {earnings.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })}
                            </span>
                            <span className="elapsed-mini">
                                {language === 'uz' ? `${elapsedStr} ${t.inTime}` : `${t.inTime} ${elapsedStr}`}
                            </span>
                        </div>
                    </div>

                    <div className="per-second-display">
                        + {currency.symbol}{perSecondRate.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 4,
                        })} {t.perSecond}
                    </div>

                    <p className="earnings-subtitle">
                        {t.basedOn
                            .replace('{salary}', monthlySalary.toLocaleString())
                            .replace('{currency}', currency.code)}
                    </p>
                </div>

                <div className="share-group">
                    <button className="btn-reset" onClick={onReset}>
                        {t.reset}
                    </button>
                </div>
            </div>
        </>
    );
};

export default EarningsDisplay;
