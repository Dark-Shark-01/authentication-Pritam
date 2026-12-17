import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Activity, Bell, ChevronDown, CircleHelp, Fingerprint, LayoutDashboard, LogOut, Moon, Settings, ShieldCheck, Sun, UserRound, Zap } from 'lucide-react';
import { useAuth } from '../auth/AuthContext.jsx';
import { useToast } from './Toast.jsx';
import { useState } from 'react';

export default function DashboardLayout() {
  const { user, logout, rememberMe } = useAuth();
  const notify = useToast();
  const navigate = useNavigate();
  const [dark, setDark] = useState(true);
  const handleLogout = () => {
    logout();
    notify('You have been securely signed out.', 'info');
    navigate('/login', { replace: true });
  };
  const links = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/dashboard/profile', label: 'Profile', icon: UserRound },
    { to: '/dashboard/security', label: 'Security', icon: ShieldCheck },
    { to: '/dashboard/settings', label: 'Settings', icon: Settings }
  ];
  return (
    <div className={`app-shell ${dark ? 'theme-dark' : 'theme-light'}`}>
      <aside className="sidebar">
        <a className="brand sidebar-brand" href="/dashboard"><span className="brand-mark"><Fingerprint size={20}/></span> vault<span className="brand-dot">.</span></a>
        <div className="workspace-switch"><div className="workspace-avatar">V</div><span><b>Personal workspace</b><small>Free plan</small></span><ChevronDown size={15}/></div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav">{links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18}/>{label}{label === 'Security' && <span className="nav-status"/>}</NavLink>)}</nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><b>Need a hand?</b><p>Explore the demo guide and learn how your session works.</p><button onClick={() => notify('This is a frontend assignment demo. See README.md for the guide.', 'info')}>View guide <span>↗</span></button></div><button className="nav-link logout-link" onClick={handleLogout}><LogOut size={18}/>Log out</button><div className="sidebar-user"><div className="user-avatar">{user?.username?.[0]?.toUpperCase() || 'U'}</div><span><b>{user?.username}</b><small>{rememberMe ? 'Remembered session' : 'Temporary session'}</small></span><button className="more-button" onClick={handleLogout} aria-label="Account menu"><ChevronDown size={16}/></button></div></div>
      </aside>
      <main className="main-area">
        <header className="dashboard-topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Dashboard</b></div><div className="topbar-actions"><span className="status-pill"><span className="live-dot"/> System operational</span><button className="round-action" onClick={() => notify('You are all caught up!', 'info')} aria-label="Notifications"><Bell size={18}/></button><button className="round-action" onClick={() => setDark(v => !v)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><div className="top-avatar">{user?.username?.[0]?.toUpperCase() || 'U'}</div></div></header>
        <div className="page-content"><Outlet /></div>
        <footer className="dashboard-footer"><span>Vault Workspace <span>·</span> Assignment 7</span><span><Zap size={13}/> Frontend authentication simulation</span></footer>
      </main>
    </div>
  );
}
