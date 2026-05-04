import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';

export async function GET() {
  try {
    const snapshot = await db.collection('resources').limit(1).get();
    return NextResponse.json({ 
      success: true, 
      message: 'Connection successful!', 
      docsFound: snapshot.docs.length 
    });
  } catch (error: any) {
    return NextResponse.json({ 
      success: false, 
      errorName: error.name,
      errorMessage: error.message,
      errorCode: error.code,
      stack: error.stack
    }, { status: 200 });
  }
}
