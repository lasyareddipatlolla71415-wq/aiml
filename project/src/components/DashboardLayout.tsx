import { useState } from 'react';
import { Dashboard } from './Dashboard';
import { Analytics } from './Analytics';
import { Transactions } from './Transactions';
import { Reports } from './Reports';
import { Profile } from './Profile';
import { Settings } from './Settings';
import { AIBehavioralAnalysis } from './AIBehavioralAnalysis';
import { MultiFactorAuth } from './MultiFactorAuth';
import { ContinuousLearning } from './ContinuousLearning';
import { IndustryCollaboration } from './IndustryCollaboration';
import { Sidebar } from './Sidebar';
import { FraudChatbot } from './FraudChatbot';

interface DashboardLayoutProps {
  onLogout: () => void;
  userName?: string;
}

export function DashboardLayout({ onLogout, userName }: DashboardLayoutProps) {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onLogout={onLogout} />;
      case 'analytics':
        return <Analytics />;
      case 'transactions':
        return <Transactions />;
      case 'reports':
        return <Reports />;
      case 'profile':
        return <Profile />;
      case 'ai-behavioral':
        return <AIBehavioralAnalysis />;
      case 'multi-factor':
        return <MultiFactorAuth />;
      case 'continuous-learning':
        return <ContinuousLearning />;
      case 'industry-collaboration':
        return <IndustryCollaboration />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onLogout={onLogout} />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} onLogout={onLogout} userName={userName} />
      <main className="flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {renderContent()}
      </main>
      <FraudChatbot />
    </div>
  );
}