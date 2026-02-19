import React from 'react';

const CategoryTabs = ({ categories, activeCategory, setActiveCategory, searchQuery, setSearchQuery }) => {
    return (
        <div style={styles.container}>
            <div style={styles.tabs}>
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        style={{
                            ...styles.tab,
                            ...(activeCategory === cat.id ? styles.activeTab : {}),
                        }}
                    >
                        {cat.label}
                        <span style={{
                            ...styles.count,
                            ...(activeCategory === cat.id ? styles.activeCount : {}),
                        }}>
                            {cat.count}
                        </span>
                    </button>
                ))}
            </div>
            <div style={styles.actions}>
                <button style={styles.actionButton} onClick={() => window.location.reload()}>🔄 Refresh</button>
                <div style={styles.searchWrapper}>
                    <span style={styles.searchIcon}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search Menu"
                        style={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    tabs: {
        display: 'flex',
        gap: '8px',
        backgroundColor: '#FFFFFF',
        padding: '4px',
        borderRadius: '12px',
        border: '1px solid #F1F3F5',
    },
    tab: {
        padding: '8px 16px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '600',
        color: '#6F767E',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.2s ease',
    },
    activeTab: {
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
    },
    count: {
        fontSize: '11px',
        padding: '2px 6px',
        backgroundColor: '#F1F3F5',
        borderRadius: '6px',
        color: '#6F767E',
    },
    activeCount: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        color: '#FFFFFF',
    },
    actions: {
        display: 'flex',
        gap: '12px',
    },
    actionButton: {
        padding: '10px 16px',
        backgroundColor: '#FFFFFF',
        border: '1px solid #F1F3F5',
        borderRadius: '10px',
        fontSize: '13px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    searchWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    searchIcon: {
        position: 'absolute',
        left: '12px',
        fontSize: '14px',
        color: '#9A9FA5',
    },
    searchInput: {
        padding: '10px 12px 10px 36px',
        backgroundColor: '#FFFFFF',
        border: '1px solid #F1F3F5',
        borderRadius: '10px',
        fontSize: '13px',
        outline: 'none',
        width: '200px',
    },
};

export default CategoryTabs;
