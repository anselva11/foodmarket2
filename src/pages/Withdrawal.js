import React, { useState } from 'react';

const WITHDRAWAL_HISTORY = [
    { id: '#W-8821', date: '2023-10-22 09:15', amount: 5000000, bank: 'BCA (•••• 4291)', status: 'Success' },
    { id: '#W-8820', date: '2023-10-20 14:30', amount: 1200000, bank: 'BCA (•••• 4291)', status: 'Success' },
    { id: '#W-8819', date: '2023-10-15 11:45', amount: 450000, bank: 'BCA (•••• 4291)', status: 'Success' },
    { id: '#W-8818', date: '2023-10-10 16:20', amount: 3000000, bank: 'BCA (•••• 4291)', status: 'Success' },
];

const Withdrawal = () => {
    const [amount, setAmount] = useState('');
    const balance = 12450000;
    const pending = 1250000;

    const handleRequest = (e) => {
        e.preventDefault();
        alert(`Withdrawal request for Rp ${parseInt(amount).toLocaleString()} submitted!`);
        setAmount('');
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Withdrawal & Payouts</h1>
                <p style={styles.subtitle}>Manage your funds and request withdrawals to your bank account.</p>
            </div>

            <div style={styles.topRow}>
                <div style={{ ...styles.balanceCard, backgroundColor: '#2D5CFE', color: '#FFFFFF' }}>
                    <span style={styles.cardLabel}>Available Balance</span>
                    <h2 style={styles.cardValue}>Rp {balance.toLocaleString()}</h2>
                    <div style={styles.cardFooter}>
                        <span style={styles.cardId}>Account: Ansel Varian</span>
                        <span style={styles.cardTag}>Primary</span>
                    </div>
                </div>
                <div style={styles.statCard}>
                    <div style={styles.statIcon}>⏳</div>
                    <div>
                        <span style={styles.statLabel}>Pending Payouts</span>
                        <h3 style={styles.statValue}>Rp {pending.toLocaleString()}</h3>
                    </div>
                </div>
                <div style={styles.statCard}>
                    <div style={styles.statIcon}>✅</div>
                    <div>
                        <span style={styles.statLabel}>Total Withdrawn</span>
                        <h3 style={styles.statValue}>Rp 24.500.000</h3>
                    </div>
                </div>
            </div>

            <div style={styles.mainGrid}>
                {/* Withdrawal Form */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Request Withdrawal</h2>
                    <form onSubmit={handleRequest} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Withdrawal Amount (Rp)</label>
                            <input
                                type="number"
                                required
                                placeholder="Min. Rp 50.000"
                                style={styles.input}
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                            <span style={styles.hint}>Max. available: Rp {balance.toLocaleString()}</span>
                        </div>

                        <div style={styles.linkedBank}>
                            <span style={styles.bankLabel}>Will be sent to:</span>
                            <div style={styles.bankInfo}>
                                <div style={styles.bankLogo}>BCA</div>
                                <div style={styles.bankDetails}>
                                    <span style={styles.bankName}>Bank Central Asia (BCA)</span>
                                    <span style={styles.bankAcc}>•••• 4291 • Ansel Varian</span>
                                </div>
                                <button type="button" style={styles.changeBtn}>Change</button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            style={styles.requestBtn}
                            disabled={!amount || parseInt(amount) > balance}
                        >
                            Request Funds
                        </button>
                    </form>
                </div>

                {/* History */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <h2 style={styles.sectionTitle}>Withdrawal History</h2>
                        <button style={styles.filterBtn}>All Time ▼</button>
                    </div>
                    <div style={styles.historyList}>
                        {WITHDRAWAL_HISTORY.map((item, idx) => (
                            <div key={idx} style={styles.historyItem}>
                                <div style={styles.histLeft}>
                                    <span style={styles.histId}>{item.id}</span>
                                    <span style={styles.histDate}>{item.date}</span>
                                </div>
                                <div style={styles.histCenter}>
                                    <span style={styles.histBank}>{item.bank}</span>
                                </div>
                                <div style={styles.histRight}>
                                    <span style={styles.histAmount}>Rp {item.amount.toLocaleString()}</span>
                                    <span style={{
                                        ...styles.histStatus,
                                        color: item.status === 'Success' ? '#27AE60' : '#EB5757'
                                    }}>
                                        ● {item.status}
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
        marginBottom: '4px',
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
    topRow: {
        display: 'grid',
        gridTemplateColumns: 'minmax(340px, 1fr) 1fr 1fr',
        gap: '24px',
    },
    balanceCard: {
        padding: '24px',
        borderRadius: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        boxShadow: '0 10px 20px rgba(45, 92, 254, 0.15)',
    },
    cardLabel: {
        fontSize: '13px',
        opacity: 0.8,
        fontWeight: '500',
    },
    cardValue: {
        fontSize: '28px',
        fontWeight: '800',
    },
    cardFooter: {
        marginTop: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '16px',
        borderTop: '1px solid rgba(255,255,255,0.1)',
    },
    cardId: {
        fontSize: '11px',
        opacity: 0.9,
    },
    cardTag: {
        fontSize: '10px',
        padding: '2px 8px',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: '6px',
        fontWeight: '700',
    },
    statCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        padding: '24px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
    },
    statIcon: {
        fontSize: '24px',
        width: '56px',
        height: '56px',
        backgroundColor: '#F8FAFF',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statLabel: {
        fontSize: '12px',
        color: '#6F767E',
        fontWeight: '600',
    },
    statValue: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginTop: '4px',
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: 'minmax(380px, 1fr) 1.5fr',
        gap: '32px',
    },
    section: {
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        padding: '24px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginBottom: '24px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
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
        padding: '14px',
        borderRadius: '12px',
        border: '1px solid #F1F3F5',
        fontSize: '16px',
        fontWeight: '700',
        color: '#1A1D1F',
        outline: 'none',
        backgroundColor: '#F8FAFF',
    },
    hint: {
        fontSize: '11px',
        color: '#9A9FA5',
    },
    linkedBank: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '16px',
        backgroundColor: '#F8FAFF',
        borderRadius: '16px',
        border: '1px dashed #E9EFFF',
    },
    bankLabel: {
        fontSize: '11px',
        color: '#6F767E',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    bankInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    bankLogo: {
        width: '40px',
        height: '40px',
        backgroundColor: '#2D5CFE',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        fontWeight: '800',
        fontSize: '10px',
    },
    bankDetails: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
    },
    bankName: {
        fontSize: '13px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    bankAcc: {
        fontSize: '11px',
        color: '#6F767E',
    },
    changeBtn: {
        fontSize: '11px',
        color: '#2D5CFE',
        fontWeight: '700',
        padding: '6px 10px',
        backgroundColor: '#E9EFFF',
        borderRadius: '6px',
    },
    requestBtn: {
        padding: '16px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        borderRadius: '14px',
        fontSize: '15px',
        fontWeight: '700',
        transition: 'all 0.2s ease',
        marginTop: '8px',
        '&:disabled': {
            backgroundColor: '#F1F3F5',
            color: '#9A9FA5',
            cursor: 'not-allowed',
        }
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    filterBtn: {
        fontSize: '12px',
        color: '#6F767E',
        fontWeight: '600',
        padding: '6px 12px',
        border: '1px solid #F1F3F5',
        borderRadius: '8px',
    },
    historyList: {
        display: 'flex',
        flexDirection: 'column',
    },
    historyItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 0',
        borderBottom: '1px solid #F8FAFF',
    },
    histLeft: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        width: '120px',
    },
    histId: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    histDate: {
        fontSize: '11px',
        color: '#9A9FA5',
    },
    histCenter: {
        flex: 1,
    },
    histBank: {
        fontSize: '13px',
        color: '#6F767E',
    },
    histRight: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '4px',
    },
    histAmount: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    histStatus: {
        fontSize: '10px',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
};

export default Withdrawal;
