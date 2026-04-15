import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

export async function GET() {
  const uri = process.env.MONGODB_URI;

  // Check 1: env var exists
  if (!uri) {
    return NextResponse.json({
      status: 'FAIL',
      problem: 'MONGODB_URI environment variable is not set in Vercel',
      fix: 'Go to Vercel Dashboard → Settings → Environment Variables → add MONGODB_URI',
    }, { status: 500 });
  }

  // Check 2: URI format looks right
  if (!uri.startsWith('mongodb')) {
    return NextResponse.json({
      status: 'FAIL',
      problem: 'MONGODB_URI does not look like a valid MongoDB connection string',
      uriStart: uri.substring(0, 20) + '...',
      fix: 'Should start with mongodb:// or mongodb+srv://',
    }, { status: 500 });
  }

  // Check 3: try connecting
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000, bufferCommands: false });
    return NextResponse.json({
      status: 'OK',
      message: 'MongoDB connected successfully!',
      uriStart: uri.substring(0, 30) + '...',
      readyState: mongoose.connection.readyState,
    });
  } catch (e: any) {
    return NextResponse.json({
      status: 'FAIL',
      problem: e?.message || 'Unknown connection error',
      uriStart: uri.substring(0, 30) + '...',
      fix: e?.message?.includes('ENOTFOUND')
        ? 'Wrong cluster hostname in MONGODB_URI — copy it fresh from Atlas → Connect → Drivers'
        : e?.message?.includes('Authentication')
        ? 'Wrong username or password in MONGODB_URI'
        : e?.message?.includes('timed out') || e?.message?.includes('ECONNREFUSED')
        ? 'IP not whitelisted — go to MongoDB Atlas → Network Access → Add 0.0.0.0/0'
        : 'Check your MONGODB_URI and MongoDB Atlas Network Access settings',
    }, { status: 500 });
  }
}