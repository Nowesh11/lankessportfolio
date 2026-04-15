import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';

export async function GET() {
  try {
    await dbConnect();
    let p = await Portfolio.findOne({});
    if (!p) p = await Portfolio.create({});
    return NextResponse.json(p);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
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
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
