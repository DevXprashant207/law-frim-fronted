import { useState } from 'react';
import Homepage from './components/Homepage';
import AdminPanel from './components/AdminPanel';

function App() {
  const [currentView, setCurrentView] = useState<'homepage' | 'admin'>('homepage');

  return (
    <div className="min-h-screen">
      {/* View Toggle for Demo */}
      <div className="fixed top-4 right-4 z-50 bg-white shadow-lg rounded-lg p-2 border">
        <button
          onClick={() => setCurrentView('homepage')}
          className={`px-4 py-2 rounded-md mr-2 transition-colors ${
            currentView === 'homepage'
              ? 'bg-amber-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Homepage
        </button>
        <button
          onClick={() => setCurrentView('admin')}
          className={`px-4 py-2 rounded-md transition-colors ${
            currentView === 'admin'
              ? 'bg-amber-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Admin Panel
        </button>
      </div>

      {currentView === 'homepage' ? <Homepage /> : <AdminPanel />}
    </div>
  );
}

export default App;