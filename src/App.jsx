import './App.css';
import ExtensionCard from './component/ExtensionCard';
import { useState } from 'react';
import initialData from './data/data.json';

function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [extensions, setExtensions] = useState(
    // Add unique IDs to the extensions data
    initialData.map((ext, index) => ({ ...ext, id: index + 1 }))
  );

  // Function to remove an extension
  const handleRemove = (extensionId) => {
    setExtensions(prevExtensions => 
      prevExtensions.filter(ext => ext.id !== extensionId)
    );
  };

  // Function to toggle extension status
  const handleToggle = (extensionId) => {
    setExtensions(prevExtensions =>
      prevExtensions.map(ext =>
        ext.id === extensionId
          ? { ...ext, isActive: !ext.isActive }
          : ext
      )
    );
  };

  // Get counts for each tab
  const getCounts = () => {
    const activeCount = extensions.filter(ext => ext.isActive === true).length;
    const inactiveCount = extensions.filter(ext => ext.isActive === false).length;
    return {
      all: extensions.length,
      active: activeCount,
      inactive: inactiveCount
    };
  };

  const counts = getCounts();

  return (
    <main>
      <header>
        <img src="/assets/images/logo.svg" alt="Logo" />
        <img src="/assets/images/settings.svg" alt="Settings" width="30px" />
      </header>
      <section className="filter-buttons">
        <h3>Extensions List</h3>
        <div className="btn">
          <button 
            type="button" 
            className={`ftr-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All ({counts.all})
          </button>
          <button 
            type="button" 
            className={`ftr-btn ${activeTab === 'active' ? 'active' : ''}`}
            onClick={() => setActiveTab('active')}
          >
            Active ({counts.active})
          </button>
          <button 
            type="button" 
            className={`ftr-btn ${activeTab === 'inactive' ? 'active' : ''}`}
            onClick={() => setActiveTab('inactive')}
          >
            Inactive ({counts.inactive})
          </button>
        </div>
      </section>
      <section>
        <ExtensionCard 
          activeTab={activeTab} 
          extensions={extensions}
          onRemove={handleRemove}
          onToggle={handleToggle}
        />
      </section>
    </main>
  );
}

export default App;