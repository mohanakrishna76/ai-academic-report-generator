import { NavLink, useNavigate } from 'react-router';
import { FileText, History, Users, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '~/context/auth-context';
import styles from './nav-bar.module.css';

export function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <Sparkles size={20} />
        <span>ReportAI</span>
      </div>

      <div className={styles.links}>
        <NavLink to="/app" end className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}>
          <FileText size={16} />
          Generate
        </NavLink>
        <NavLink to="/app/history" className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}>
          <History size={16} />
          History
        </NavLink>
        {user?.role === 'admin' && (
          <NavLink to="/app/admin" className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}>
            <Users size={16} />
            Admin
          </NavLink>
        )}
      </div>

      <div className={styles.userArea}>
        <span className={styles.userName}>{user?.name}</span>
        <span className={styles.badge}>{user?.role}</span>
        <button className={styles.logout} onClick={handleLogout} title="Logout">
          <LogOut size={16} />
        </button>
      </div>
    </nav>
  );
}
