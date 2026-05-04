'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Search, BookOpen, Clock, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/resources?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={`${styles.hero} animate-fade-in`}>
        <h1 className={styles.heroTitle}>
          Study <span className="text-gradient-gold">Spark</span>
        </h1>
        <p className={styles.heroSubtitle}>
          "Igniting minds, one paper at a time."
          <br /><br />
          Access & Share Previous Year Question Papers. A premium platform built for students, by students.
        </p>
        
        <form className={styles.searchSection} onSubmit={handleSearch}>
          <Search className={styles.searchIcon} size={20} />
          <Input 
            className={styles.searchInput} 
            placeholder="Search by subject name, course..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className={styles.heroActions} style={{ marginTop: '2rem' }}>
          <Button variant="gold" size="lg" onClick={() => router.push('/resources')}>
            Browse All Resources
          </Button>
          <Button variant="secondary" size="lg" onClick={() => router.push('/upload')}>
            Upload a PYQ
          </Button>
        </div>
      </section>

      {/* Featured Subjects */}
      <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <h2 className={styles.sectionTitle}>
          <TrendingUp className="text-gradient-gold" /> Featured Subjects
        </h2>
        <div className={styles.grid}>
          {['Data Structures', 'Operating Systems', 'Computer Networks', 'Machine Learning'].map((subject, i) => (
            <Card 
              key={i} 
              hoverable 
              className={styles.subjectCard}
              onClick={() => router.push(`/resources?subject=${encodeURIComponent(subject)}`)}
            >
              <BookOpen className={styles.subjectIcon} size={32} />
              <CardTitle>{subject}</CardTitle>
              <CardContent>View latest question papers & resources</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made for Students | © {new Date().getFullYear()} Study Spark</p>
        <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="/admin">Admin Login</a>
        </div>
      </footer>
    </main>
  );
}
