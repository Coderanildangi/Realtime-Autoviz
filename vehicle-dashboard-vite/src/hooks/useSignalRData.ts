import { useState, useEffect } from 'react';
import * as signalR from '@microsoft/signalr';
import type { VehicleTelemetry } from '../types/Telemetry';

// IMPORTANT: Match your .NET URL/Port
const HUB_URL = "https://localhost:7156/telemetryHub"; 

const initialTelemetry: VehicleTelemetry = {
    rpm: 0, vehicleSpeed: 0, coolantTemp: 0, throttlePosition: 0,
    torque: 0, horsepower: 0, instMpg: 0, fuelPressure: 0, ignitionTiming: 0,
    timestamp: 0,
};

export const useSignalRData = () => {
    const [telemetry, setTelemetry] = useState<VehicleTelemetry>(initialTelemetry);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const connection = new signalR.HubConnectionBuilder()
            .withUrl(HUB_URL, { 
                skipNegotiation: true, 
                transport: signalR.HttpTransportType.WebSockets 
            })
            .withAutomaticReconnect()
            .build();

        connection.start()
            .then(() => setIsConnected(true))
            .catch(err => console.error("SignalR Connection Error: ", err));

        connection.on("ReceiveTelemetry", (data: VehicleTelemetry) => {
            setTelemetry({ 
                ...data, 
                timestamp: Date.now() 
            });
        });

        return () => {
            connection.stop();
        };
    }, []);

    return { telemetry, isConnected };
};