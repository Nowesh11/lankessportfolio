import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Certificate from '@/models/Certificate';

export async function GET() {
  try {
    await dbConnect();
    const certs = await Certificate.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json(certs);
  } catch (e: any) {
    console.error('[certificates GET]', e?.message || e);
    return NextResponse.json(
      { error: 'Failed to fetch certificates', detail: e?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const cert = await Certificate.create(body);
    return NextResponse.json(cert, { status: 201 });
  } catch (e: any) {
    console.error('[certificates POST]', e?.message || e);
    return NextResponse.json(
      { error: 'Failed to create certificate', detail: e?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}