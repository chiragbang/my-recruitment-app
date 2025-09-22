import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema(
  {
    // Basic Information
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    bio: { type: String, default: '' },

    // Candidate-Specific Fields
    skills: [{ type: String, trim: true }],
    experience: { type: Number, default: 0 }, // in years
    education: [
      {
        degree: String,
        institution: String,
        yearOfCompletion: Number,
      },
    ],
    resumeUrl: { type: String, default: '' },
    portfolioUrl: { type: String, default: '' },
    appliedJobs: [{ type: Schema.Types.ObjectId, ref: 'Job' }],
    savedJobs: [{ type: Schema.Types.ObjectId, ref: 'Job' }],

    // Recruiter-Related Info (kept as optional in case users also act as recruiters)
    company: {
      name: { type: String, default: '' },
      website: { type: String, default: '' },
      position: { type: String, default: '' },
    },
    postedJobs: [{ type: Schema.Types.ObjectId, ref: 'Job' }],

    // Profile Enhancements
    profileImage: { type: String, default: '' },
    contactNumber: { type: String, default: '' },
    location: { type: String, default: '' },

    // Account Status and Metadata
    isVerified: { type: Boolean, default: false },
    lastLogin: { type: Date },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
