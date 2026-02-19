import React from 'react';

const PaymentView = ({ total, onBack, onComplete }) => {
    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <div style={styles.header}>
                    <button onClick={onBack} style={styles.backBtn}>← Back</button>
                    <h2 style={styles.title}>Payment Method</h2>
                </div>

                <div style={styles.content}>
                    <div style={styles.amountBox}>
                        <span style={styles.amountLabel}>Total Amount</span>
                        <span style={styles.amountValue}>Rp {total.toLocaleString()}</span>
                    </div>

                    <div style={styles.methods}>
                        <div style={{ ...styles.methodCard, borderColor: '#2D5CFE' }}>
                            <span style={styles.methodIcon}>💵</span>
                            <span style={styles.methodName}>Cash</span>
                            <span style={styles.checkIcon}>✓</span>
                        </div>
                        <div style={styles.methodCard}>
                            <span style={styles.methodIcon}>💳</span>
                            <span style={styles.methodName}>Credit Card</span>
                        </div>
                        <div style={styles.methodCard}>
                            <span style={styles.methodIcon}>📱</span>
                            <span style={styles.methodName}>E-Wallet</span>
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Customer Pay</label>
                        <input type="number" placeholder="Rp 0" style={styles.input} />
                    </div>

                    <div style={styles.shortcuts}>
                        <button style={styles.shortcut}>Rp 50k</button>
                        <button style={styles.shortcut}>Rp 100k</button>
                        <button style={styles.shortcut}>Rp 200k</button>
                        <button style={styles.shortcut}>Exact</button>
                    </div>
                </div>

                <div style={styles.footer}>
                    <button onClick={onComplete} style={styles.payBtn}>Complete Order</button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(26, 29, 31, 0.4)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
    },
    modal: {
        backgroundColor: '#FFFFFF',
        width: '400px',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        marginBottom: '32px',
    },
    backBtn: {
        fontSize: '14px',
        color: '#6F767E',
        fontWeight: '600',
    },
    title: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    content: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    amountBox: {
        padding: '20px',
        backgroundColor: '#F8FAFF',
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
    },
    amountLabel: {
        fontSize: '13px',
        color: '#6F767E',
    },
    amountValue: {
        fontSize: '28px',
        fontWeight: '800',
        color: '#2D5CFE',
    },
    methods: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '12px',
    },
    methodCard: {
        padding: '16px 8px',
        border: '2px solid #F1F3F5',
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        position: 'relative',
        cursor: 'pointer',
    },
    methodIcon: {
        fontSize: '24px',
    },
    methodName: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    checkIcon: {
        position: 'absolute',
        top: '4px',
        right: '8px',
        color: '#2D5CFE',
        fontSize: '14px',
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
        padding: '14px 16px',
        borderRadius: '12px',
        border: '1px solid #F1F3F5',
        fontSize: '16px',
        fontWeight: '600',
        outline: 'none',
    },
    shortcuts: {
        display: 'flex',
        gap: '8px',
    },
    shortcut: {
        flex: 1,
        padding: '8px',
        backgroundColor: '#F8FAFF',
        borderRadius: '8px',
        fontSize: '12px',
        fontWeight: '600',
        color: '#6F767E',
        border: '1px solid #E9EFFF',
    },
    footer: {
        marginTop: '32px',
    },
    payBtn: {
        width: '100%',
        padding: '16px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        borderRadius: '16px',
        fontSize: '16px',
        fontWeight: '700',
    },
};

export default PaymentView;
