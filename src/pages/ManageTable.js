import React, { useState } from 'react';

const INITIAL_TABLES = [
    { id: 1, name: 'T-01', status: 'Occupied', capacity: 4, area: 'Indoor' },
    { id: 2, name: 'T-02', status: 'Available', capacity: 2, area: 'Indoor' },
    { id: 3, name: 'T-03', status: 'Occupied', capacity: 4, area: 'Indoor' },
    { id: 4, name: 'T-04', status: 'Available', capacity: 6, area: 'Outdoor' },
    { id: 5, name: 'T-05', status: 'Reserved', capacity: 2, area: 'Outdoor' },
    { id: 6, name: 'T-06', status: 'Available', capacity: 4, area: 'Indoor' },
    { id: 7, name: 'T-07', status: 'Occupied', capacity: 2, area: 'Outdoor' },
    { id: 8, name: 'T-08', status: 'Available', capacity: 4, area: 'Indoor' },
    { id: 9, name: 'T-09', status: 'Available', capacity: 6, area: 'Indoor' },
];

const ManageTable = () => {
    const [tables, setTables] = useState(INITIAL_TABLES);
    const [filter, setFilter] = useState('All');
    const [showModal, setShowModal] = useState(false);
    const [newTable, setNewTable] = useState({ name: '', capacity: 4, area: 'Indoor' });

    const filteredTables = tables.filter(t => filter === 'All' || t.status === filter);

    const stats = [
        { label: 'Total Tables', value: tables.length, color: '#1A1D1F' },
        { label: 'Occupied', value: tables.filter(t => t.status === 'Occupied').length, color: '#EB5757' },
        { label: 'Available', value: tables.filter(t => t.status === 'Available').length, color: '#27AE60' },
        { label: 'Reserved', value: tables.filter(t => t.status === 'Reserved').length, color: '#F2994A' },
    ];

    const handleAddTable = (e) => {
        e.preventDefault();
        const tableToAdd = {
            ...newTable,
            id: Date.now(),
            status: 'Available',
        };
        setTables([...tables, tableToAdd]);
        setNewTable({ name: '', capacity: 4, area: 'Indoor' });
        setShowModal(false);
    };

    const handleDelete = (id) => {
        setTables(tables.filter(t => t.id !== id));
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Table Management</h1>
                    <p style={styles.subtitle}>Monitor and manage your restaurant floor occupancy.</p>
                </div>
                <button style={styles.addBtn} onClick={() => setShowModal(true)}>+ Add New Table</button>
            </div>

            <div style={styles.statsRow}>
                {stats.map((stat, idx) => (
                    <div key={idx} style={styles.statItem}>
                        <span style={styles.statLabel}>{stat.label}</span>
                        <span style={{ ...styles.statValue, color: stat.color }}>{stat.value}</span>
                    </div>
                ))}
            </div>

            <div style={styles.controls}>
                <div style={styles.filters}>
                    {['All', 'Available', 'Occupied', 'Reserved'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                ...styles.filterBtn,
                                ...(filter === f ? styles.activeFilter : {})
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
                <div style={styles.searchBox}>
                    <span style={styles.searchIcon}>🔍</span>
                    <input type="text" placeholder="Search tables..." style={styles.searchInput} />
                </div>
            </div>

            <div style={styles.tableGrid}>
                {filteredTables.map(table => (
                    <div key={table.id} style={styles.tableCard}>
                        <div style={styles.tableCardHeader}>
                            <span style={styles.tableName}>{table.name}</span>
                            <span style={{
                                ...styles.statusBadge,
                                backgroundColor: table.status === 'Available' ? '#E6F6EC' : table.status === 'Occupied' ? '#FEECEB' : '#FEF5E7',
                                color: table.status === 'Available' ? '#27AE60' : table.status === 'Occupied' ? '#EB5757' : '#F2994A',
                            }}>
                                {table.status}
                            </span>
                        </div>
                        <div style={styles.tableDetails}>
                            <div style={styles.detail}>
                                <span style={styles.detailLabel}>Capacity</span>
                                <span style={styles.detailValue}>{table.capacity} Seats</span>
                            </div>
                            <div style={styles.detail}>
                                <span style={styles.detailLabel}>Area</span>
                                <span style={styles.detailValue}>{table.area}</span>
                            </div>
                        </div>
                        <div style={styles.cardActions}>
                            <button style={styles.actionBtn}>Edit</button>
                            <button
                                style={{ ...styles.actionBtn, color: '#EB5757' }}
                                onClick={() => handleDelete(table.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modal}>
                        <h2 style={styles.modalTitle}>Add New Table</h2>
                        <form onSubmit={handleAddTable} style={styles.form}>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Table Name/Number</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. T-10"
                                    style={styles.input}
                                    value={newTable.name}
                                    onChange={(e) => setNewTable({ ...newTable, name: e.target.value })}
                                />
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Capacity (Seats)</label>
                                <input
                                    type="number"
                                    required
                                    style={styles.input}
                                    value={newTable.capacity}
                                    onChange={(e) => setNewTable({ ...newTable, capacity: parseInt(e.target.value) })}
                                />
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Area</label>
                                <select
                                    style={styles.input}
                                    value={newTable.area}
                                    onChange={(e) => setNewTable({ ...newTable, area: e.target.value })}
                                >
                                    <option value="Indoor">Indoor</option>
                                    <option value="Outdoor">Outdoor</option>
                                    <option value="VIP">VIP Room</option>
                                </select>
                            </div>
                            <div style={styles.modalFooter}>
                                <button type="button" onClick={() => setShowModal(false)} style={styles.cancelBtn}>Cancel</button>
                                <button type="submit" style={styles.submitBtn}>Add Table</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const styles = {
    // ... existing styles ...
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    },
    modal: {
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        padding: '32px',
        width: '400px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
    },
    modalTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginBottom: '24px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    label: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#6F767E',
    },
    input: {
        padding: '12px',
        borderRadius: '10px',
        border: '1px solid #F1F3F5',
        fontSize: '14px',
        outline: 'none',
    },
    modalFooter: {
        display: 'flex',
        gap: '12px',
        marginTop: '12px',
    },
    cancelBtn: {
        flex: 1,
        padding: '12px',
        borderRadius: '10px',
        border: '1px solid #F1F3F5',
        fontSize: '14px',
        fontWeight: '600',
        color: '#6F767E',
    },
    submitBtn: {
        flex: 1,
        padding: '12px',
        borderRadius: '10px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        fontSize: '14px',
        fontWeight: '600',
    },
    container: {
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        maxWidth: '1200px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    subtitle: {
        fontSize: '14px',
        color: '#6F767E',
        marginTop: '4px',
    },
    addBtn: {
        padding: '12px 20px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        borderRadius: '12px',
        fontSize: '14px',
        fontWeight: '600',
    },
    statsRow: {
        display: 'flex',
        gap: '40px',
        padding: '20px 0',
        borderBottom: '1px solid #F1F3F5',
    },
    statItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    statLabel: {
        fontSize: '12px',
        color: '#6F767E',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    statValue: {
        fontSize: '24px',
        fontWeight: '800',
    },
    controls: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '8px',
    },
    filters: {
        display: 'flex',
        gap: '8px',
        backgroundColor: '#F8FAFF',
        padding: '4px',
        borderRadius: '10px',
    },
    filterBtn: {
        padding: '8px 16px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '600',
        color: '#6F767E',
    },
    activeFilter: {
        backgroundColor: '#FFFFFF',
        color: '#2D5CFE',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    searchBox: {
        position: 'relative',
        width: '240px',
    },
    searchIcon: {
        position: 'absolute',
        left: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '14px',
        color: '#9A9FA5',
    },
    searchInput: {
        width: '100%',
        padding: '10px 12px 10px 36px',
        borderRadius: '10px',
        border: '1px solid #F1F3F5',
        fontSize: '14px',
        outline: 'none',
    },
    tableGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: '24px',
        marginTop: '8px',
    },
    tableCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        padding: '20px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        transition: 'all 0.2s ease',
        cursor: 'default',
        '&:hover': {
            boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
            transform: 'translateY(-2px)',
        }
    },
    tableCardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    tableName: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    statusBadge: {
        fontSize: '10px',
        padding: '4px 8px',
        borderRadius: '20px',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    tableDetails: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    detail: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '13px',
    },
    detailLabel: {
        color: '#6F767E',
    },
    detailValue: {
        fontWeight: '600',
        color: '#1A1D1F',
    },
    cardActions: {
        display: 'flex',
        gap: '12px',
        marginTop: '4px',
        borderTop: '1px solid #F8FAFF',
        paddingTop: '16px',
    },
    actionBtn: {
        flex: 1,
        fontSize: '12px',
        fontWeight: '700',
        color: '#6F767E',
        textDecoration: 'underline',
        cursor: 'pointer',
    },
};

export default ManageTable;
