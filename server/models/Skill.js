import mongoose from 'mongoose';

export const SKILL_CATEGORIES = [
  'languages',
  'frontend',
  'backend',
  'databases',
  'tools',
];

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      maxlength: 60,
    },
    iconId: {
      type: String,
      required: [true, 'Skill icon identifier is required'],
      lowercase: true,
      trim: true,
      maxlength: 40,
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      enum: {
        values: SKILL_CATEGORIES,
        message: 'Category must be one of: languages, frontend, backend, databases, tools',
      },
    },
    proficiency: {
      type: String,
      default: '',
      trim: true,
      maxlength: 40,
    },
    order: {
      type: Number,
      default: 0,
    },
    visible: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = String(ret._id);
        delete ret.__v;
        return ret;
      },
    },
  }
);

skillSchema.index({ category: 1, order: 1, name: 1 });
skillSchema.index({ category: 1, name: 1 }, { unique: true });

export const Skill =
  mongoose.models.Skill || mongoose.model('Skill', skillSchema);
