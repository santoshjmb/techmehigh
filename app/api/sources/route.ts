import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// GET: Fetch all sources
export async function GET() {
    try {
        const sources = await prisma.source.findMany({
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json(sources);
    } catch (error: any) {
        console.error('Error fetching sources:', error);
        return NextResponse.json(
            { error: 'Failed to fetch sources' },
            { status: 500 }
        );
    }
}

// POST: Add a new source
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, url } = body;

        // Validation
        if (!name || !url) {
            return NextResponse.json(
                { error: 'Name and URL are required' },
                { status: 400 }
            );
        }

        // Validate URL format
        try {
            new URL(url);
        } catch {
            return NextResponse.json(
                { error: 'Invalid URL format' },
                { status: 400 }
            );
        }

        // Create source
        const source = await prisma.source.create({
            data: { name, url },
        });

        return NextResponse.json(source, { status: 201 });
    } catch (error: any) {
        console.error('Error creating source:', error);
        return NextResponse.json(
            { error: 'Failed to create source' },
            { status: 500 }
        );
    }
}

// DELETE: Remove a source
export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'Source ID is required' },
                { status: 400 }
            );
        }

        await prisma.source.delete({
            where: { id: parseInt(id) },
        });

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Error deleting source:', error);
        return NextResponse.json(
            { error: 'Failed to delete source' },
            { status: 500 }
        );
    }
}
