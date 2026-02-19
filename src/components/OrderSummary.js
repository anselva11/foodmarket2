import React from 'react';

const OrderSummary = ({ cartItems, onRemove, onConfirm }) => {
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const taxes = subtotal * 0.1;
    const discount = subtotal > 50 ? 5.63 : 0;
    const total = subtotal + taxes - discount;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Order Summary</h2>
                <span style={styles.orderId}>#B12309</span>
            </div>

            <div style={styles.itemList}>
                {cartItems.length === 0 ? (
                    <div style={styles.emptyCart}>Cart is empty</div>
                ) : (
                    cartItems.map((item) => (
                        <div key={item.id} style={styles.cartItem}>
                            <div style={styles.itemImage}>
                                <img src={item.image} alt={item.name} style={styles.img} />
                            </div>
                            <div style={styles.itemDetails}>
                                <div style={styles.itemNameRow}>
                                    <span style={styles.itemName}>{item.name} ({item.quantity})</span>
                                    <button onClick={() => onRemove(item.id)} style={styles.removeBtn}>🗑️</button>
                                </div>
                                <div style={styles.itemNotes}>Notes: None • Size: Medium</div>
                                <div style={styles.itemPrice}>Rp {(item.price * item.quantity).toLocaleString()}</div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div style={styles.totals}>
                <div style={styles.totalRow}>
                    <span>Subtotal</span>
                    <span>Rp {subtotal.toLocaleString()}</span>
                </div>
                <div style={styles.totalRow}>
                    <span>Taxes</span>
                    <span>Rp {taxes.toLocaleString()}</span>
                </div>
                <div style={{ ...styles.totalRow, color: '#27AE60' }}>
                    <span>Discount</span>
                    <span>-Rp {discount.toLocaleString()}</span>
                </div>
                <div style={styles.grandTotal}>
                    <span>Total Payment</span>
                    <span>Rp {total.toLocaleString()}</span>
                </div>
            </div>

            <div style={styles.options}>
                <div style={styles.optionRow}>
                    <span>Order Type</span>
                    <span style={styles.optionValue}>Dine-in ▼</span>
                </div>
                <div style={styles.optionRow}>
                    <span>Select Table</span>
                    <span style={styles.optionValue}>A-12B ▼</span>
                </div>
            </div>

            <button
                style={styles.confirmBtn}
                disabled={cartItems.length === 0}
                onClick={onConfirm}
            >
                Confirm Payment
            </button>
        </div>
    );
};

const styles = {
    container: {
        width: '320px',
        backgroundColor: '#FFFFFF',
        borderLeft: '1px solid #F1F3F5',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'fixed',
        right: 0,
        top: 0,
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    title: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    orderId: {
        fontSize: '12px',
        color: '#6F767E',
        fontWeight: '600',
    },
    itemList: {
        flex: 1,
        overflowY: 'auto',
        marginBottom: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    cartItem: {
        display: 'flex',
        gap: '12px',
    },
    itemImage: {
        width: '60px',
        height: '60px',
        borderRadius: '10px',
        overflow: 'hidden',
        backgroundColor: '#F8FAFF',
    },
    img: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    itemDetails: {
        flex: 1,
    },
    itemNameRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemName: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    removeBtn: {
        fontSize: '14px',
        opacity: 0.5,
    },
    itemNotes: {
        fontSize: '11px',
        color: '#9A9FA5',
        marginTop: '2px',
    },
    itemPrice: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginTop: '4px',
    },
    totals: {
        padding: '20px 0',
        borderTop: '1px dashed #F1F3F5',
        borderBottom: '1px dashed #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    totalRow: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '13px',
        color: '#6F767E',
        fontWeight: '500',
    },
    grandTotal: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '15px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginTop: '8px',
    },
    options: {
        margin: '20px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    optionRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '13px',
        color: '#6F767E',
    },
    optionValue: {
        fontWeight: '600',
        color: '#1A1D1F',
    },
    confirmBtn: {
        width: '100%',
        padding: '14px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        borderRadius: '12px',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'background-color 0.2s ease',
    },
    emptyCart: {
        textAlign: 'center',
        color: '#9A9FA5',
        fontSize: '14px',
        marginTop: '40px',
    },
};

export default OrderSummary;
