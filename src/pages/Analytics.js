import React from 'react';

const Analytics = () => {
    const categorySales = [
        { name: 'Main Course', percentage: 45, color: '#2D5CFE', amount: 'Rp 5.602.500' },
        { name: 'Beverages', percentage: 25, color: '#27AE60', amount: 'Rp 3.112.500' },
        { name: 'Appetizers', percentage: 20, color: '#F2994A', amount: 'Rp 2.490.000' },
        { name: 'Desserts', percentage: 10, color: '#9B51E0', amount: 'Rp 1.245.000' },
    ];

    const topItems = [
        { name: 'Butter Chicken', sales: 452, trend: '+12%', progress: 85 },
        { name: 'Wagyu Steak', sales: 320, trend: '+8%', progress: 70 },
        { name: 'Chicken Ramen', sales: 285, trend: '+5%', progress: 60 },
        { name: 'French Fries', sales: 210, trend: '-2%', progress: 45 },
    ];

    const hourlyTraffic = [30, 45, 25, 60, 95, 80, 50, 40, 70, 85, 45, 20]; // 8 AM to 7 PM

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Performance Analytics</h1>
                <p style={styles.subtitle}>Deep dive into your store's sales and customer behavior.</p>
            </div>

            <div style={styles.mainGrid}>
                {/* Left Column: Category Distribution */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <h2 style={styles.sectionTitle}>Sales by Category</h2>
                        <button style={styles.moreBtn}>•••</button>
                    </div>
                    <div style={styles.pieContainer}>
                        <div style={styles.mockPie}>
                            {/* Simplified Visual Pie Representation */}
                            <div style={styles.pieCenter}>
                                <span style={styles.pieTotal}>100%</span>
                            </div>
                        </div>
                        <div style={styles.pieLegend}>
                            {categorySales.map((item, idx) => (
                                <div key={idx} style={styles.legendItem}>
                                    <div style={{ ...styles.dot, backgroundColor: item.color }}></div>
                                    <div style={styles.legendInfo}>
                                        <span style={styles.legendName}>{item.name}</span>
                                        <span style={styles.legendValue}>{item.percentage}% • {item.amount}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Top Products */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <h2 style={styles.sectionTitle}>Top Selling Products</h2>
                        <button style={styles.exportBtn}>Export Report</button>
                    </div>
                    <div style={styles.itemList}>
                        {topItems.map((item, idx) => (
                            <div key={idx} style={styles.productRow}>
                                <div style={styles.productInfo}>
                                    <span style={styles.productName}>{item.name}</span>
                                    <span style={styles.productSales}>{item.sales} Sales</span>
                                </div>
                                <div style={styles.progressContainer}>
                                    <div style={styles.progressBar}>
                                        <div style={{ ...styles.progressFill, width: `${item.progress}%` }}></div>
                                    </div>
                                    <span style={{
                                        ...styles.trend,
                                        color: item.trend.startsWith('+') ? '#27AE60' : '#EB5757'
                                    }}>
                                        {item.trend}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Row: Traffic Analytics */}
            <div style={styles.section}>
                <div style={styles.sectionHeader}>
                    <div style={styles.trafficHeading}>
                        <h2 style={styles.sectionTitle}>Store Traffic Patterns</h2>
                        <span style={styles.peakBadge}>🔥 Peak: 12:00 PM - 2:00 PM</span>
                    </div>
                    <div style={styles.timeFilters}>
                        <button style={styles.timeBtn}>Day</button>
                        <button style={{ ...styles.timeBtn, ...styles.activeTimeBtn }}>Week</button>
                        <button style={styles.timeBtn}>Month</button>
                    </div>
                </div>
                <div style={styles.trafficChart}>
                    {hourlyTraffic.map((val, i) => (
                        <div key={i} style={styles.trafficCol}>
                            <div style={{ ...styles.trafficBar, height: `${val}%` }}>
                                <div style={styles.tooltip}>{val}% load</div>
                            </div>
                            <span style={styles.trafficLabel}>{i + 8}:00</span>
                        </div>
                    ))}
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
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: 'minmax(400px, 1fr) 1.5fr',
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
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    sectionTitle: {
        fontSize: '17px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    moreBtn: {
        color: '#6F767E',
        fontSize: '18px',
    },
    exportBtn: {
        fontSize: '12px',
        padding: '8px 16px',
        borderRadius: '8px',
        border: '1px solid #F1F3F5',
        fontWeight: '600',
        color: '#1A1D1F',
        backgroundColor: '#F8FAFF',
    },
    pieContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '40px',
        padding: '20px 0',
    },
    mockPie: {
        width: '160px',
        height: '160px',
        borderRadius: '50%',
        background: 'conic-gradient(#2D5CFE 0% 45%, #27AE60 45% 70%, #F2994A 70% 90%, #9B51E0 90% 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    pieCenter: {
        width: '100px',
        height: '100px',
        backgroundColor: '#FFFFFF',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
    },
    pieTotal: {
        fontSize: '18px',
        fontWeight: '800',
        color: '#1A1D1F',
    },
    pieLegend: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    legendItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
    },
    dot: {
        width: '10px',
        height: '10px',
        borderRadius: '3px',
        marginTop: '4px',
    },
    legendInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    legendName: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    legendValue: {
        fontSize: '12px',
        color: '#6F767E',
    },
    itemList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    productRow: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    productInfo: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    productName: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1D1F',
    },
    productSales: {
        fontSize: '12px',
        color: '#6F767E',
    },
    progressContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    progressBar: {
        flex: 1,
        height: '8px',
        backgroundColor: '#F1F3F5',
        borderRadius: '4px',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#2D5CFE',
        borderRadius: '4px',
    },
    trend: {
        fontSize: '11px',
        fontWeight: '700',
        minWidth: '35px',
        textAlign: 'right',
    },
    trafficHeading: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    peakBadge: {
        fontSize: '11px',
        fontWeight: '700',
        color: '#F2994A',
        backgroundColor: '#FEF5E7',
        padding: '4px 10px',
        borderRadius: '20px',
    },
    timeFilters: {
        display: 'flex',
        backgroundColor: '#F8FAFF',
        padding: '4px',
        borderRadius: '10px',
        border: '1px solid #F1F3F5',
    },
    timeBtn: {
        padding: '6px 12px',
        borderRadius: '8px',
        fontSize: '12px',
        fontWeight: '600',
        color: '#6F767E',
    },
    activeTimeBtn: {
        backgroundColor: '#FFFFFF',
        color: '#2D5CFE',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    trafficChart: {
        height: '240px',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        padding: '20px 10px',
        gap: '12px',
    },
    trafficCol: {
        flex: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        justifyContent: 'flex-end',
    },
    trafficBar: {
        width: '100%',
        backgroundColor: '#E9EFFF',
        borderRadius: '6px',
        transition: 'all 0.3s ease',
        position: 'relative',
        cursor: 'pointer',
        '&:hover': {
            backgroundColor: '#2D5CFE',
        },
        '&:hover .tooltip': {
            opacity: 1,
            visibility: 'visible',
            transform: 'translate(-50%, -20px)',
        }
    },
    trafficLabel: {
        fontSize: '10px',
        color: '#9A9FA5',
        fontWeight: '500',
    },
    tooltip: {
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translate(-50%, -10px)',
        backgroundColor: '#1A1D1F',
        color: '#FFFFFF',
        fontSize: '10px',
        padding: '4px 8px',
        borderRadius: '4px',
        width: 'max-content',
        opacity: 0,
        visibility: 'hidden',
        transition: 'all 0.2s ease',
    },
};

export default Analytics;
