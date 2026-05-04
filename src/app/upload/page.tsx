'use client';

import React, { useState, useRef } from 'react';
import styles from './page.module.css';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { UploadCloud, FileText, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    subjectName: '',
    year: new Date().getFullYear().toString(),
    course: '',
    description: '',
    uploaderName: ''
  });

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    setError('');
    if (selectedFile.type !== 'application/pdf') {
      setError('Only PDF files are allowed.');
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB.');
      return;
    }
    setFile(selectedFile);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!file) {
      setError('Please select a PDF file to upload.');
      return;
    }

    if (!formData.subjectName || !formData.year) {
      setError('Subject Name and Year are required.');
      return;
    }

    setLoading(true);

    const submitData = new FormData();
    submitData.append('file', file);
    submitData.append('subjectName', formData.subjectName);
    submitData.append('year', formData.year);
    submitData.append('course', formData.course);
    submitData.append('description', formData.description);
    submitData.append('uploaderName', formData.uploaderName);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: submitData,
      });

      const result = await res.json();

      if (res.ok) {
        alert('Resource uploaded successfully!');
        router.push('/resources');
      } else {
        setError(result.error || 'Upload failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Upload a Resource</h1>
        <p className="text-secondary">Contribute to the community by sharing previous year questions.</p>
      </header>

      <Card className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.formGrid}>
          
          <div 
            className={styles.fileDropZone}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud className={styles.uploadIcon} size={48} />
            <h3>Click or drag PDF here</h3>
            <p className="text-secondary" style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
              Maximum file size 10MB. PDF only.
            </p>
            <input 
              type="file" 
              accept="application/pdf"
              className={styles.fileInput} 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>

          {file && (
            <div className={styles.selectedFile}>
              <div className={styles.fileInfo}>
                <FileText size={20} className="text-gradient-gold" />
                <span>{file.name}</span>
                <span className="text-secondary" style={{ fontSize: '0.8rem' }}>
                  ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                </span>
              </div>
              <Button variant="secondary" size="sm" type="button" onClick={() => setFile(null)}>
                <X size={16} />
              </Button>
            </div>
          )}

          {error && <div style={{ color: '#ef4444', fontSize: '0.9rem', padding: '0.5rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: '4px' }}>{error}</div>}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input 
              label="Subject Name *" 
              name="subjectName" 
              value={formData.subjectName} 
              onChange={handleInputChange}
              required 
              placeholder="e.g. Operating Systems" 
            />
            <Input 
              label="Year *" 
              name="year" 
              type="number" 
              value={formData.year} 
              onChange={handleInputChange}
              required 
              placeholder="e.g. 2023" 
            />
          </div>

          <Input 
            label="Course / Regulation (Optional)" 
            name="course" 
            value={formData.course} 
            onChange={handleInputChange}
            placeholder="e.g. B.Tech CSE (R20)" 
          />
          
          <Input 
            label="Description (Optional)" 
            name="description" 
            value={formData.description} 
            onChange={handleInputChange}
            placeholder="Brief details about the paper" 
          />
          
          <Input 
            label="Your Name (Optional)" 
            name="uploaderName" 
            value={formData.uploaderName} 
            onChange={handleInputChange}
            placeholder="Anonymous by default" 
          />

          <div className={styles.actions}>
            <Button variant="secondary" type="button" onClick={() => router.back()}>Cancel</Button>
            <Button variant="gold" type="submit" disabled={loading}>
              {loading ? 'Uploading...' : 'Upload Resource'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
