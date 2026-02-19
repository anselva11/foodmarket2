import React, { useState } from 'react';

const TRANSACTION_DATA = [
    { id: '#TRX-1001', date: '2023-10-24 14:30', method: 'Cash', amount: 85000, status: 'Success' },
    { id: '#TRX-1002', date: '2023-10-24 15:12', method: 'Credit Card', amount: 120500, status: 'Success' },
    { id: '#TRX-1003', date: '2023-10-24 15:45', method: 'E-Wallet', amount: 45000, status: 'Success' },
    { id: '#TRX-1004', date: '2023-10-24 16:20', method: 'Cash', amount: 35000, status: 'Refunded' },
    { id: '#TRX-1005', date: '2023-10-24 17:05', method: 'Credit Card', amount: 250000, status: 'Success' },
];

const ManagePayment = () => {
    const [activeMethods, setActiveMethods] = useState({
        cash: true,
        card: true,
        ewallet: true,
    });

    const stats = [
        { label: 'Total Volume', value: 'Rp 535.500', icon: '📈' },
        { label: 'Cash Sales', value: 'Rp 120.000', icon: '💵' },
        { label: 'Digital Sales', value: 'Rp 415.500', icon: '📱' },
        { label: 'Refunds', value: 'Rp 35.000', icon: '↩️' },
    ];

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Payment Management</h1>
                    <p style={styles.subtitle}>Configure payment providers and monitor transactions.</p>
                </div>
                <button style={styles.exportBtn}>📥 Export CSV</button>
            </div>

            <div style={styles.statsRow}>
                {stats.map((stat, idx) => (
                    <div key={idx} style={styles.statCard}>
                        <span style={styles.statIcon}>{stat.icon}</span>
                        <div>
                            <span style={styles.statLabel}>{stat.label}</span>
                            <h3 style={styles.statValue}>{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div style={styles.mainGrid}>
                {/* Payment Methods Config */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Available Methods</h2>
                    <div style={styles.methodList}>
                        {[
                            { id: 'cash', label: 'Cash Payment', icon: '💵' },
                            { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                            { id: 'ewallet', label: 'E-Wallet (GoPay/OVO)', icon: '📱' },
                        ].map(method => (
                            <div key={method.id} style={styles.methodItem}>
                                <div style={styles.methodInfo}>
                                    <span style={styles.methodIcon}>{method.icon}</span>
                                    <span style={styles.methodLabel}>{method.label}</span>
                                </div>
                                <label style={styles.switch}>
                                    <input
                                        type="checkbox"
                                        checked={activeMethods[method.id]}
                                        onChange={() => setActiveMethods({ ...activeMethods, [method.id]: !activeMethods[method.id] })}
                                        style={styles.switchInput}
                                    />
                                    <span style={{
                                        ...styles.slider,
                                        backgroundColor: activeMethods[method.id] ? '#2D5CFE' : '#F1F3F5'
                                    }}></span>
                                </label>
                            </div>
                        ))}
                    </div>
                    <div style={styles.providerInfo}>
                        <h3 style={styles.subTitle}>Provider Settings</h3>
                        <div style={styles.inputGroup}>
                            <label style={styles.inputLabel}>Midtrans Server Key</label>
                            <input type="password" value="••••••••••••••••" readOnly style={styles.input} />
                        </div>
                        <button style={styles.saveBtn}>Update Settings</button>
                    </div>
                </div>

                {/* Transaction Logs */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <h2 style={styles.sectionTitle}>Transaction Logs</h2>
                        <span style={styles.countBadge}>{TRANSACTION_DATA.length} Today</span>
                    </div>
                    <div style={styles.table}>
                        {TRANSACTION_DATA.map((trx, idx) => (
                            <div key={idx} style={styles.tableRow}>
                                <div style={styles.trxLeft}>
                                    <span style={styles.trxId}>{trx.id}</span>
                                    <span style={styles.trxDate}>{trx.date}</span>
                                </div>
                                <div style={styles.trxCenter}>
                                    <span style={styles.trxMethod}>{trx.method}</span>
                                </div>
                                <div style={styles.trxRight}>
                                    <span style={styles.trxAmount}>Rp {trx.amount.toLocaleString()}</span>
                                    <span style={{
                                        ...styles.trxStatus,
                                        color: trx.status === 'Success' ? '#27AE60' : '#EB5757'
                                    }}>{trx.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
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
    exportBtn: {
        padding: '10px 18px',
        border: '1px solid #F1F3F5',
        borderRadius: '10px',
        backgroundColor: '#FFFFFF',
        fontSize: '13px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    statsRow: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
    },
    statCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        padding: '16px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    statIcon: {
        fontSize: '24px',
        padding: '8px',
        backgroundColor: '#F8FAFF',
        borderRadius: '10px',
    },
    statLabel: {
        fontSize: '12px',
        color: '#6F767E',
        fontWeight: '600',
    },
    statValue: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr',
        gap: '24px',
    },
    section: {
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        padding: '24px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    sectionTitle: {
        fontSize: '17px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginBottom: '20px',
    },
    methodList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    methodItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px',
        backgroundColor: '#F8FAFF',
        borderRadius: '12px',
    },
    methodInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    methodIcon: {
        fontSize: '18px',
    },
    methodLabel: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    switch: {
        position: 'relative',
        display: 'inline-block',
        width: '40px',
        height: '24px',
    },
    switchInput: {
        opacity: 0,
        width: 0,
        height: 0,
    },
    slider: {
        position: 'absolute',
        cursor: 'pointer',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: '34px',
        transition: '.4s',
        '&:before': {
            position: 'absolute',
            content: '""',
            height: '18px',
            width: '18px',
            left: '3px',
            bottom: '3px',
            backgroundColor: 'white',
            borderRadius: '50%',
            transition: '.4s',
        }
    },
    // Note: The pseudo-element :before logic usually needs extra JS or a specific CSS structure for pure inline styles.
    // For this mock, I'll simplify the slider visual.

    providerInfo: {
        marginTop: '32px',
        borderTop: '1px solid #F1F3F5',
        paddingTop: '24px',
    },
    subTitle: {
        fontSize: '15px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginBottom: '16px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginBottom: '20px',
    },
    inputLabel: {
        fontSize: '13px',
        color: '#6F767E',
        fontWeight: '500',
    },
    input: {
        padding: '12px',
        backgroundColor: '#F8FAFF',
        border: '1px solid #F1F3F5',
        borderRadius: '10px',
        fontSize: '14px',
        outline: 'none',
    },
    saveBtn: {
        padding: '12px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        borderRadius: '10px',
        fontWeight: '600',
        fontSize: '14px',
    },
    countBadge: {
        fontSize: '12px',
        padding: '4px 10px',
        backgroundColor: '#E9EFFF',
        color: '#2D5CFE',
        borderRadius: '20px',
        fontWeight: '700',
    },
    table: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    tableRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 0',
        borderBottom: '1px solid #F8FAFF',
    },
    trxLeft: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        width: '140px',
    },
    trxId: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    trxDate: {
        fontSize: '11px',
        color: '#9A9FA5',
    },
    trxCenter: {
        flex: 1,
    },
    trxMethod: {
        fontSize: '13px',
        color: '#6F767E',
        fontWeight: '500',
    },
    trxRight: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '4px',
    },
    trxAmount: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    trxStatus: {
        fontSize: '11px',
        fontWeight: '700',
    },
};

export default ManagePayment;
