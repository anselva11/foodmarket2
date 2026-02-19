import React from 'react';

const Dashboard = () => {
    const stats = [
        { label: 'Total Revenue', value: 'Rp 12.450.000', change: '+12.5%', color: '#2D5CFE', icon: '💰' },
        { label: 'Total Orders', value: '1,240', change: '+8.2%', color: '#27AE60', icon: '📦' },
        { label: 'New Customers', value: '452', change: '+5.4%', color: '#F2994A', icon: '👥' },
        { label: 'Avg. Order', value: 'Rp 45.000', change: '-2.1%', color: '#9B51E0', icon: '✨' },
    ];

    const recentTransactions = [
        { id: '#TRX-001', customer: 'Ansel Varian', amount: 'Rp 85.000', status: 'Completed', date: 'Oct 24, 2023' },
        { id: '#TRX-002', customer: 'Jane Doe', amount: 'Rp 120.000', status: 'Pending', date: 'Oct 24, 2023' },
        { id: '#TRX-003', customer: 'Michael Olise', amount: 'Rp 45.000', status: 'Completed', date: 'Oct 23, 2023' },
        { id: '#TRX-004', customer: 'Hadid Food', amount: 'Rp 250.000', status: 'Refunded', date: 'Oct 23, 2023' },
    ];

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Dashboard Overview</h1>
                <p style={styles.subtitle}>Welcome back, here's what's happening with your store today.</p>
            </div>

            <div style={styles.statsGrid}>
                {stats.map((stat, idx) => (
                    <div key={idx} style={styles.statCard}>
                        <div style={{ ...styles.iconBox, backgroundColor: stat.color + '15', color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div style={styles.statInfo}>
                            <span style={styles.statLabel}>{stat.label}</span>
                            <h3 style={styles.statValue}>{stat.value}</h3>
                            <span style={{
                                ...styles.statChange,
                                color: stat.change.startsWith('+') ? '#27AE60' : '#EB5757'
                            }}>
                                {stat.change} <span style={{ color: '#9A9FA5' }}>vs last month</span>
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div style={styles.mainGrid}>
                <div style={styles.chartSection}>
                    <div style={styles.sectionHeader}>
                        <h2 style={styles.sectionTitle}>Revenue Growth</h2>
                        <select style={styles.select}>
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div style={styles.chartPlaceholder}>
                        {/* Mock Chart using CSS Bars */}
                        {[40, 70, 45, 90, 65, 80, 50].map((height, i) => (
                            <div key={i} style={styles.chartColumn}>
                                <div style={{ ...styles.chartBar, height: `${height}%` }}></div>
                                <span style={styles.chartLabel}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={styles.transactionSection}>
                    <div style={styles.sectionHeader}>
                        <h2 style={styles.sectionTitle}>Recent Orders</h2>
                        <button style={styles.viewAll}>View All</button>
                    </div>
                    <div style={styles.table}>
                        {recentTransactions.map((trx, idx) => (
                            <div key={idx} style={styles.tableRow}>
                                <div style={styles.trxInfo}>
                                    <span style={styles.trxCustomer}>{trx.customer}</span>
                                    <span style={styles.trxId}>{trx.id} • {trx.date}</span>
                                </div>
                                <div style={styles.trxRight}>
                                    <span style={styles.trxAmount}>{trx.amount}</span>
                                    <span style={{
                                        ...styles.trxStatus,
                                        backgroundColor: trx.status === 'Completed' ? '#E6F6EC' : trx.status === 'Pending' ? '#FEF5E7' : '#FEECEB',
                                        color: trx.status === 'Completed' ? '#27AE60' : trx.status === 'Pending' ? '#F2994A' : '#EB5757',
                                    }}>
                                        {trx.status}
                                    </span>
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
        gap: '32px',
        maxWidth: '1200px',
    },
    header: {
        marginBottom: '8px',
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
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '24px',
    },
    statCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        padding: '24px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
    },
    iconBox: {
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px',
    },
    statInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    statLabel: {
        fontSize: '13px',
        color: '#6F767E',
        fontWeight: '500',
    },
    statValue: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    statChange: {
        fontSize: '11px',
        fontWeight: '600',
        marginTop: '4px',
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: '1.5fr 1fr',
        gap: '32px',
    },
    chartSection: {
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        padding: '24px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
        height: '400px',
    },
    transactionSection: {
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
        marginBottom: '24px',
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    select: {
        padding: '8px 12px',
        borderRadius: '10px',
        border: '1px solid #F1F3F5',
        fontSize: '13px',
        color: '#6F767E',
        outline: 'none',
    },
    viewAll: {
        fontSize: '13px',
        color: '#2D5CFE',
        fontWeight: '600',
    },
    chartPlaceholder: {
        flex: 1,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        padding: '20px 10px',
        gap: '20px',
    },
    chartColumn: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        height: '100%',
        justifyContent: 'flex-end',
    },
    chartBar: {
        width: '100%',
        maxWidth: '40px',
        backgroundColor: '#E9EFFF',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        '&:hover': {
            backgroundColor: '#2D5CFE',
        }
    },
    chartLabel: {
        fontSize: '11px',
        color: '#9A9FA5',
    },
    table: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    tableRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 0',
        borderBottom: '1px solid #F8FAFF',
    },
    trxInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    trxCustomer: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    trxId: {
        fontSize: '12px',
        color: '#9A9FA5',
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
        fontSize: '10px',
        padding: '2px 8px',
        borderRadius: '6px',
        fontWeight: '700',
    },
};

export default Dashboard;
