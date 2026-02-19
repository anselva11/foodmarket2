import React from 'react';

const FoodCard = ({ item, onAddToCart }) => {
    return (
        <div style={styles.card}>
            <div style={styles.imageContainer}>
                <img src={item.image} alt={item.name} style={styles.image} />
                <div style={{
                    ...styles.badge,
                    backgroundColor: item.available ? '#27AE60' : '#EB5757'
                }}>
                    <span style={styles.dot}></span>
                    {item.available ? 'Available' : 'Not Available'}
                </div>
            </div>
            <div style={styles.info}>
                <h3 style={styles.name}>{item.name}</h3>
                <div style={styles.priceContainer}>
                    <span style={styles.price}>Rp {item.price.toLocaleString()}</span>
                </div>
            </div>
            <button
                onClick={() => item.available && onAddToCart(item)}
                style={{
                    ...styles.button,
                    opacity: item.available ? 1 : 0.6,
                    cursor: item.available ? 'pointer' : 'not-allowed'
                }}
            >
                {item.available ? `+ Add to Cart` : 'Not Available'}
            </button>
        </div>
    );
};

const styles = {
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        padding: '16px',
        border: '1px solid #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: '140px',
        borderRadius: '12px',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    badge: {
        position: 'absolute',
        top: '8px',
        right: '8px',
        padding: '4px 8px',
        borderRadius: '20px',
        color: '#FFFFFF',
        fontSize: '10px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
    },
    dot: {
        width: '4px',
        height: '4px',
        backgroundColor: '#FFFFFF',
        borderRadius: '50%',
    },
    info: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    name: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
        flex: 1,
    },
    price: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    button: {
        width: '100%',
        padding: '10px',
        borderRadius: '10px',
        backgroundColor: '#F8FAFF',
        border: '1px solid #E9EFFF',
        color: '#2D5CFE',
        fontSize: '13px',
        fontWeight: '600',
        transition: 'all 0.2s ease',
    },
};

export default FoodCard;
