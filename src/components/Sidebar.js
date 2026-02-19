import React from 'react';
import logoImg from '../images/Logo.png';

const Sidebar = ({ activePage, setActivePage }) => {
    const menuItems = [
        { id: 'dashboard', icon: '📊', label: 'Dashboard' },
        { id: 'menu', icon: '🍔', label: 'Menu Order' },
        { id: 'analytics', icon: '📈', label: 'Analytics' },
        { id: 'withdrawal', icon: '💰', label: 'Withdrawal' },
    ];

    const manageItems = [
        { id: 'table', icon: '🪑', label: 'Manage Table' },
        { id: 'dish', icon: '🍽️', label: 'Manage Dish' },
        { id: 'payment', icon: '💳', label: 'Manage Payment' },
    ];

    return (
        <div style={styles.sidebar}>
            <div style={styles.logo}>
                <img src={logoImg} alt="AnsMarket" style={styles.logoImg} />
                <div>
                    <h2 style={styles.logoText}>AnsMarket</h2>
                    <p style={styles.logoSubtext}>Your Tasty Daily Assistant</p>
                </div>
            </div>

            <nav style={styles.nav}>
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        style={{
                            ...styles.navItem,
                            ...(activePage === item.id ? styles.activeNavItem : {}),
                        }}
                    >
                        <span style={styles.icon}>{item.icon}</span>
                        {item.label}
                    </button>
                ))}

                <div style={styles.sectionTitle}>Manage</div>
                {manageItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        style={{
                            ...styles.navItem,
                            ...(activePage === item.id ? styles.activeNavItem : {}),
                        }}
                    >
                        <span style={styles.icon}>{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <div style={styles.footer}>
                <button style={styles.footerItem}>⚙️ Settings</button>
                <button style={styles.footerItem}>🚪 Logout</button>
            </div>
        </div>
    );
};

const styles = {
    sidebar: {
        width: '240px',
        height: '100vh',
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        position: 'fixed',
        left: 0,
        top: 0,
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '40px',
        padding: '0 8px',
    },
    logoImg: {
        width: '40px',
        height: '40px',
        borderRadius: '10px',
        objectFit: 'cover',
    },
    logoText: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    logoSubtext: {
        fontSize: '11px',
        color: '#6F767E',
    },
    nav: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        flex: 1,
    },
    navItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#6F767E',
        textAlign: 'left',
        transition: 'all 0.2s ease',
    },
    activeNavItem: {
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
    },
    sectionTitle: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#9A9FA5',
        textTransform: 'uppercase',
        marginTop: '24px',
        marginBottom: '12px',
        paddingLeft: '16px',
    },
    icon: {
        fontSize: '18px',
    },
    footer: {
        marginTop: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        paddingTop: '20px',
        borderTop: '1px solid #F1F3F5',
    },
    footerItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#6F767E',
        textAlign: 'left',
    },
};

export default Sidebar;
