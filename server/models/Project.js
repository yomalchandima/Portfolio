import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 140,
      match: [
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        'Slug must contain only lowercase letters, numbers, and hyphens',
      ],
    },
    category: {
      type: String,
      default: 'Personal Project',
      trim: true,
      maxlength: 80,
    },
    description: {
      type: String,
      required: [true, 'Short project description is required'],
      trim: true,
      maxlength: 600,
    },
    details: {
      type: String,
      default: '',
      trim: true,
      maxlength: 6000,
    },
    technologies: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length <= 25,
        message: 'A project cannot have more than 25 technology tags',
      },
    },
    imageUrl: {
      type: String,
      default: '/images/project-mern-posts.svg',
      trim: true,
      maxlength: 500,
    },
    githubUrl: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    liveUrl: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    featured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = String(ret._id);
        ret.image = ret.imageUrl || '';
        ret.shortDescription = ret.description;
        delete ret.__v;
        return ret;
      },
    },
  }
);

projectSchema.index({ featured: -1, order: 1, createdAt: -1 });

export const Project =
  mongoose.models.Project || mongoose.model('Project', projectSchema);
