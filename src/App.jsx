import React, { useState } from 'react';
import Clock from './components/Clock';
import SalaryForm from './components/SalaryForm';
import EarningsDisplay from './components/EarningsDisplay';
import { translations } from './constants';
import './App.css';

const Logo = () => (
  <svg viewBox="0 0 32 32" className="logo-icon">
    <path d="M16 2 L26 8 L26 24 L16 30 L6 24 L6 8 Z" fill="#6B46C1" />
    <path d="M16 4 L24 8.8 L24 23.2 L16 28 L8 23.2 L8 8.8 Z" fill="#7C3AED" />
    <path d="M17 7 L9 17 H15 L14 25 L22 15 H16 L17 7 Z" fill="#FBBF24" />
  </svg>
);

function App() {
  const [showForm, setShowForm] = useState(false);
  const [salaryData, setSalaryData] = useState(null);
  const [language, setLanguage] = useState('uz');

  const t = translations[language];

  const handleCalcMagic = (amount, currency) => {
    setSalaryData({ amount, currency });
    setShowForm(false);
  };

  return (
    <div className="app-container">
      <header className="header fade-in">
        <div className="branding">
          <Logo />
          <div className="brand-name-group">
            <span className="brand-text">salarycalc.uz</span>
            <span className="brand-tagline">{t.tagline}</span>
          </div>
        </div>

        <div className="language-switcher glass-panel">
          <button
            className={language === 'uz' ? 'active' : ''}
            onClick={() => setLanguage('uz')}
          >
            UZ
          </button>
          <button
            className={language === 'ru' ? 'active' : ''}
            onClick={() => setLanguage('ru')}
          >
            RU
          </button>
          <button
            className={language === 'en' ? 'active' : ''}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
        </div>
      </header>

      <main className="content">
        <div className="main-logo-container fade-in">
          <Logo />
        </div>
        <Clock />

        {!salaryData ? (
          <>
            {!showForm && (
              <button
                className="btn-calc fade-in"
                onClick={() => setShowForm(true)}
              >
                {t.calculate}
              </button>
            )}
            {showForm && (
              <SalaryForm
                onSubmit={handleCalcMagic}
                onCancel={() => setShowForm(false)}
                language={language}
              />
            )}
          </>
        ) : (
          <EarningsDisplay
            monthlySalary={salaryData.amount}
            currency={salaryData.currency}
            language={language}
            onReset={() => setSalaryData(null)}
          />
        )}
      </main>

      <footer className="footer fade-in">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

export default App;
