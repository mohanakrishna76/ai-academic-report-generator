import { Outlet, useNavigate } from 'react-router';
import { useEffect } from 'react';
import { useAuth } from '~/context/auth-context';
import { NavBar } from './nav-bar';
import { ChatBot } from '~/components/chat/chat-bot';
import styles from './app-shell.module.css';

export function AppShell() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  return (
    <div className={styles.shell}>
      <NavBar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <ChatBot />
    </div>
  );
}
