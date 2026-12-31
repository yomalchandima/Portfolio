import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const BCRYPT_ROUNDS = 12;

const adminUserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Administrator email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 160,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
      select: false,
    },
    name: {
      type: String,
      default: 'Administrator',
      trim: true,
      maxlength: 100,
    },
    role: {
      type: String,
      enum: ['admin'],
      default: 'admin',
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = String(ret._id);
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

adminUserSchema.methods.verifyPassword = function verifyPassword(candidatePassword) {
  if (!candidatePassword || !this.passwordHash) {
    return Promise.resolve(false);
  }
  return bcrypt.compare(String(candidatePassword), this.passwordHash);
};

adminUserSchema.statics.hashPassword = function hashPassword(plainPassword) {
  return bcrypt.hash(String(plainPassword), BCRYPT_ROUNDS);
};

export const AdminUser =
  mongoose.models.AdminUser || mongoose.model('AdminUser', adminUserSchema);
