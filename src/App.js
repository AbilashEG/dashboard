import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login/Login';
import DashboardLayout from './pages/Dashboard/DashboardLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import VoiceAssistant from './pages/VoiceAssistant/VoiceAssistant';
// Add other page imports if you have them

function App() {
  return (
    <Router>
      <Routes>
        {/* Login page at root */}
        <Route path="/" element={<Login />} />
        {/* All dashboard pages use the dashboard layout */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="voice-assistant" element={<VoiceAssistant />} />
          {/* Add other sub-routes here as needed */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
