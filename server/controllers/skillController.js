import { Skill, SKILL_CATEGORIES } from '../models/Skill.js';
import { asyncHandler, createHttpError } from '../middleware/asyncHandler.js';

const CATEGORY_METADATA = {
  languages: { id: 'languages', title: 'Languages', icon: 'code' },
  frontend: { id: 'frontend', title: 'Frontend', icon: 'monitor' },
  backend: { id: 'backend', title: 'Backend', icon: 'server' },
  databases: { id: 'databases', title: 'Databases', icon: 'database' },
  tools: { id: 'tools', title: 'Tools & Platforms', icon: 'wrench' },
};

function groupSkillsByCategory(skills) {
  return SKILL_CATEGORIES.map((categoryKey) => {
    const meta = CATEGORY_METADATA[categoryKey];
    const items = skills
      .filter((s) => s.category === categoryKey)
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

    return {
      ...meta,
      skills: items,
    };
  });
}

export const getSkills = asyncHandler(async (req, res) => {
  const includeHidden =
    Boolean(req.admin) && req.query.includeHidden === 'true';

  const filter = includeHidden ? {} : { visible: true };
  if (
    typeof req.query.category === 'string' &&
    SKILL_CATEGORIES.includes(req.query.category.toLowerCase())
  ) {
    filter.category = req.query.category.toLowerCase();
  }

  const skills = await Skill.find(filter).sort({
    category: 1,
    order: 1,
    name: 1,
  });

  const serialized = skills.map((s) => s.toJSON());

  res.status(200).json({
    success: true,
    count: serialized.length,
    data: serialized,
    categories: groupSkillsByCategory(serialized),
  });
});

export const getSkillById = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) {
    throw createHttpError(404, 'Skill not found.');
  }

  res.status(200).json({
    success: true,
    data: skill,
  });
});

export const createSkill = asyncHandler(async (req, res) => {
  const payload = req.validatedBody;

  const duplicate = await Skill.findOne({
    category: payload.category,
    name: { $regex: `^${payload.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' },
  });

  if (duplicate) {
    throw createHttpError(
      409,
      `Skill "${payload.name}" already exists in the "${payload.category}" category.`
    );
  }

  const created = await Skill.create(payload);

  res.status(201).json({
    success: true,
    message: 'Skill created successfully.',
    data: created,
  });
});

export const updateSkill = asyncHandler(async (req, res) => {
  const payload = req.validatedBody;

  const existing = await Skill.findById(req.params.id);
  if (!existing) {
    throw createHttpError(404, 'Skill not found.');
  }

  const nextName = payload.name ?? existing.name;
  const nextCategory = payload.category ?? existing.category;

  const duplicate = await Skill.findOne({
    _id: { $ne: existing._id },
    category: nextCategory,
    name: { $regex: `^${nextName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' },
  });

  if (duplicate) {
    throw createHttpError(
      409,
      `Skill "${nextName}" already exists in the "${nextCategory}" category.`
    );
  }

  Object.assign(existing, payload);
  await existing.save();

  res.status(200).json({
    success: true,
    message: 'Skill updated successfully.',
    data: existing,
  });
});

export const deleteSkill = asyncHandler(async (req, res) => {
  const deleted = await Skill.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw createHttpError(404, 'Skill not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Skill deleted successfully.',
    data: { id: String(deleted._id) },
  });
});
