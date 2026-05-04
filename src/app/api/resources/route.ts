import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const subjectName = searchParams.get('subjectName')?.toLowerCase();
    const year = searchParams.get('year');
    const course = searchParams.get('course')?.toLowerCase();
    const search = searchParams.get('search')?.toLowerCase();

    // Fetch all resources ordered by createdAt
    const snapshot = await db.collection('resources').orderBy('createdAt', 'desc').get();
    
    let resources = snapshot.docs.map(doc => ({
      _id: doc.id,
      ...doc.data()
    }));

    // In-memory filtering (since Firestore lacks native case-insensitive substring search)
    if (subjectName) {
      resources = resources.filter((r: any) => 
        r.subjectName?.toLowerCase().includes(subjectName)
      );
    }
    
    if (search) {
      resources = resources.filter((r: any) => 
        r.subjectName?.toLowerCase().includes(search) || 
        r.course?.toLowerCase().includes(search) || 
        r.description?.toLowerCase().includes(search)
      );
    }
    
    if (year) {
      resources = resources.filter((r: any) => r.year === parseInt(year));
    }
    
    if (course) {
      resources = resources.filter((r: any) => 
        r.course?.toLowerCase().includes(course)
      );
    }

    return NextResponse.json({ resources });
  } catch (error) {
    console.error('Fetch Resources Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
