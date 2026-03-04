import React from 'react';
import {
    LayoutDashboard,
    FileText,
    Settings,
    Users,
    Bell,
    Search,
    Plus,
    CheckCircle2,
    Clock,
    AlertCircle,
    ChevronRight,
    TrendingUp,
    Workflow,
    ClipboardList,
    LogOut
} from 'lucide-react';
import keycloak from '../keycloak';

const Sidebar = () => (
    <aside className="sidebar">
        <div className="sidebar-logo">
            <Workflow size={32} color="var(--primary)" />
            <span>FormsFlow Demo</span>
        </div>
        <nav className="sidebar-nav">
            <ul>
                <li className="active"><LayoutDashboard size={20} /> Dashboard</li>
                <li><FileText size={20} /> My Forms</li>
                <li><ClipboardList size={20} /> Task List</li>
                <li><Workflow size={20} /> Processes</li>
                <li><Users size={20} /> Applications</li>
                <li><Settings size={20} /> Settings</li>
            </ul>
        </nav>
        <div className="sidebar-footer">
            <div className="user-profile">
                <div className="avatar">{keycloak.tokenParsed?.preferred_username?.substring(0, 2).toUpperCase() || 'UD'}</div>
                <div className="user-info">
                    <span className="name">{keycloak.tokenParsed?.name || keycloak.tokenParsed?.preferred_username || 'User Demo'}</span>
                    <span className="role">Administrator</span>
                </div>
                <button
                    onClick={() => keycloak.logout({ redirectUri: window.location.origin + '/login' })}
                    className="logout-btn"
                    title="Logout"
                >
                    <LogOut size={18} />
                </button>
            </div>
        </div>
    </aside>
);

const Header = () => (
    <header className="header">
        <div className="header-search">
            <Search size={18} color="var(--text-muted)" />
            <input type="text" placeholder="Search forms, tasks..." />
        </div>
        <div className="header-actions">
            <button className="icon-btn"><Bell size={20} /></button>
            <button className="primary-btn"><Plus size={18} /> New Application</button>
        </div>
    </header>
);

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <div className="stat-card">
        <div className="stat-content">
            <span className="stat-title">{title}</span>
            <h3 className="stat-value">{value}</h3>
            <span className={`stat-trend ${trend > 0 ? 'up' : 'down'}`}>
                <TrendingUp size={14} /> {Math.abs(trend)}% from last month
            </span>
        </div>
        <div className="stat-icon" style={{ backgroundColor: `${color}15`, color }}>
            <Icon size={24} />
        </div>
    </div>
);

const ActivityItem = ({ title, user, time, status }) => {
    const getStatusConfig = (s) => {
        switch (s) {
            case 'completed': return { icon: CheckCircle2, color: 'var(--accent)', text: 'Completed' };
            case 'pending': return { icon: Clock, color: 'var(--warning)', text: 'Pending Review' };
            case 'rejected': return { icon: AlertCircle, color: 'var(--danger)', text: 'Action Required' };
            default: return { icon: Clock, color: 'var(--text-muted)', text: s };
        }
    };
    const config = getStatusConfig(status);

    return (
        <div className="activity-item">
            <div className="activity-main">
                <div className="activity-icon" style={{ color: config.color }}>
                    <config.icon size={20} />
                </div>
                <div className="activity-details">
                    <span className="activity-title">{title}</span>
                    <span className="activity-user">Submitted by {user}</span>
                </div>
            </div>
            <div className="activity-meta">
                <span className="activity-time">{time}</span>
                <span className="activity-status" style={{ backgroundColor: `${config.color}15`, color: config.color }}>
                    {config.text}
                </span>
                <button className="activity-action"><ChevronRight size={18} /></button>
            </div>
        </div>
    );
};

const UserPage = () => {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Header />
                <div className="content-body">
                    <div className="welcome-section">
                        <h2>Welcome back, {keycloak.tokenParsed?.given_name || 'User'}</h2>
                        <p>Here's what's happening with your forms and processes today.</p>
                    </div>

                    <div className="stats-grid">
                        <StatCard title="Total Applications" value="2,543" icon={FileText} trend={12} color="var(--primary)" />
                        <StatCard title="Active Tasks" value="48" icon={ClipboardList} trend={-5} color="var(--secondary)" />
                        <StatCard title="Completed Forms" value="1,892" icon={CheckCircle2} trend={18} color="var(--accent)" />
                        <StatCard title="Avg. Process Time" value="4.2d" icon={Clock} trend={-8} color="var(--warning)" />
                    </div>

                    <div className="dashboard-grid">
                        <section className="recent-activity">
                            <div className="section-header">
                                <h3>Recent Activity</h3>
                                <button className="text-btn">View all</button>
                            </div>
                            <div className="activity-list">
                                <ActivityItem title="Business License Application" user="John Doe" time="2 hours ago" status="pending" />
                                <ActivityItem title="Residential Permit Request" user="Sarah Smith" time="5 hours ago" status="completed" />
                                <ActivityItem title="Event Registration Form" user="Michael Brown" time="1 day ago" status="rejected" />
                                <ActivityItem title="Feedback Survey Module" user="Emily White" time="2 days ago" status="completed" />
                            </div>
                        </section>

                        <section className="process-status">
                            <div className="section-header">
                                <h3>Process Health</h3>
                            </div>
                            <div className="health-chart-placeholder">
                                <div className="placeholder-content">
                                    <Workflow size={48} color="var(--primary-light)" />
                                    <span>Interactive Flow Visualization</span>
                                    <small>Available in Pro Version</small>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UserPage;
