'use client';

import React, { useState, useEffect } from 'react';
import styles from './page.module.css';
import { Card, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Trash2, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [resources, setResources] = useState<any[]>([]);

  // Simple client-side auth for demo purposes (token sent to API)
  const token = 'admin-secret-token';

  const fetchResources = async () => {
    try {
      const res = await fetch('/api/resources');
      if (res.ok) {
        const data = await res.json();
        setResources(data.resources || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchResources();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'godzillakong123') { // Updated admin password
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const handleDelete = async (id: string) => {

    try {
      const res = await fetch(`/api/admin?id=${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        fetchResources(); // Refresh list
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to delete');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className={styles.container}>
        <Card className={styles.loginContainer}>
          <CardTitle style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Admin Login</CardTitle>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <Input 
              type="password" 
              placeholder="Enter admin password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button variant="primary" type="submit">Login</Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Admin Dashboard</h1>
          <p className="text-secondary">Manage uploaded resources</p>
        </div>
        <Button variant="secondary" onClick={() => setIsAuthenticated(false)}>
          <LogOut size={16} /> Logout
        </Button>
      </header>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={`${styles.statNumber} text-gradient-gold`}>{resources.length}</div>
          <div className="text-secondary">Total Resources</div>
        </Card>
        <Card className={styles.statCard}>
          <div className={`${styles.statNumber} text-gradient-gold`}>
            {new Set(resources.map(r => r.subjectName)).size}
          </div>
          <div className="text-secondary">Unique Subjects</div>
        </Card>
      </div>

      <Card className={styles.listCard}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Subject Name</th>
                <th>Year</th>
                <th>Course</th>
                <th>Uploader</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {resources.map((res) => (
                <tr key={res._id}>
                  <td>{res.subjectName}</td>
                  <td>{res.year}</td>
                  <td>{res.course || '-'}</td>
                  <td>{res.uploaderName}</td>
                  <td>{new Date(res.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button 
                      className={styles.actionBtn}
                      onClick={() => handleDelete(res._id)}
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {resources.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>No resources found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
