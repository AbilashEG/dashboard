import { LayoutDashboard, Mic, Shield, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const activePath = location.pathname;

  return (
    <nav className="w-full flex items-center justify-end gap-7 bg-transparent px-6 py-4 font-sans">
      <Link
        to="/dashboard"
        className={`flex items-center gap-2 text-dark font-medium pb-1 border-b-2 ${
          activePath === '/dashboard' || activePath === '/' ? 'border-gold' : 'border-transparent'
        }`}
      >
        <LayoutDashboard className="w-5 h-5" /> Dashboard
      </Link>
      <Link
        to="/voice-assistant"
        className={`flex items-center gap-2 text-dark font-medium pb-1 border-b-2 ${
          activePath === '/voice-assistant' ? 'border-gold' : 'border-transparent'
        }`}
      >
        <Mic className="w-5 h-5" /> Voice Assistant
      </Link>
      <Link
        to="/wickr"
        className={`flex items-center gap-2 text-dark font-medium pb-1 border-b-2 ${
          activePath === '/wickr' ? 'border-gold' : 'border-transparent'
        }`}
      >
        <Shield className="w-5 h-5 -rotate-12" /> Wickr
      </Link>
      <Link
        to="/login"
        className={`flex items-center gap-2 text-dark font-medium pb-1 border-b-2 ${
          activePath === '/login' ? 'border-gold' : 'border-transparent'
        }`}
      >
        <User className="w-5 h-5" /> Login/Logout
      </Link>
    </nav>
  );
}
