import React from 'react';

interface DigitalPanelProps {
    title: string;
    value: number;
    unit: string;
    isLarge?: boolean;
}

const DigitalPanel: React.FC<DigitalPanelProps> = ({ title, value, unit, isLarge = false }) => {
    // ... (Code remains the same as previous response) ...
    const valueColor = isLarge ? '#00FFFF' : '#00FF00';
    const borderLeftColor = isLarge ? '#00FFFF' : '#00FF00';
    
    const containerStyle: React.CSSProperties = {
        backgroundColor: '#1C2B3A',
        padding: '10px',
        borderRadius: '4px',
        marginBottom: '10px',
        borderLeft: `4px solid ${borderLeftColor}`,
    };

    const valueStyle: React.CSSProperties = {
        fontSize: isLarge ? '2.2em' : '1.5em',
        color: valueColor,
        fontWeight: 'bold',
        margin: '0',
    };

    return (
        <div style={containerStyle}>
            <p style={valueStyle}>
                {value.toFixed(isLarge ? 0 : 1)}
                <small style={{ fontSize: '0.6em', marginLeft: '5px', color: '#77AABB' }}>{unit}</small>
            </p>
            <p style={{ fontSize: '0.8em', color: '#77AABB', textTransform: 'uppercase' }}>{title}</p>
        </div>
    );
};

export default DigitalPanel;