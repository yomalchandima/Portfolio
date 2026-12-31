import mongoose from 'mongoose';

const quickFactSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true, maxlength: 40 },
    label: { type: String, required: true, trim: true, maxlength: 60 },
    value: { type: String, required: true, trim: true, maxlength: 120 },
    icon: { type: String, default: 'layers', trim: true, maxlength: 40 },
  },
  { _id: false }
);

const highlightSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true, maxlength: 40 },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    primary: { type: String, required: true, trim: true, maxlength: 180 },
    secondary: { type: String, default: '', trim: true, maxlength: 180 },
    icon: { type: String, default: 'layers', trim: true, maxlength: 40 },
  },
  { _id: false }
);

const timelineItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true, maxlength: 60 },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    badge: { type: String, default: 'Experience', trim: true, maxlength: 40 },
    period: { type: String, default: '', trim: true, maxlength: 40 },
    isHighlighted: { type: Boolean, default: false },
  },
  { _id: false }
);

const contactChannelSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true, maxlength: 40 },
    label: { type: String, required: true, trim: true, maxlength: 60 },
    value: { type: String, required: true, trim: true, maxlength: 160 },
    href: { type: String, required: true, trim: true, maxlength: 300 },
    icon: { type: String, default: 'mail', trim: true, maxlength: 40 },
    external: { type: Boolean, default: false },
  },
  { _id: false }
);

const codeProfileSchema = new mongoose.Schema(
  {
    fileName: { type: String, default: 'portfolio.js', trim: true, maxlength: 60 },
    variableName: { type: String, default: 'developer', trim: true, maxlength: 40 },
    fields: {
      name: { type: String, default: 'Yomal Peiris', trim: true, maxlength: 100 },
      role: { type: String, default: 'Software Developer', trim: true, maxlength: 120 },
      education: {
        type: String,
        default: 'BSc in Computer Science (UCSC)',
        trim: true,
        maxlength: 160,
      },
      interests: {
        type: [String],
        default: ['Web Development', 'Cloud', 'Systems'],
      },
      status: {
        type: String,
        default: 'Building & Learning',
        trim: true,
        maxlength: 100,
      },
    },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true,
      immutable: true,
    },
    logoText: {
      type: String,
      default: 'YP',
      trim: true,
      maxlength: 12,
    },
    greeting: {
      type: String,
      default: 'Hello, I’m',
      trim: true,
      maxlength: 60,
    },
    name: {
      type: String,
      required: [true, 'Profile name is required'],
      trim: true,
      maxlength: 100,
    },
    title: {
      type: String,
      required: [true, 'Professional title is required'],
      trim: true,
      maxlength: 140,
    },
    availability: {
      type: String,
      default: 'AVAILABLE FOR OPPORTUNITIES',
      trim: true,
      maxlength: 100,
    },
    location: {
      type: String,
      default: 'Sri Lanka',
      trim: true,
      maxlength: 100,
    },
    intro: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    aboutHeading: {
      type: String,
      default: 'A little about me',
      trim: true,
      maxlength: 120,
    },
    biography: {
      type: String,
      default: '',
      trim: true,
      maxlength: 2500,
    },
    resumeUrl: {
      type: String,
      default: '/resume.pdf',
      trim: true,
      maxlength: 500,
    },
    profileImageUrl: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    githubProfileUrl: {
      type: String,
      default: 'https://github.com/YomalPeiris',
      trim: true,
      maxlength: 300,
    },
    codeProfile: {
      type: codeProfileSchema,
      default: () => ({}),
    },
    quickFacts: {
      type: [quickFactSchema],
      default: [],
    },
    highlights: {
      type: [highlightSchema],
      default: [],
    },
    timelineHeading: {
      type: String,
      default: 'Experience & Learning',
      trim: true,
      maxlength: 100,
    },
    timeline: {
      type: [timelineItemSchema],
      default: [],
    },
    contactHeading: {
      type: String,
      default: 'Let’s work together',
      trim: true,
      maxlength: 120,
    },
    contactDescription: {
      type: String,
      default:
        'Have a project idea, collaboration opportunity or just want to say hi? Feel free to reach out.',
      trim: true,
      maxlength: 400,
    },
    contactChannels: {
      type: [contactChannelSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = String(ret._id);
        delete ret.singletonKey;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const Profile =
  mongoose.models.Profile || mongoose.model('Profile', profileSchema);
