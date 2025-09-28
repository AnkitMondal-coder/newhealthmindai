import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { ChatInterface } from './components/ChatInterface';
import { HealthPatterns } from './components/HealthPatterns';
import { AppointmentHistory } from './components/AppointmentHistory';
import { PrivacySettings } from './components/PrivacySettings';

function App() {
  const [activeTab, setActiveTab] = useState('chat');

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatInterface />;
      case 'patterns':
        return <HealthPatterns />;
      case 'appointments':
        return <AppointmentHistory />;
      case 'privacy':
        return <PrivacySettings />;
      default:
        return <ChatInterface />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="min-h-[80vh]">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;