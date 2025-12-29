import { NextRequest, NextResponse } from 'next/server';
import { runScraper } from '@/lib/scraper';

export async function POST(request: NextRequest) {
    try {
        // Optional: Add authentication
        const authHeader = request.headers.get('authorization');
        const expectedToken = process.env.SCRAPER_SECRET;

        if (expectedToken && authHeader !== `Bearer ${expectedToken}`) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        console.log('Starting scraper...');
        const startTime = Date.now();

        const result = await runScraper();

        const duration = Date.now() - startTime;

        return NextResponse.json({
            success: result.success,
            articlesAdded: result.articlesAdded,
            errors: result.errors,
            duration: `${(duration / 1000).toFixed(2)}s`,
        });
    } catch (error: any) {
        console.error('Scraper API error:', error);
        return NextResponse.json(
            { error: error.message || 'Scraper failed' },
            { status: 500 }
        );
    }
}
