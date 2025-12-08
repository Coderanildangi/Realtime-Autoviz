import { useState, useEffect } from 'react';
import type { TripData } from '../types/Telemetry';

const API_BASE_URL = "https://localhost:5001/api/trips/recent"; 

export const useTripHistory = () => {
    const [tripHistory, setTripHistory] = useState<TripData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await fetch(API_BASE_URL);
                if (!res.ok) throw new Error('Network response was not ok');
                
                const data: TripData[] = await res.json();
                setTripHistory(data);
                
            } catch (error) {
                console.error("Error fetching trip history:", error);
                // Mock data for immediate visualization if API is unreachable
                setTripHistory([
                    { tripId: 1, tripName: "Trip A", averageMpg: 12.0, distanceKM: 50.5 },
                    { tripId: 2, tripName: "Trip B", averageMpg: 11.2, distanceKM: 90.0 },
                    { tripId: 3, tripName: "Trip C", averageMpg: 12.5, distanceKM: 25.0 },
                    { tripId: 4, tripName: "Trip D", averageMpg: 10.8, distanceKM: 60.0 },
                ]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchHistory();
    }, []);

    return { tripHistory, isLoading };
};