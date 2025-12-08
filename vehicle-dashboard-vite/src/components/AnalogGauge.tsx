import React from 'react';
import './AnalogGauge.css'; // Add CSS for styling

interface AnalogGaugeProps {
    title: string;
    value: number;
    unit: string;
    max: number;
}

const AnalogGauge: React.FC<AnalogGaugeProps> = ({ title, value, unit, max }) => {
    // ... (Code remains the same as previous response, including CSS) ...
    const percentage = Math.min(100, (value / max) * 100);
    const rotation = (percentage / 100) * 270 - 135; 

    return (
        <div className="gauge-container">
            <div className="gauge-circle"></div>
            
            <div 
                className="gauge-needle" 
                style={{ transform: `translate(-50%, -100%) rotate(${rotation}deg)` }}
            ></div>

            <div className="gauge-label-area">
                <p className="gauge-value">{value.toFixed(0)}</p>
                <p className="gauge-title">{title} <small className="gauge-unit">{unit}</small></p>
            </div>
        </div>
    );
};

export default AnalogGauge;
// NOTE: Ensure you add the minimal AnalogGauge.css from the previous response to make this work.