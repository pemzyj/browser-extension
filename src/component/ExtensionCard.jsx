import '../css/ExtensionCard.css';

function ExtensionCard({ activeTab, extensions, onRemove, onToggle }) {
    
    const getFilteredData = () => {
        switch (activeTab) {
            case 'active':
                return extensions.filter(data => data.isActive === true);
            case 'inactive':
                return extensions.filter(data => data.isActive === false);
            case 'all':
            default:
                return extensions;
        }
    };

    const filteredData = getFilteredData();

    // Handle remove button click
    const handleRemoveClick = (extensionId, extensionName) => {
        if (window.confirm(`Are you sure you want to remove "${extensionName}"?`)) {
            onRemove(extensionId);
        }
    };

    // Handle toggle button click
    const handleToggleClick = (extensionId) => {
        onToggle(extensionId);
    };

    return (
        <div className="container">
            {filteredData.map((data) => (
                <div key={data.id} className="card">
                    <div className="card-header">
                        <div className="extension-info">
                            <img 
                                src={data.logo.replace('./', '/')} 
                                alt={`${data.name} logo`} 
                                className="extension-icon"
                            />
                            <div className="extension-details">
                                <h4 className="extension-name">{data.name}</h4>
                                <p className="extension-description">{data.description}</p>
                                <span className={`status-badge ${data.isActive ? 'active' : 'inactive'}`}>
                                    <span className="status-dot"></span>
                                    {data.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="card-actions">
                        <button 
                            className="action-btn remove-btn" 
                            type="button"
                            onClick={() => handleRemoveClick(data.id, data.name)}
                            title="Remove this extension"
                        >
                            <span className="btn-icon">🗑️</span>
                            <span className="btn-text">Remove</span>
                        </button>
                        <button 
                            className={`action-btn toggle-btn ${data.isActive ? 'active' : 'inactive'}`}
                            type="button"
                            onClick={() => handleToggleClick(data.id)}
                            title={`${data.isActive ? 'Disable' : 'Enable'} this extension`}
                        >
                            <span className="btn-icon">{data.isActive ? '⏸️' : '▶️'}</span>
                            <span className="btn-text">{data.isActive ? 'Disable' : 'Enable'}</span>
                        </button>
                    </div>
                </div>
            ))}

            {/* Show message when no extensions found */}
            {filteredData.length === 0 && (
                <div className="no-extensions">
                    <div className="empty-state-icon">📦</div>
                    <h3 className="empty-state-title">No {activeTab} extensions found</h3>
                    {activeTab !== 'all' && (
                        <p className="empty-state-suggestion">
                            Try switching to "All" to see all extensions.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

export default ExtensionCard;