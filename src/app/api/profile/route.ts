import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '../../../lib/db';
import User from '../../../models/User';

// ✅ GET: Fetch user profile
export async function GET(req: NextRequest) {
  await connectDB();
  const token = req.headers.get('authorization')?.split(' ')[1];
  if (!token) {
    return NextResponse.json({ error: 'No token provided' }, { status: 401 });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as { id: string };
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    return NextResponse.json(user, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }
}

type UpdateData = {
  name?: string;
  bio?: string;
  skills?: string[];
  experience?: number;
  education?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  contactNumber?: string;
  location?: string;
  profileImage?: string;
  company?: string;
};

// ✅ PUT: Update user profile
export async function PUT(req: NextRequest) {
  await connectDB();
  const token = req.headers.get('authorization')?.split(' ')[1];
  if (!token) {
    return NextResponse.json({ error: 'No token provided' }, { status: 401 });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as { id: string };
    const body = await req.json();

    // Destructure all fields you want to update
    const {
      name,
      bio,
      skills,
      experience,
      education,
      resumeUrl,
      portfolioUrl,
      contactNumber,
      location,
      profileImage,
      company,
    } = body;

    const updateData: UpdateData = {
      ...(name !== undefined && { name }),
      ...(bio !== undefined && { bio }),
      ...(skills !== undefined && { skills }),
      ...(experience !== undefined && { experience }),
      ...(education !== undefined && { education }),
      ...(resumeUrl !== undefined && { resumeUrl }),
      ...(portfolioUrl !== undefined && { portfolioUrl }),
      ...(contactNumber !== undefined && { contactNumber }),
      ...(location !== undefined && { location }),
      ...(profileImage !== undefined && { profileImage }),
      ...(company !== undefined && { company }),
    };

    const updatedUser = await User.findByIdAndUpdate(decoded.id, updateData, {
      new: true,
    }).select('-password');

    if (!updatedUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (err) {
    console.error('Update error:', err);
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }
}
