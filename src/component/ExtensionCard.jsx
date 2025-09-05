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
                    <div className="text-container">
                        <img 
                            src={data.logo.replace('./', '/')} 
                            alt={`${data.name} logo`} 
                            className="image"
                        />
                        <div className="text-content">
                            <p><b>{data.name}</b></p>
                            <p className="description">{data.description}</p>
                            <span className={`status ${data.isActive ? 'active' : 'inactive'}`}>
                                {data.isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    </div>

                    <div className="filter-btn">
                        <button 
                            className="btn remove-btn" 
                            type="button"
                            onClick={() => handleRemoveClick(data.id, data.name)}
                            title="Remove this extension"
                        >
                            Remove
                        </button>
                        <button 
                            className={`toggle-btn ${data.isActive ? 'active' : 'inactive'}`}
                            type="button"
                            onClick={() => handleToggleClick(data.id)}
                            title={`${data.isActive ? 'Disable' : 'Enable'} this extension`} // The title attribute creates a tooltip that shows when users hover over the button:
                        >
                            {data.isActive ? 'Disable' : 'Enable'}
                        </button>
                    </div>
                </div>
            ))}

            {/* Show message when no extensions found */}
            {filteredData.length === 0 && (
                <div className="no-extensions">
                    <p>No {activeTab} extensions found.</p>
                    {activeTab !== 'all' && (
                        <p className="suggestion">
                            Try switching to "All" to see all extensions.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

export default ExtensionCard;