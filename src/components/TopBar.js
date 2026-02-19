import React from 'react';
import profilePic from '../images/pp.jpg';

const TopBar = ({ storeName, isOpen }) => {
    const currentDate = new Date().toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
    const currentTime = new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });

    return (
        <div style={styles.topBar}>
            <div style={styles.left}>
                <div style={styles.storeBadge}>
                    <div style={styles.avatar}>AF</div>
                    <div>
                        <div style={styles.storeName}>{storeName}</div>
                        <div style={styles.status}>
                            <span style={styles.statusDot}></span>
                            {isOpen ? 'Open' : 'Closed'}
                        </div>
                    </div>
                </div>
            </div>

            <div style={styles.right}>
                <div style={styles.dateTime}>
                    📅 {currentDate} at {currentTime}
                </div>
                <div style={styles.iconGroup}>
                    <button style={styles.iconButton}>🔔</button>
                    <div style={styles.userProfile}>
                        <img src={profilePic} alt="Ansel Varian" style={styles.userAvatar} />
                        <span style={styles.userName}>Ansel Varian</span>
                        <span>▼</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    topBar: {
        height: '70px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #F1F3F5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        position: 'sticky',
        top: 0,
        zIndex: 10,
    },
    left: {
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
    },
    storeBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '6px 12px',
        backgroundColor: '#F8FAFF',
        borderRadius: '12px',
        border: '1px solid #E9EFFF',
    },
    avatar: {
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        backgroundColor: '#FFD8D8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        fontWeight: 'bold',
        color: '#FF4D4D',
    },
    storeName: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    status: {
        fontSize: '12px',
        color: '#6F767E',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
    },
    statusDot: {
        width: '6px',
        height: '6px',
        backgroundColor: '#27AE60',
        borderRadius: '50%',
    },
    right: {
        display: 'flex',
        alignItems: 'center',
        gap: '32px',
    },
    dateTime: {
        fontSize: '13px',
        color: '#6F767E',
        backgroundColor: '#F8FAFF',
        padding: '8px 16px',
        borderRadius: '10px',
        fontWeight: '500',
    },
    iconGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
    },
    iconButton: {
        fontSize: '18px',
        color: '#6F767E',
    },
    userProfile: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        cursor: 'pointer',
    },
    userAvatar: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: '#E9EFFF',
        border: '2px solid #FFFFFF',
        boxShadow: '0 0 0 1px #F1F3F5',
        objectFit: 'cover',
    },
    userName: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
};

export default TopBar;
