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
    <main className="main-container">
      <header className="header">
        <div className="header-content">
          <div className="header-top">
            <img src="/assets/images/logo.svg" alt="Logo" className="logo" />
            <img src="/assets/images/settings.svg" alt="Settings" className="settings-icon" />
          </div>
          <div className="header-bottom">
            <h3 className="extensions-title">Extensions List</h3>
            <div className="filter-buttons">
              <button 
                type="button" 
                className={`filter-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                <span className="btn-text">All</span>
                <span className="btn-count">({counts.all})</span>
              </button>
              <button 
                type="button" 
                className={`filter-btn ${activeTab === 'active' ? 'active' : ''}`}
                onClick={() => setActiveTab('active')}
              >
                <span className="btn-text">Active</span>
                <span className="btn-count">({counts.active})</span>
              </button>
              <button 
                type="button" 
                className={`filter-btn ${activeTab === 'inactive' ? 'active' : ''}`}
                onClick={() => setActiveTab('inactive')}
              >
                <span className="btn-text">Inactive</span>
                <span className="btn-count">({counts.inactive})</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <div className="content-wrapper">
        <section className="extensions-section">
          <ExtensionCard 
            activeTab={activeTab} 
            extensions={extensions}
            onRemove={handleRemove}
            onToggle={handleToggle}
          />
        </section>
      </div>
    </main>
  );
}

export default App;