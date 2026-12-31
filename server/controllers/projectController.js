import { Project } from '../models/Project.js';
import { asyncHandler, createHttpError } from '../middleware/asyncHandler.js';

export const getProjects = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.featured === 'true') {
    filter.featured = true;
  } else if (req.query.featured === 'false') {
    filter.featured = false;
  }

  const projects = await Project.find(filter).sort({
    order: 1,
    featured: -1,
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
});

export const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    throw createHttpError(404, 'Project not found.');
  }

  res.status(200).json({
    success: true,
    data: project,
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const payload = req.validatedBody;

  const existingSlug = await Project.findOne({ slug: payload.slug });
  if (existingSlug) {
    throw createHttpError(
      409,
      `A project with slug "${payload.slug}" already exists.`
    );
  }

  const created = await Project.create(payload);

  res.status(201).json({
    success: true,
    message: 'Project created successfully.',
    data: created,
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const payload = req.validatedBody;

  if (payload.slug) {
    const duplicateSlug = await Project.findOne({
      slug: payload.slug,
      _id: { $ne: req.params.id },
    });
    if (duplicateSlug) {
      throw createHttpError(
        409,
        `Another project already uses slug "${payload.slug}".`
      );
    }
  }

  const updated = await Project.findByIdAndUpdate(
    req.params.id,
    { $set: payload },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw createHttpError(404, 'Project not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Project updated successfully.',
    data: updated,
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const deleted = await Project.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw createHttpError(404, 'Project not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Project deleted successfully.',
    data: { id: String(deleted._id) },
  });
});
