import { Profile } from '../models/Profile.js';
import { DEFAULT_PROFILE } from '../services/defaultPortfolioData.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getProfile = asyncHandler(async (_req, res) => {
  const profile = await Profile.findOne({ singletonKey: 'primary' });

  if (!profile) {
    const { singletonKey: _ignored, ...fallback } = DEFAULT_PROFILE;
    return res.status(200).json({
      success: true,
      isDefaultFallback: true,
      data: fallback,
    });
  }

  return res.status(200).json({
    success: true,
    isDefaultFallback: false,
    data: profile,
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const updates = req.validatedBody;
  const existing = await Profile.findOne({ singletonKey: 'primary' });

  let saved;
  if (!existing) {
    saved = await Profile.create({
      ...DEFAULT_PROFILE,
      ...updates,
      singletonKey: 'primary',
    });
  } else {
    saved = await Profile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: updates },
      { new: true, runValidators: true }
    );
  }

  res.status(200).json({
    success: true,
    message: 'Profile information updated successfully.',
    data: saved,
  });
});
