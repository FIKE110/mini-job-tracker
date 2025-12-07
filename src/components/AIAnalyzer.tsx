'use client';

import { useState } from 'react';

export default function AIAnalyzer() {
    const [description, setDescription] = useState('');
    const [analysis, setAnalysis] = useState<{ summary: string; skills: string[] } | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!description) return;
        setLoading(true);
        setError('');
        setAnalysis(null);

        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description }),
            });

            if (!res.ok) throw new Error('Analysis failed');

            const data = await res.json();
            setAnalysis(data);
        } catch {
            setError('Failed to analyze. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginTop: '2.5rem', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #6366f1, #f43f5e)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ✨ AI Job Analyzer
            </h2>
            <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Paste a job description below to get a summary and resume tips.
            </p>

            <div className="form-group">
                <textarea
                    className="textarea"
                    rows={6}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Paste job description here..."
                    style={{ background: 'rgba(0,0,0,0.3)' }}
                />
            </div>

            <button
                onClick={handleAnalyze}
                className="btn btn-primary"
                disabled={loading || !description}
                style={{ marginBottom: '1.5rem', width: '100%' }}
            >
                {loading ? 'Analyzing...' : 'Analyze with AI'}
            </button>

            {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

            {analysis && (
                <div className="animate-fade-in" style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>Summary</h3>
                    <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{analysis.summary}</p>

                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>Recommended Skills</h3>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {analysis.skills.map((skill, i) => (
                            <span key={i} className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#c7d2fe', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
