import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import MenuOrder from './pages/MenuOrder';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import ManageTable from './pages/ManageTable';
import ManagePayment from './pages/ManagePayment';
import Withdrawal from './pages/Withdrawal';
import ManageDish from './pages/ManageDish';

function App() {
  const [activePage, setActivePage] = useState('dish');

  const renderPage = () => {
    switch (activePage) {
      case 'menu':
        return <MenuOrder />;
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <Analytics />;
      case 'table':
        return <ManageTable />;
      case 'payment':
        return <ManagePayment />;
      case 'withdrawal':
        return <Withdrawal />;
      case 'dish':
        return <ManageDish />;
      case 'analytics':
        return <div style={styles.placeholder}>Analytics Coming Soon</div>;
      case 'withdrawal':
        return <div style={styles.placeholder}>Withdrawal Coming Soon</div>;
      default:
        return <MenuOrder />;
    }
  };

  return (
    <div style={styles.app}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main style={styles.content}>
        <TopBar storeName="AnsMarket" isOpen={true} />
        {renderPage()}
      </main>
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    minHeight: '100vh',
  },
  content: {
    flex: 1,
    marginLeft: '240px',
    display: 'flex',
    flexDirection: 'column',
  },
  placeholder: {
    padding: '40px',
    textAlign: 'center',
    color: '#6F767E',
    fontSize: '18px',
    fontWeight: '500',
  }
};

export default App;
