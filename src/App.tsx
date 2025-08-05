import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { Header } from './components/Header';
import { Gallery } from './components/Gallery';
import { MyVotes } from './components/MyVotes';
import { ToastContainer } from './components/Toast';

function AppContent() {
  const { state } = useApp();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      <main>
        {state.activeTab === 'gallery' ? <Gallery /> : <MyVotes />}
      </main>
      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;