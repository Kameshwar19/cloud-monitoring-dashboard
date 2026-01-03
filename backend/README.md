# Cloud Monitor - Backend Server

The Node.js backend for the Cloud Monitor Dashboard. It simulates a real-time cloud environment and streams metrics to connected clients via WebSockets.

## ⚡ Features

*   **Real-time Extensions**: Uses `Socket.io` to broadcast `metrics:update` events every 1.5 seconds.
*   **Data Simulation**: Generates realistic fluctuating patterns for:
    *   CPU & Memory Usage
    *   Network Latency & Speed
    *   Packet Loss & Throughput
*   **Source of Truth**: Centralized, consistent data stream for all connected clients.

## 🛠️ Tech Stack

*   **Runtime**: Node.js
*   **Framework**: Express
*   **Real-time**: Socket.io
*   **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)

### Installation

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Compile TypeScript**:
    ```bash
    npx tsc
    ```

3.  **Start Server**:
    ```bash
    node dist/index.js
    ```
    *Server listens on port `3001`*

## 🔌 Socket Events

### `metrics:update`
Emitted periodically to all connected clients.
**Payload Payload**:
```typescript
interface SystemMetrics {
    cpuUsage: number;      // %
    memoryUsage: number;   // %
    networkLatency: number; // ms
    networkSpeed: number;  // Mbps
    packetLoss: number;    // %
    throughputIn: number;  // GB/s
    throughputOut: number; // GB/s
    timestamp: string;     // HH:mm:ss
}
```

## 📄 License
MIT
