import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { generateMetrics, initialMetrics } from './simulator';

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all for dev
        methods: ["GET", "POST"]
    }
});

const PORT = 3001;

let currentMetrics = initialMetrics;

// Simulation Loop
setInterval(() => {
    currentMetrics = generateMetrics(currentMetrics);

    // Broadcast updates to all connected clients
    io.emit('metrics:update', currentMetrics);
}, 1500);

io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Send immediate initial state
    socket.emit('metrics:update', currentMetrics);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
