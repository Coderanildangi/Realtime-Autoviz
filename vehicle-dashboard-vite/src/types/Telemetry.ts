// Interface for Real-Time Data (from SignalR)
export interface VehicleTelemetry {
    rpm: number; 
    vehicleSpeed: number;
    coolantTemp: number;
    throttlePosition: number;
    torque: number;
    horsepower: number;
    instMpg: number;
    fuelPressure: number;
    ignitionTiming: number;
    timestamp: number;
}

// Interface for Historical Data (from REST API)
export interface TripData {
    tripId: number;
    tripName: string;
    averageMpg: number;
    distanceKM: number;
}