import React, { useState, useEffect, useRef } from 'react';
import { translations, groupedCurrencies, currencies } from '../constants';

const SalaryForm = ({ onSubmit, onCancel, language }) => {
    const [salary, setSalary] = useState('');
    const [currencyCode, setCurrencyCode] = useState(currencies[0].code);
    const inputRef = useRef(null);

    const t = translations[language];

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (salary && !isNaN(salary)) {
            const selectedCurrency = currencies.find(c => c.code === currencyCode);
            onSubmit(parseFloat(salary), selectedCurrency);
        }
    };

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div
                className="glass-panel form-card fade-in"
                onClick={(e) => e.stopPropagation()}
            >
                <h2>{t.enterSalary}</h2>
                <p>{t.subtitle}</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <select
                            value={currencyCode}
                            onChange={(e) => setCurrencyCode(e.target.value)}
                            className="currency-select"
                        >
                            {groupedCurrencies.map(group => (
                                <optgroup key={group.region} label={t.regions[group.region]}>
                                    {group.items.map(c => (
                                        <option key={c.code} value={c.code}>
                                            {c.flag} {c.code}
                                        </option>
                                    ))}
                                </optgroup>
                            ))}
                        </select>
                        <div className="input-group">
                            <input
                                ref={inputRef}
                                type="number"
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                                placeholder="e.g. 1,000,000"
                                required
                            />
                        </div>
                    </div>
                    <div className="button-group">
                        <button type="button" className="btn-secondary" onClick={onCancel}>
                            {t.cancel}
                        </button>
                        <button type="submit" className="btn-primary">
                            {t.start}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SalaryForm;
