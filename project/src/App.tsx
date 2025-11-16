import { useState, useEffect } from 'react';
import { DashboardLayout } from './components/DashboardLayout';
import { Login } from './components/Login';
import { authUtils } from './lib/auth';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(true);

  // Check for existing login on app start
  useEffect(() => {
    if (authUtils.isAuthenticated()) {
      const user = authUtils.getCurrentUser();
      setIsLoggedIn(true);
      setUserName(user?.name || user?.email?.split('@')[0] || 'User');
    }
    setLoading(false);
  }, []);

  const handleLogin = (name?: string) => {
    setIsLoggedIn(true);
    if (name) setUserName(name);
  };

  const handleLogout = () => {
    authUtils.clearAuth();
    setIsLoggedIn(false);
    setUserName('');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return isLoggedIn ? <DashboardLayout onLogout={handleLogout} userName={userName} /> : <Login onLogin={handleLogin} />;
}

export default App;