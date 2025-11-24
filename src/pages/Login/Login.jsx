import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    // Replace this with your real authentication logic!
    if (username && password) {
      // On success, go to dashboard
      navigate('/dashboard');
    } else {
      alert('Please enter username and password');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream">
      <form className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full flex flex-col gap-6"
            onSubmit={handleLogin}>
        <h2 className="text-2xl font-bold text-center text-gold mb-2">Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="px-3 py-2 rounded-lg border border-beige focus:outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="px-3 py-2 rounded-lg border border-beige focus:outline-none"
        />
        <button className="w-full bg-gold text-white py-2 rounded-lg font-bold shadow hover:bg-accentGreen transition-all">
          Login
        </button>
      </form>
    </div>
  );
}
