import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    TrendingUp,
    Activity,
    Map,
    AlertTriangle,
    LineChart,
    Lightbulb,
    FileText
} from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
    const navItems = [
        { name: 'Overview', path: '/', icon: <LayoutDashboard size={20} /> },
        { name: 'Enrolment Trends', path: '/trends', icon: <TrendingUp size={20} /> },
        { name: 'Update Analytics', path: '/updates', icon: <Activity size={20} /> },
        { name: 'Regional Comparison', path: '/regional', icon: <Map size={20} /> },
        { name: 'Alerts & Anomalies', path: '/anomalies', icon: <AlertTriangle size={20} /> },
        { name: 'Predictions', path: '/predictions', icon: <LineChart size={20} /> },
        { name: 'Decision Support', path: '/decision', icon: <Lightbulb size={20} /> },
        { name: 'Methodology', path: '/methodology', icon: <FileText size={20} /> },
    ];

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logoContainer}>
                <img src="https://upload.wikimedia.org/wikipedia/en/c/cf/Aadhaar_Logo.svg" alt="Aadhaar Logo" className={styles.logoImage} />
                <h1 className={styles.logoText}>UIDAI Analytics</h1>
            </div>
            <nav className={styles.nav}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
                        }
                    >
                        {item.icon}
                        <span className={styles.navText}>{item.name}</span>
                    </NavLink>
                ))}
            </nav>
            <div className={styles.footer}>
                <p>© 2026 UIDAI Analytics</p>
            </div>
        </aside>
    );
};

export default Sidebar;
