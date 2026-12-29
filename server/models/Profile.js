import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    availability: {
      type: String,
      default: 'AVAILABLE FOR OPPORTUNITIES',
      trim: true,
    },
    intro: {
      type: String,
      default: '',
      trim: true,
    },
    biography: {
      type: String,
      default: '',
      trim: true,
    },
    resumeUrl: {
      type: String,
      default: '/resume.pdf',
      trim: true,
    },
  },
  { timestamps: true }
);

export const Profile =
  mongoose.models.Profile || mongoose.model('Profile', profileSchema);
