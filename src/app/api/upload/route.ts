import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';
import { db } from '@/lib/firebase';
import crypto from 'crypto';
import { Readable } from 'stream';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const file = formData.get('file') as File | null;
    const subjectName = formData.get('subjectName') as string;
    const year = formData.get('year') as string;
    const course = formData.get('course') as string;
    const description = formData.get('description') as string;
    const uploaderName = formData.get('uploaderName') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (!subjectName || !year) {
      return NextResponse.json({ error: 'Subject Name and Year are required' }, { status: 400 });
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 });
    }

    // Validate file size (10MB)
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File size exceeds 10MB limit' }, { status: 400 });
    }

    // Convert file to Buffer for Cloudinary upload
    const arrayBuffer = await file.arrayBuffer();
    // Use new Uint8Array to ensure ArrayBuffer is properly converted to Buffer in Next.js
    const buffer = Buffer.from(new Uint8Array(arrayBuffer));
    console.log(`Uploading file ${file.name}, size: ${file.size}, buffer length: ${buffer.length}`);

    const uniqueId = crypto.randomUUID();

    // Upload to Cloudinary using a stream
    const uploadResult: any = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'resources',
          resource_type: 'raw', // Use raw for PDF documents to ensure they open correctly without conversion
          public_id: `${uniqueId}-${file.name}`,
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );
      Readable.from(buffer).pipe(uploadStream);
    });

    console.log(`Cloudinary reported bytes saved: ${uploadResult.bytes}`);
    const pdfUrl = uploadResult.secure_url;

    // Save metadata to Firestore
    const resourceData = {
      subjectName,
      year: parseInt(year),
      course,
      description: description || '',
      uploaderName: uploaderName || 'Anonymous',
      pdfUrl,
      fileName: file.name,
      cloudinaryPublicId: uploadResult.public_id,
      createdAt: new Date().toISOString(),
    };

    const docRef = await db.collection('resources').add(resourceData);

    return NextResponse.json({ 
      success: true, 
      resource: { _id: docRef.id, ...resourceData }
    }, { status: 201 });

  } catch (error: any) {
    console.error('Upload Error:', error?.message ?? error);
    console.error('Stack:', error?.stack);
    const message = error?.message ?? 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
