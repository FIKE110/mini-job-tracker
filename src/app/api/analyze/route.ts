import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { description } = await request.json();

        if (!description) {
            return NextResponse.json({ error: 'Description is required' }, { status: 400 });
        }

        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            // Mock response for demo purposes if no key is provided
            await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate delay
            return NextResponse.json({
                summary: "This role focuses on building scalable web applications using modern technologies like Next.js and TypeScript. It requires a strong understanding of frontend performance and user experience.",
                skills: ["Next.js / React", "TypeScript", "Performance Optimization"]
            });
        }

        // Real OpenAI call
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful career assistant. Analyze the job description and provide a brief summary (max 2 sentences) and 3 key skills to highlight.',
                    },
                    {
                        role: 'user',
                        content: `Analyze this job description:\n\n${description}\n\nReturn JSON format: { "summary": "...", "skills": ["...", "...", "..."] }`,
                    },
                ],
            }),
        });

        const data = await response.json();
        const content = data.choices[0].message.content;
        const result = JSON.parse(content);

        return NextResponse.json(result);
    } catch (error) {
        console.error('AI Analysis failed:', error);
        return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
    }
}
