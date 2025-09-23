// import { NextRequest, NextResponse } from 'next/server';
// import bcrypt from 'bcryptjs';
// import connectDB from '../../../lib/db';
// import User from '../../../models/User';

// export async function POST(req: NextRequest) {
//   await connectDB();
//   const { email, password } = await req.json();

//   if (!email || !password) {
//     return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
//   }

//   const existingUser = await User.findOne({ email });
//   if (existingUser) {
//     return NextResponse.json({ error: 'User already exists' }, { status: 400 });
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);
//   const newUser = new User({ email, password: hashedPassword });
//   await newUser.save();

//   return NextResponse.json({ message: 'User registered successfully' }, { status: 201 });
// }
// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '../../../lib/db';
import User from '../../../models/User';

export async function POST(req: NextRequest) {
  await connectDB();
  const { email, password } = await req.json();

  if (!email || !password ) {
    return NextResponse.json(
      { error: 'Email, password, and name are required' },
      { status: 400 }
    );
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ error: 'User already exists' }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    email,
    password: hashedPassword,
    name: '',
    bio: '',
    skills: [],
    experience: 0,
    education: [],
    resumeUrl: '',
    portfolioUrl: '',
    appliedJobs: [],
    savedJobs: [],
    company: {
      name: '',
      website: '',
      position: '',
    },
    postedJobs: [],
    profileImage: '',
    contactNumber: '',
    location: '',
    isVerified: false,
    lastLogin: null,
  });

  await newUser.save();

  return NextResponse.json(
    { message: 'User registered successfully' },
    { status: 201 }
  );
}

