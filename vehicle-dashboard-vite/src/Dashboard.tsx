import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useSignalRData } from './hooks/useSignalRData';
import { useTripHistory } from './hooks/useTripHistory';
import AnalogGauge from './components/AnalogGauge';
import DigitalPanel from './components/DigitalPanel';
import './Dashboard.css'; // Global dashboard styles

interface ChartData {
    time: string;
    timing: number;
    temp: number;
}

const Dashboard: React.FC = () => {
    const { telemetry, isConnected } = useSignalRData();
    const { tripHistory, isLoading } = useTripHistory();
    const [chartHistory, setChartHistory] = useState<ChartData[]>([]);

    useEffect(() => {
        // Update chart history for real-time trends
        if (telemetry.timestamp > 0) {
            setChartHistory(prev => [
                ...prev.slice(Math.max(0, prev.length - 29)), // Keep last 30 points
                { 
                    time: new Date().toLocaleTimeString(), 
                    timing: telemetry.ignitionTiming, 
                    temp: telemetry.coolantTemp 
                }
            ]);
        }
    }, [telemetry]); 

    return (
        <div className="dashboard-container">
            <h1 className="dashboard-header">
                Vehicle Dashboard | Status: <span style={{ color: isConnected ? '#00FF00' : '#FF0000' }}>{isConnected ? 'LIVE' : 'DISCONNECTED'}</span>
            </h1>
            
            <div className="dashboard-grid">
                
                {/* 1. Gauges Column */}
                <div className="grid-area gauges-column">
                    <AnalogGauge title="ENGINE RPM" value={telemetry.rpm} unit="RPM" max={8000} />
                    <AnalogGauge title="VEHICLE SPEED" value={telemetry.vehicleSpeed} unit="KM/H" max={260} />
                    <AnalogGauge title="COOLANT TEMP" value={telemetry.coolantTemp} unit="°C" max={120} />
                </div>

                {/* 2. Real-Time Trend Chart */}
                <div className="grid-area chart-area">
                    <h3>IGNITION TIMING & TEMP TRENDS (Real-Time)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={chartHistory} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2D4661" />
                            <XAxis dataKey="time" stroke="#77AABB" interval={4} />
                            <YAxis stroke="#77AABB" />
                            <Tooltip contentStyle={{ backgroundColor: '#0A1929', border: '1px solid #00FFFF' }} />
                            <Legend />
                            <Line type="monotone" dataKey="timing" stroke="#00FF00" name="Ignition Timing (°)" dot={false} />
                            <Line type="monotone" dataKey="temp" stroke="#FF0000" name="Coolant Temp (°C)" dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* 3. Digital Readouts & Bar Chart */}
                <div className="grid-area digital-charts-group">
                    {/* Digital Readouts */}
                    <DigitalPanel title="TORQUE SPEED" value={telemetry.torque} unit="lb-ft" isLarge={true} />
                    <DigitalPanel title="HORSEPOWER" value={telemetry.horsepower} unit="hp" isLarge={true} />
                    <DigitalPanel title="INST. MPG" value={telemetry.instMpg} unit="MPG" />
                    <DigitalPanel title="THROTTLE POSITION" value={telemetry.throttlePosition} unit="%" />
                    
                    {/* Historical Bar Chart (Data from SQL Server via REST API) */}
                    <div className="historical-chart-box">
                        <h4>AVERAGE MPG PER TRIP (Historical Data)</h4>
                        {isLoading ? <p>Loading Trip Data...</p> : (
                            <ResponsiveContainer width="100%" height={150}>
                                <BarChart data={tripHistory}>
                                    <XAxis dataKey="tripName" stroke="#77AABB" tick={{ fontSize: 10 }}/>
                                    <YAxis stroke="#77AABB" />
                                    <Tooltip contentStyle={{ backgroundColor: '#0A1929', border: '1px solid #00FFFF', fontSize: 12 }}/>
                                    <Bar dataKey="averageMpg" fill="#00FF00" name="MPG" />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 4. Fault Codes/Summary */}
                <div className="grid-area summary-box">
                    <h3>DTC / FAULT CODES</h3>
                    <ul>
                        <li style={{color: '#FF0000'}}>P0300: Random/Multiple Cylinder Misfire Detected</li>
                        <li style={{color: '#00FF00'}}>P0000: No Faults Detected</li>
                    </ul>
                    <p style={{marginTop: '20px', fontSize: '0.8em', color: '#77AABB'}}>Last API Update: {new Date(telemetry.timestamp).toLocaleTimeString()}</p>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;