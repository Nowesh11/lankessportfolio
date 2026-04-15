import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';

export async function GET() {
  try {
    await dbConnect();
    const p = await Portfolio.findOne({});
    if (!p?.resumeFile)
      return NextResponse.json({ error: 'No resume uploaded' }, { status: 404 });
    const base64Data = p.resumeFile.split(',')[1];
    const buffer = Buffer.from(base64Data, 'base64');
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${p.resumeFileName || 'resume.pdf'}"`,
      },
    });
  } catch (e: any) {
    console.error('[resume GET]', e?.message || e);
    return NextResponse.json(
      { error: 'Failed to fetch resume', detail: e?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}