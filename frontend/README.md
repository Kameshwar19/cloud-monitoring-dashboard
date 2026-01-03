# Cloud Monitor - Full Stack Dashboard

A modern, real-time Cloud Monitoring Dashboard built with **React**, **TypeScript**, and **Socket.io**.
This application provides live insights into server performance, network traffic, and system anomalies with a premium **Glassmorphism** UI.

## 🚀 Features

*   **Real-time Monitoring**: Live updates via WebSockets for Latency, Throughput, and Packet Loss.
*   **Interactive Visualizations**:
    *   **Network Graph**: Area chart visualizing Inbound vs. Outbound traffic.
    *   **Performance Charts**: CPU & Memory usage trends.
*   **Anomaly Detection**:
    *   **Activity Pulse**: Visual "heartbeat" indicator for system health.
    *   **Alert System**: Instant Toast notifications for critical events.
    *   **Logs**: Scrollable history of detected incidents.
*   **Multi-Page Interface**:
    *   **Dashboard**: High-level overview.
    *   **Analytics**: Detailed historical data.
    *   **Instances**: Server cluster management status.
*   **Theming**:
    *   **Dark Mode**: Cyber-inspired aesthetic (Default).
    *   **Light Mode**: Clean, high-contrast alternative.

## 📸 Screenshots

### Dark Mode (Default)
![Dark Mode Dashboard](docs/images/dashboard-dark.png)

### Light Mode
![Light Mode Dashboard](docs/images/dashboard-light.png)

### Instance Management
![Instance List](docs/images/instances.png)

## 🛠️ Tech Stack

*   **Frontend**: React (Vite), TypeScript, CSS Variables (HSL), Lucide React (Icons), Recharts.
*   **Backend**: Node.js, Express, Socket.io (See `cloud-monitor-backend` folder).
*   **Tools**: ESLint, Prettier.

## 📦 Installation

This project requires the Backend server to be running.

### 1. Setup Backend
Navigate to the backend directory and start the server:
```bash
cd ../cloud-monitor-backend
npm install
npx tsc
node dist/index.js
```
*Server runs on `http://localhost:3001`*

### 2. Setup Frontend
Navigate to the frontend directory:
```bash
cd cloud-monitor
npm install
npm run dev
```
*App runs on `http://localhost:5173`*

## 🔧 Configuration
*   **API URL**: Set `VITE_API_URL` in `.env` if deploying to production.
*   **Theme**: Toggle between Light/Dark mode in the **Settings** page.

## 📄 License
MIT
