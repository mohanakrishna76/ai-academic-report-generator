import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserPlus, Trash2, Shield, User, Users } from 'lucide-react';
import { useAuth } from '~/context/auth-context';
import { useNavigate } from 'react-router';
import styles from './admin.module.css';
import type { UserRole } from '~/types';

export default function AdminPage() {
  const { user: currentUser, users, addUser, removeUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', role: 'user' as UserRole, password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser?.role !== 'admin') {
      navigate('/app');
    }
  }, [currentUser, navigate]);

  if (currentUser?.role !== 'admin') return null;

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!form.name || !form.email) {
      setError('Name and email are required.');
      return;
    }
    addUser({ name: form.name, email: form.email, role: form.role });
    setSuccess(`User "${form.name}" added successfully.`);
    setForm({ name: '', email: '', role: 'user', password: '' });
  }

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.pageHeader}>
        <h1>Admin Dashboard</h1>
        <p>Manage users and platform access.</p>
      </div>

      <div className={styles.grid}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <Users size={18} />
            <h2>All Users ({users.length})</h2>
          </div>
          <div className={styles.userList}>
            {users.map((u) => (
              <div key={u.id} className={styles.userRow}>
                <div className={styles.userAvatar}>
                  {u.name.charAt(0).toUpperCase()}
                </div>
                <div className={styles.userInfo}>
                  <span className={styles.userName}>{u.name}</span>
                  <span className={styles.userEmail}>{u.email}</span>
                </div>
                <span className={`${styles.roleBadge} ${u.role === 'admin' ? styles.adminBadge : ''}`}>
                  {u.role === 'admin' ? <Shield size={11} /> : <User size={11} />}
                  {u.role}
                </span>
                {u.id !== currentUser.id && (
                  <button
                    className={styles.deleteBtn}
                    onClick={() => removeUser(u.id)}
                    title="Remove user"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <UserPlus size={18} />
            <h2>Add New User</h2>
          </div>
          <form className={styles.form} onSubmit={handleAdd}>
            <div className={styles.field}>
              <label>Full Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Dr. Jane Smith"
              />
            </div>
            <div className={styles.field}>
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="jane@academia.edu"
              />
            </div>
            <div className={styles.field}>
              <label>Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as UserRole }))}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>{success}</p>}
            <button type="submit" className={styles.addBtn}>
              <UserPlus size={16} /> Add User
            </button>
          </form>
        </section>
      </div>
    </motion.div>
  );
}
