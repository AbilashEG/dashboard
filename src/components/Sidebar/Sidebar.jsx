import { FileText, Box, Settings, Shield, Mic } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo.png';

export default function Sidebar() {
  const location = useLocation();

  // Map active states to paths
  const activePath = location.pathname;

  return (
    <aside className="fixed left-0 top-0 h-full w-[250px] bg-white shadow-md flex flex-col justify-between z-30">
      <div>
        {/* Logo and Brand */}
        <div className="flex flex-col items-center pt-8 pb-4">
          <img
            src={logo}
            alt="Shree Anandhaas Logo"
            className="w-32 h-32 mb-2"
            draggable={false}
            style={{ objectFit: 'contain' }}
          />
          <div className="text-gold font-bold text-[1.35rem] leading-tight text-center mt-2">
            Shree Anandhaas<br />Sweets
          </div>
        </div>
        {/* Menu Items */}
        <nav className="flex flex-col gap-2 px-6 mt-6">
          <Link
            to="/dashboard"
            className={`flex items-center gap-3 rounded-xl py-3 px-2 font-medium text-dark ${
              activePath === '/dashboard' || activePath === '/' ? 'bg-cream border-l-4 border-gold' : ''
            }`}
          >
            <FileText className="w-5 h-5" /> Reports
          </Link>
          <Link
            to="/inventory"
            className={`flex items-center gap-3 rounded-xl py-3 px-2 font-medium text-dark ${
              activePath === '/inventory' ? 'bg-cream border-l-4 border-gold' : ''
            }`}
          >
            <Box className="w-5 h-5" /> Inventory
          </Link>
          <Link
            to="/settings"
            className={`flex items-center gap-3 rounded-xl py-3 px-2 font-medium text-dark ${
              activePath === '/settings' ? 'bg-cream border-l-4 border-gold' : ''
            }`}
          >
            <Settings className="w-5 h-5" /> Settings
          </Link>
          <Link
            to="/voice-assistant"
            className={`flex items-center gap-3 rounded-xl py-3 px-2 font-medium text-dark ${
              activePath === '/voice-assistant' ? 'bg-cream border-l-4 border-gold' : ''
            }`}
          >
            <Mic className="w-5 h-5" /> Voice Assistant
          </Link>
        </nav>
      </div>
      {/* Wickr Button */}
      <div className="p-6 pb-8">
        <button className="w-full flex gap-2 items-center bg-white shadow-xl rounded-xl py-3 px-4 text-dark font-medium hover:bg-cream transition-all">
          <Shield className="w-5 h-5 -rotate-12" /> Wickr Secure Chat
        </button>
      </div>
    </aside>
  );
}
