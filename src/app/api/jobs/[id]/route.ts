import { NextResponse } from 'next/server';
import { getJobs, saveJobs } from '@/lib/db';

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await request.json();
        const jobs = getJobs();
        const jobIndex = jobs.findIndex((j) => j.id === id);

        if (jobIndex === -1) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        const updatedJob = { ...jobs[jobIndex], ...body };
        jobs[jobIndex] = updatedJob;
        saveJobs(jobs);

        return NextResponse.json(updatedJob);
    } catch {
        return NextResponse.json(
            { error: 'Failed to update job' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const jobs = getJobs();
        const filteredJobs = jobs.filter((j) => j.id !== id);

        if (jobs.length === filteredJobs.length) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        saveJobs(filteredJobs);

        return NextResponse.json({ message: 'Job deleted' });
    } catch {
        return NextResponse.json(
            { error: 'Failed to delete job' },
            { status: 500 }
        );
    }
}
