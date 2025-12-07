'use client';

import { useEffect, useState } from 'react';
import JobForm from '@/components/JobForm';
import JobList from '@/components/JobList';
import AIAnalyzer from '@/components/AIAnalyzer';
import { Job } from '@/types';

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      setJobs(data);
    } catch (error) {
      console.error('Failed to fetch jobs', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleCreateJob = async (jobData: Partial<Job>) => {
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData),
      });
      if (res.ok) {
        fetchJobs();
      }
    } catch (error) {
      console.error('Failed to create job', error);
    }
  };

  const handleUpdateJob = async (jobData: Partial<Job>) => {
    if (!editingJob) return;
    try {
      const res = await fetch(`/api/jobs/${editingJob.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData),
      });
      if (res.ok) {
        fetchJobs();
        setEditingJob(null);
      }
    } catch (error) {
      console.error('Failed to update job', error);
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchJobs();
      }
    } catch (error) {
      console.error('Failed to delete job', error);
    }
  };

  return (
    <main className="container">
      <header style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '2rem' }}>
        <h1 className="animate-fade-in">Mini Job Tracker</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Track your applications and optimize your resume with AI.
        </p>
      </header>

      <div className="grid grid-cols-2">
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
            {editingJob ? 'Edit Application' : 'Add Application'}
          </h2>
          <JobForm
            onSubmit={editingJob ? handleUpdateJob : handleCreateJob}
            initialData={editingJob || undefined}
            buttonLabel={editingJob ? 'Update Job' : 'Add Job'}
          />

          {editingJob && (
            <button
              onClick={() => setEditingJob(null)}
              className="btn btn-secondary"
              style={{ marginTop: '1rem', width: '100%' }}
            >
              Cancel Edit
            </button>
          )}

          <AIAnalyzer />
        </div>

        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Your Applications</h2>
          {loading ? (
            <div className="glass-panel p-6" style={{ padding: '2rem', textAlign: 'center' }}>
              Loading...
            </div>
          ) : (
            <JobList
              jobs={jobs}
              onEdit={setEditingJob}
              onDelete={handleDeleteJob}
            />
          )}
        </div>
      </div>
    </main>
  );
}
