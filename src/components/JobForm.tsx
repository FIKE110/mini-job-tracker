'use client';

import { useState } from 'react';
import { Job, JobStatus } from '@/types';

interface JobFormProps {
    onSubmit: (job: Partial<Job>) => Promise<void>;
    initialData?: Job;
    buttonLabel?: string;
}

export default function JobForm({ onSubmit, initialData, buttonLabel = 'Add Job' }: JobFormProps) {
    const [formData, setFormData] = useState<Partial<Job>>({
        title: initialData?.title || '',
        company: initialData?.company || '',
        link: initialData?.link || '',
        status: initialData?.status || 'Applied',
        description: initialData?.description || '',
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
            if (!initialData) {
                setFormData({
                    title: '',
                    company: '',
                    link: '',
                    status: 'Applied',
                    description: '',
                });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '2rem' }}>
            <div className="form-group">
                <label className="label">Job Title</label>
                <input
                    type="text"
                    required
                    className="input"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Frontend Engineer"
                />
            </div>

            <div className="form-group">
                <label className="label">Company Name</label>
                <input
                    type="text"
                    required
                    className="input"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. AppEasy"
                />
            </div>

            <div className="form-group">
                <label className="label">Application Link</label>
                <input
                    type="url"
                    className="input"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    placeholder="https://..."
                />
            </div>

            <div className="form-group">
                <label className="label">Status</label>
                <select
                    className="select"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as JobStatus })}
                >
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Offer">Offer</option>
                </select>
            </div>

            <div className="form-group">
                <label className="label">Job Description (Optional)</label>
                <textarea
                    className="textarea"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Paste job description here for AI analysis..."
                />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                {loading ? 'Saving...' : buttonLabel}
            </button>
        </form>
    );
}
