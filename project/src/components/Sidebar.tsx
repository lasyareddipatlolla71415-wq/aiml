import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
  userName?: string;
}

export function Sidebar({ activeSection, onSectionChange, onLogout, userName }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'transactions', label: 'Transactions', icon: '💳' },
    { id: 'reports', label: 'Reports', icon: '📋' },
    { id: 'ai-behavioral', label: 'AI + Behavioral Analysis', icon: '🧠' },
    { id: 'multi-factor', label: 'Multi-Factor Authentication', icon: '🔐' },
    { id: 'continuous-learning', label: 'Continuous Learning', icon: '📚' },
    { id: 'industry-collaboration', label: 'Industry Collaboration', icon: '🌐' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className={`bg-slate-800 text-white transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'} min-h-screen`}>
      <div className="p-4">
        <div className="flex items-center justify-between">
          {!isCollapsed && <h1 className="text-xl font-bold text-cyan-400">SecurePay</h1>}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-slate-400 hover:text-white"
          >
            {isCollapsed ? '→' : '←'}
          </button>
        </div>
      </div>

      <nav className="mt-8">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center px-4 py-3 text-left hover:bg-slate-700 transition-colors ${
              activeSection === item.id ? 'bg-cyan-600 border-r-4 border-cyan-400' : ''
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {!isCollapsed && <span className="ml-3">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-4 left-4 right-4">
        <div className={`flex items-center justify-between ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
              👤
            </div>
            {!isCollapsed && (
              <div className="ml-3">
                <p className="text-sm font-medium">{userName || 'User'}</p>
                <p className="text-xs text-slate-400">{userName ? `${userName.toLowerCase().replace(' ', '')}@securepay.com` : 'user@securepay.com'}</p>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button
              onClick={() => onLogout()}
              className="text-slate-400 hover:text-red-400 transition-colors"
              title="Logout"
            >
              🚪
            </button>
          )}
        </div>
      </div>
    </div>
  );
}