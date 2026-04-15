import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';

export async function GET() {
  try {
    await dbConnect();
    let p = await Portfolio.findOne({});
    if (!p) p = await Portfolio.create({});
    return NextResponse.json(p);
  } catch (e: any) {
    console.error('[portfolio GET]', e?.message || e);
    return NextResponse.json(
      { error: 'Failed to fetch portfolio', detail: e?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    let p = await Portfolio.findOne({});
    if (!p) p = await Portfolio.create(body);
    else { Object.assign(p, body); await p.save(); }
    return NextResponse.json(p);
  } catch (e: any) {
    console.error('[portfolio PUT]', e?.message || e);
    return NextResponse.json(
      { error: 'Failed to update portfolio', detail: e?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}