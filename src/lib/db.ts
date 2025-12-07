import fs from 'fs';
import path from 'path';
import { Job } from '@/types';

const DB_PATH = path.join(process.cwd(), 'jobs.json');

export const getJobs = (): Job[] => {
    try {
        if (!fs.existsSync(DB_PATH)) {
            fs.writeFileSync(DB_PATH, '[]', 'utf-8');
            return [];
        }
        const fileContent = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(fileContent) as Job[];
    } catch (error) {
        console.error('Error reading jobs:', error);
        return [];
    }
};

export const saveJobs = (jobs: Job[]) => {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(jobs, null, 2), 'utf-8');
    } catch (error) {
        console.error('Error saving jobs:', error);
    }
};
