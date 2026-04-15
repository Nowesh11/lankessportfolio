import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Certificate from '@/models/Certificate';
import mongoose from 'mongoose';

export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    const body = await req.json();
    const cert = await Certificate.findByIdAndUpdate(id, body, { new: true });
    if (!cert) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(cert);
  } catch (e: any) {
    console.error('[certificates PUT]', e?.message || e);
    return NextResponse.json(
      { error: 'Failed to update certificate', detail: e?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    await Certificate.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (e: any) {
    console.error('[certificates DELETE]', e?.message || e);
    return NextResponse.json(
      { error: 'Failed to delete certificate', detail: e?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}