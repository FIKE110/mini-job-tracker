import { NextResponse } from 'next/server';
import { getJobs, saveJobs } from '@/lib/db';
import { Job } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
    const jobs = getJobs();
    return NextResponse.json(jobs);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Basic validation
        if (!body.title || !body.company || !body.status) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const newJob: Job = {
            id: uuidv4(),
            title: body.title,
            company: body.company,
            link: body.link || '',
            status: body.status,
            createdAt: new Date().toISOString(),
            description: body.description || '',
        };

        const jobs = getJobs();
        jobs.push(newJob);
        saveJobs(jobs);

        return NextResponse.json(newJob, { status: 201 });
    } catch {
        return NextResponse.json(
            { error: 'Failed to create job' },
            { status: 500 }
        );
    }
}
