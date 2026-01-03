import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Instances from './pages/Instances';
import Settings from './pages/Settings';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import ToastContainer from './components/ToastContainer';
import './App.css';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/instances" element={<Instances />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
          <ToastContainer />
        </ToastProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
