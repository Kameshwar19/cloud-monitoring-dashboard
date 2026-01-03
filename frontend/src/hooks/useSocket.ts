import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import type { SystemMetrics } from '../types/metrics';
import { initialMetrics } from '../utils/mockData';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const useSocket = () => {
    const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const socket: Socket = io(SOCKET_URL);

        socket.on('connect', () => {
            console.log('Connected to backend');
            setIsConnected(true);
        });

        socket.on('disconnect', () => {
            console.log('Disconnected from backend');
            setIsConnected(false);
        });

        socket.on('metrics:update', (data: SystemMetrics) => {
            setMetrics(data);
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    // Return initialMetrics as fallback if null, or handle in component
    return { metrics: metrics || initialMetrics, isConnected };
};
