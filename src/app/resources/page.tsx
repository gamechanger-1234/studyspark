'use client';

import React, { useEffect, useState } from 'react';
import styles from './page.module.css';
import { Card, CardContent, CardTitle, CardFooter } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Download, Eye, Calendar, User, Search, FileX2 } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';

interface Resource {
  _id: string;
  subjectName: string;
  year: number;
  course?: string;
  uploaderName: string;
  pdfUrl: string;
  fileName: string;
  description?: string;
  createdAt: string;
}

export default function ResourcesPage() {
  return (
    <React.Suspense fallback={<div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>Loading resources...</div>}>
      <ResourcesContent />
    </React.Suspense>
  );
}

function ResourcesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const initialSearch = searchParams.get('search') || '';
  const initialSubject = searchParams.get('subject') || '';
  
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState({
    search: initialSearch,
    subjectName: initialSubject,
    year: ''
  });

  const fetchResources = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.subjectName) queryParams.append('subjectName', filters.subjectName);
      if (filters.year) queryParams.append('year', filters.year);

      const res = await fetch(`/api/resources?${queryParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setResources(data.resources || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Browse Resources</h1>
        <p className="text-secondary">Find Previous Year Question papers and study materials.</p>
      </header>

      <div className={styles.filters}>
        <Input 
          className={styles.filterInput}
          placeholder="Global Search..." 
          name="search"
          value={filters.search}
          onChange={handleFilterChange}
        />
        <Input 
          className={styles.filterInput}
          placeholder="Filter by Subject..." 
          name="subjectName"
          value={filters.subjectName}
          onChange={handleFilterChange}
        />
        <Input 
          className={styles.filterInput}
          placeholder="Filter by Year..." 
          name="year"
          type="number"
          value={filters.year}
          onChange={handleFilterChange}
        />
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>Loading resources...</div>
      ) : resources.length > 0 ? (
        <div className={styles.grid}>
          {resources.map((res) => (
            <Card key={res._id} hoverable className="animate-fade-in">
              <div className={styles.cardHeader}>
                <CardTitle style={{ marginBottom: 0 }}>{res.subjectName}</CardTitle>
                <span className={styles.badge}>{res.year}</span>
              </div>
              
              <CardContent>
                {res.course && (
                  <div className={styles.infoRow}>
                    <span className="text-secondary">Course:</span> {res.course}
                  </div>
                )}
                {res.description && (
                  <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {res.description}
                  </p>
                )}
              </CardContent>

              <CardFooter>
                <div className={styles.infoRow} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 0 }}>
                  <User size={14} /> {res.uploaderName}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Button variant="secondary" size="sm" onClick={() => window.open(res.pdfUrl, '_blank')}>
                    <Eye size={16} /> View
                  </Button>
                  <Button variant="gold" size="sm" onClick={() => {
                    const link = document.createElement('a');
                    link.href = res.pdfUrl;
                    link.download = res.fileName;
                    link.click();
                  }}>
                    <Download size={16} />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <FileX2 className={styles.emptyIcon} size={48} />
          <h3>No resources found</h3>
          <p>Try adjusting your filters or search terms.</p>
          <Button variant="primary" style={{ marginTop: '1rem' }} onClick={() => router.push('/upload')}>
            Upload a Resource
          </Button>
        </div>
      )}
    </div>
  );
}
