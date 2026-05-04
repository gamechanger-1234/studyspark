import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';
import { db } from '@/lib/firebase';

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    // In a real app, verify admin session/token here
    const authHeader = request.headers.get('authorization');
    if (authHeader !== 'Bearer admin-secret-token') {
       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!id) {
      return NextResponse.json({ error: 'Resource ID is required' }, { status: 400 });
    }

    const docRef = db.collection('resources').doc(id);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
    }

    const resource = docSnap.data();

    // Delete from Cloudinary if it has a publicId
    if (resource?.cloudinaryPublicId) {
      try {
        await cloudinary.uploader.destroy(resource.cloudinaryPublicId, { resource_type: 'image' });
      } catch (err) {
        console.error('Cloudinary deletion failed (might already be deleted):', err);
      }
    }

    // Delete from Firestore
    await docRef.delete();

    return NextResponse.json({ success: true, message: 'Resource deleted successfully' });
  } catch (error) {
    console.error('Delete Resource Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
