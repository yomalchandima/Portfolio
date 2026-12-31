import { ContactMessage } from '../models/ContactMessage.js';
import { asyncHandler, createHttpError } from '../middleware/asyncHandler.js';

export const submitContactMessage = asyncHandler(async (req, res) => {
  // Silently accept honeypot-flagged bot submissions without persisting spam
  if (req.isSpamSubmission) {
    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received.',
    });
  }

  const created = await ContactMessage.create({
    ...req.validatedBody,
    status: 'unread',
    isRead: false,
  });

  return res.status(201).json({
    success: true,
    message: 'Thank you! Your message has been sent successfully.',
    data: {
      id: String(created._id),
      createdAt: created.createdAt,
    },
  });
});

export const getContactMessages = asyncHandler(async (req, res) => {
  const filter = {};
  if (
    typeof req.query.status === 'string' &&
    ['unread', 'read', 'archived'].includes(req.query.status)
  ) {
    filter.status = req.query.status;
  }

  const [messages, unreadCount] = await Promise.all([
    ContactMessage.find(filter).sort({ createdAt: -1 }),
    ContactMessage.countDocuments({ status: 'unread' }),
  ]);

  res.status(200).json({
    success: true,
    count: messages.length,
    unreadCount,
    data: messages,
  });
});

export const getContactMessageById = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) {
    throw createHttpError(404, 'Contact message not found.');
  }

  res.status(200).json({
    success: true,
    data: message,
  });
});

export const updateContactMessageStatus = asyncHandler(async (req, res) => {
  const updated = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { $set: req.validatedBody },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw createHttpError(404, 'Contact message not found.');
  }

  res.status(200).json({
    success: true,
    message: `Message marked as ${updated.status}.`,
    data: updated,
  });
});

export const deleteContactMessage = asyncHandler(async (req, res) => {
  const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw createHttpError(404, 'Contact message not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Message deleted successfully.',
    data: { id: String(deleted._id) },
  });
});
