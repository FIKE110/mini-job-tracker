'use client';

import { Job } from '@/types';

interface JobListProps {
    jobs: Job[];
    onEdit: (job: Job) => void;
    onDelete: (id: string) => void;
}

export default function JobList({ jobs, onEdit, onDelete }: JobListProps) {
    if (jobs.length === 0) {
        return (
            <div className="glass-panel p-6 text-center text-muted" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No job applications yet. Start by adding one!
            </div>
        );
    }

    return (
        <div className="table-container animate-fade-in glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="table">
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {jobs.map((job) => (
                        <tr key={job.id}>
                            <td>
                                <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>{job.company}</div>
                                {job.link && (
                                    <a href={job.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: 'var(--primary)', opacity: 0.9, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                                        View Link
                                    </a>
                                )}
                            </td>
                            <td style={{ fontWeight: 500 }}>{job.title}</td>
                            <td>
                                <span className={`badge badge-${job.status.toLowerCase()}`}>
                                    {job.status}
                                </span>
                            </td>
                            <td>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        onClick={() => onEdit(job)}
                                        className="btn btn-secondary"
                                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => onDelete(job.id)}
                                        className="btn btn-danger"
                                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
