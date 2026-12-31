import mongoose from 'mongoose';
import { SKILL_CATEGORIES } from '../models/Skill.js';
import { createHttpError } from './asyncHandler.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugifyText(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function isValidUrlOrRelativePath(value, { allowRelative = false } = {}) {
  if (typeof value !== 'string' || !value.trim()) {
    return false;
  }
  const trimmed = value.trim();
  if (allowRelative && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidContactHref(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return false;
  }
  const trimmed = value.trim();
  if (trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
    return trimmed.length > 7;
  }
  return isValidUrlOrRelativePath(trimmed, { allowRelative: true });
}

export function validateObjectId(paramName = 'id') {
  return (req, _res, next) => {
    const value = req.params[paramName];
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return next(
        createHttpError(400, `Invalid ${paramName} parameter format`)
      );
    }
    return next();
  };
}

export function validateLoginPayload(req, _res, next) {
  const { email, password } = req.body || {};
  const errors = [];

  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push('A valid administrator email address is required.');
  }

  if (typeof password !== 'string' || password.length === 0) {
    errors.push('Password is required.');
  } else if (password.length > 200) {
    errors.push('Password exceeds maximum length.');
  }

  if (errors.length > 0) {
    return next(createHttpError(400, errors[0], errors));
  }

  req.body.email = email.trim().toLowerCase();
  return next();
}

export function validateProjectPayload({ partial = false } = {}) {
  return (req, _res, next) => {
    const body = req.body || {};
    const errors = [];
    const cleaned = {};

    if (!partial || body.title !== undefined) {
      if (typeof body.title !== 'string' || body.title.trim().length < 2) {
        errors.push('Project title must be at least 2 characters.');
      } else if (body.title.trim().length > 120) {
        errors.push('Project title cannot exceed 120 characters.');
      } else {
        cleaned.title = body.title.trim();
      }
    }

    if (body.slug !== undefined && String(body.slug).trim() !== '') {
      const normalizedSlug = slugifyText(body.slug);
      if (!normalizedSlug || !SLUG_REGEX.test(normalizedSlug)) {
        errors.push('Project slug must contain only lowercase letters, numbers, and hyphens.');
      } else if (normalizedSlug.length > 140) {
        errors.push('Project slug cannot exceed 140 characters.');
      } else {
        cleaned.slug = normalizedSlug;
      }
    } else if (!partial && cleaned.title) {
      cleaned.slug = slugifyText(cleaned.title);
      if (!cleaned.slug) {
        errors.push('Unable to generate a valid slug from project title.');
      }
    }

    const rawDescription =
      body.description !== undefined ? body.description : body.shortDescription;

    if (!partial || rawDescription !== undefined) {
      if (typeof rawDescription !== 'string' || rawDescription.trim().length < 5) {
        errors.push('Project description must be at least 5 characters.');
      } else if (rawDescription.trim().length > 600) {
        errors.push('Project description cannot exceed 600 characters.');
      } else {
        cleaned.description = rawDescription.trim();
      }
    }

    if (body.details !== undefined) {
      if (typeof body.details !== 'string') {
        errors.push('Project details must be a string.');
      } else if (body.details.trim().length > 6000) {
        errors.push('Project details cannot exceed 6000 characters.');
      } else {
        cleaned.details = body.details.trim();
      }
    }

    if (body.category !== undefined) {
      if (typeof body.category !== 'string' || !body.category.trim()) {
        errors.push('Project category must be a non-empty string.');
      } else if (body.category.trim().length > 80) {
        errors.push('Project category cannot exceed 80 characters.');
      } else {
        cleaned.category = body.category.trim();
      }
    }

    if (body.technologies !== undefined) {
      let techList = body.technologies;
      if (typeof techList === 'string') {
        techList = techList
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);
      }
      if (!Array.isArray(techList)) {
        errors.push('Technologies must be an array of strings.');
      } else if (techList.length > 25) {
        errors.push('Cannot assign more than 25 technologies to a project.');
      } else {
        cleaned.technologies = techList
          .map((item) => (typeof item === 'string' ? item.trim() : ''))
          .filter(Boolean)
          .slice(0, 25);
      }
    }

    const rawImage = body.imageUrl !== undefined ? body.imageUrl : body.image;
    if (rawImage !== undefined) {
      const trimmedImage = typeof rawImage === 'string' ? rawImage.trim() : '';
      if (
        trimmedImage !== '' &&
        !isValidUrlOrRelativePath(trimmedImage, { allowRelative: true })
      ) {
        errors.push('Project image must be a valid URL or relative asset path (starting with /).');
      } else {
        cleaned.imageUrl = trimmedImage || '/images/project-mern-posts.svg';
      }
    }

    if (body.githubUrl !== undefined) {
      const trimmedGithub =
        typeof body.githubUrl === 'string' ? body.githubUrl.trim() : '';
      if (
        trimmedGithub !== '' &&
        !isValidUrlOrRelativePath(trimmedGithub, { allowRelative: false })
      ) {
        errors.push('Repository URL must be a valid http:// or https:// URL.');
      } else {
        cleaned.githubUrl = trimmedGithub;
      }
    }

    if (body.liveUrl !== undefined) {
      const trimmedLive =
        typeof body.liveUrl === 'string' ? body.liveUrl.trim() : '';
      if (
        trimmedLive !== '' &&
        !isValidUrlOrRelativePath(trimmedLive, { allowRelative: false })
      ) {
        errors.push('Live demo URL must be a valid http:// or https:// URL.');
      } else {
        cleaned.liveUrl = trimmedLive;
      }
    }

    if (body.featured !== undefined) {
      if (typeof body.featured !== 'boolean') {
        errors.push('Featured status must be a boolean.');
      } else {
        cleaned.featured = body.featured;
      }
    }

    if (body.order !== undefined) {
      const parsedOrder = Number(body.order);
      if (!Number.isInteger(parsedOrder) || parsedOrder < -1000 || parsedOrder > 10000) {
        errors.push('Display order must be a valid integer.');
      } else {
        cleaned.order = parsedOrder;
      }
    }

    if (partial && Object.keys(cleaned).length === 0 && errors.length === 0) {
      errors.push('At least one valid project field must be provided for update.');
    }

    if (errors.length > 0) {
      return next(createHttpError(400, errors[0], errors));
    }

    req.validatedBody = cleaned;
    return next();
  };
}

export function validateSkillPayload({ partial = false } = {}) {
  return (req, _res, next) => {
    const body = req.body || {};
    const errors = [];
    const cleaned = {};

    if (!partial || body.name !== undefined) {
      if (typeof body.name !== 'string' || body.name.trim().length < 1) {
        errors.push('Skill name is required.');
      } else if (body.name.trim().length > 60) {
        errors.push('Skill name cannot exceed 60 characters.');
      } else {
        cleaned.name = body.name.trim();
      }
    }

    if (!partial || body.category !== undefined) {
      const cat =
        typeof body.category === 'string' ? body.category.trim().toLowerCase() : '';
      if (!SKILL_CATEGORIES.includes(cat)) {
        errors.push(
          `Skill category must be one of: ${SKILL_CATEGORIES.join(', ')}.`
        );
      } else {
        cleaned.category = cat;
      }
    }

    if (body.iconId !== undefined) {
      if (typeof body.iconId !== 'string' || !body.iconId.trim()) {
        errors.push('Skill iconId must be a non-empty string.');
      } else {
        cleaned.iconId = body.iconId.trim().toLowerCase().slice(0, 40);
      }
    } else if (!partial && cleaned.name) {
      cleaned.iconId = cleaned.name
        .toLowerCase()
        .replace(/\.js$/i, 'js')
        .replace(/[^a-z0-9]+/g, '')
        .slice(0, 40) || 'code';
    }

    if (body.proficiency !== undefined) {
      if (typeof body.proficiency !== 'string' || body.proficiency.trim().length > 40) {
        errors.push('Proficiency must be a string up to 40 characters.');
      } else {
        cleaned.proficiency = body.proficiency.trim();
      }
    }

    if (body.order !== undefined) {
      const parsedOrder = Number(body.order);
      if (!Number.isInteger(parsedOrder) || parsedOrder < -1000 || parsedOrder > 10000) {
        errors.push('Display order must be a valid integer.');
      } else {
        cleaned.order = parsedOrder;
      }
    }

    if (body.visible !== undefined) {
      if (typeof body.visible !== 'boolean') {
        errors.push('Visible field must be a boolean.');
      } else {
        cleaned.visible = body.visible;
      }
    }

    if (partial && Object.keys(cleaned).length === 0 && errors.length === 0) {
      errors.push('At least one valid skill field must be provided for update.');
    }

    if (errors.length > 0) {
      return next(createHttpError(400, errors[0], errors));
    }

    req.validatedBody = cleaned;
    return next();
  };
}

export function validateProfilePayload(req, _res, next) {
  const body = req.body || {};
  const errors = [];
  const cleaned = {};

  const stringRules = [
    ['logoText', 1, 12],
    ['greeting', 1, 60],
    ['name', 2, 100],
    ['title', 2, 140],
    ['availability', 0, 100],
    ['location', 0, 100],
    ['intro', 0, 500],
    ['aboutHeading', 1, 120],
    ['biography', 0, 2500],
    ['timelineHeading', 1, 100],
    ['contactHeading', 1, 120],
    ['contactDescription', 0, 400],
  ];

  for (const [field, minLen, maxLen] of stringRules) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== 'string') {
        errors.push(`${field} must be a string.`);
      } else {
        const val = body[field].trim();
        if (val.length < minLen) {
          errors.push(`${field} must be at least ${minLen} character(s).`);
        } else if (val.length > maxLen) {
          errors.push(`${field} cannot exceed ${maxLen} characters.`);
        } else {
          cleaned[field] = val;
        }
      }
    }
  }

  if (body.resumeUrl !== undefined) {
    const val = typeof body.resumeUrl === 'string' ? body.resumeUrl.trim() : '';
    if (val && !isValidUrlOrRelativePath(val, { allowRelative: true })) {
      errors.push('Resume URL must be a valid http(s) URL or relative path.');
    } else {
      cleaned.resumeUrl = val || '/resume.pdf';
    }
  }

  if (body.profileImageUrl !== undefined) {
    const val =
      typeof body.profileImageUrl === 'string' ? body.profileImageUrl.trim() : '';
    if (val && !isValidUrlOrRelativePath(val, { allowRelative: true })) {
      errors.push('Profile image URL must be a valid http(s) URL or relative path.');
    } else {
      cleaned.profileImageUrl = val;
    }
  }

  if (body.githubProfileUrl !== undefined) {
    const val =
      typeof body.githubProfileUrl === 'string' ? body.githubProfileUrl.trim() : '';
    if (val && !isValidUrlOrRelativePath(val, { allowRelative: false })) {
      errors.push('GitHub profile URL must be a valid http(s) URL.');
    } else {
      cleaned.githubProfileUrl = val;
    }
  }

  if (body.codeProfile !== undefined) {
    if (typeof body.codeProfile !== 'object' || body.codeProfile === null) {
      errors.push('codeProfile must be an object.');
    } else {
      const cp = body.codeProfile;
      const fields = cp.fields || {};
      const interests = Array.isArray(fields.interests)
        ? fields.interests
            .map((i) => (typeof i === 'string' ? i.trim() : ''))
            .filter(Boolean)
            .slice(0, 10)
        : ['Web Development', 'Cloud', 'Systems'];

      cleaned.codeProfile = {
        fileName:
          typeof cp.fileName === 'string' && cp.fileName.trim()
            ? cp.fileName.trim().slice(0, 60)
            : 'portfolio.js',
        variableName:
          typeof cp.variableName === 'string' && cp.variableName.trim()
            ? cp.variableName.trim().slice(0, 40)
            : 'developer',
        fields: {
          name:
            typeof fields.name === 'string' && fields.name.trim()
              ? fields.name.trim().slice(0, 100)
              : cleaned.name || 'Yomal Peiris',
          role:
            typeof fields.role === 'string' && fields.role.trim()
              ? fields.role.trim().slice(0, 120)
              : 'Software Developer',
          education:
            typeof fields.education === 'string' && fields.education.trim()
              ? fields.education.trim().slice(0, 160)
              : 'BSc in Computer Science (UCSC)',
          interests,
          status:
            typeof fields.status === 'string' && fields.status.trim()
              ? fields.status.trim().slice(0, 100)
              : 'Building & Learning',
        },
      };
    }
  }

  if (body.quickFacts !== undefined) {
    if (!Array.isArray(body.quickFacts) || body.quickFacts.length > 8) {
      errors.push('quickFacts must be an array of up to 8 items.');
    } else {
      cleaned.quickFacts = body.quickFacts
        .filter((item) => item && typeof item === 'object')
        .map((item, idx) => ({
          id: String(item.id || `fact-${idx + 1}`).trim().slice(0, 40),
          label: String(item.label || '').trim().slice(0, 60),
          value: String(item.value || '').trim().slice(0, 120),
          icon: String(item.icon || 'layers').trim().slice(0, 40),
        }))
        .filter((item) => item.label && item.value);
    }
  }

  if (body.highlights !== undefined) {
    if (!Array.isArray(body.highlights) || body.highlights.length > 8) {
      errors.push('highlights must be an array of up to 8 items.');
    } else {
      cleaned.highlights = body.highlights
        .filter((item) => item && typeof item === 'object')
        .map((item, idx) => ({
          id: String(item.id || `highlight-${idx + 1}`).trim().slice(0, 40),
          title: String(item.title || '').trim().slice(0, 80),
          primary: String(item.primary || '').trim().slice(0, 180),
          secondary: item.secondary ? String(item.secondary).trim().slice(0, 180) : '',
          icon: String(item.icon || 'layers').trim().slice(0, 40),
        }))
        .filter((item) => item.title && item.primary);
    }
  }

  if (body.timeline !== undefined) {
    if (!Array.isArray(body.timeline) || body.timeline.length > 20) {
      errors.push('timeline must be an array of up to 20 entries.');
    } else {
      cleaned.timeline = body.timeline
        .filter((item) => item && typeof item === 'object')
        .map((item, idx) => ({
          id: String(item.id || `timeline-${idx + 1}`).trim().slice(0, 60),
          title: String(item.title || '').trim().slice(0, 140),
          description: String(item.description || '').trim().slice(0, 500),
          badge: String(item.badge || 'Experience').trim().slice(0, 40),
          period: String(item.period || '').trim().slice(0, 40),
          isHighlighted: Boolean(item.isHighlighted),
        }))
        .filter((item) => item.title && item.description);
    }
  }

  if (body.contactChannels !== undefined) {
    if (!Array.isArray(body.contactChannels) || body.contactChannels.length > 10) {
      errors.push('contactChannels must be an array of up to 10 items.');
    } else {
      const sanitizedChannels = [];
      for (const [idx, item] of body.contactChannels.entries()) {
        if (!item || typeof item !== 'object') continue;
        const label = String(item.label || '').trim().slice(0, 60);
        const value = String(item.value || '').trim().slice(0, 160);
        const href = String(item.href || '').trim().slice(0, 300);
        if (!label || !value || !href) continue;
        if (!isValidContactHref(href)) {
          errors.push(`Invalid contact channel link for "${label}".`);
          break;
        }
        sanitizedChannels.push({
          id: String(item.id || slugifyText(label) || `channel-${idx + 1}`)
            .trim()
            .slice(0, 40),
          label,
          value,
          href,
          icon: String(item.icon || 'mail').trim().slice(0, 40),
          external: Boolean(item.external ?? href.startsWith('http')),
        });
      }
      cleaned.contactChannels = sanitizedChannels;
    }
  }

  if (Object.keys(cleaned).length === 0 && errors.length === 0) {
    errors.push('At least one profile field must be provided.');
  }

  if (errors.length > 0) {
    return next(createHttpError(400, errors[0], errors));
  }

  req.validatedBody = cleaned;
  return next();
}

export function validateContactPayload(req, _res, next) {
  const body = req.body || {};
  const errors = [];

  // Honeypot anti-spam trap: bots frequently fill hidden "website" or "company_url" inputs
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    req.isSpamSubmission = true;
    return next();
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    errors.push('Your name must be between 2 and 100 characters.');
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.push('Please enter a valid email address.');
  }

  if (subject.length > 200) {
    errors.push('Subject cannot exceed 200 characters.');
  }

  if (message.length < 10 || message.length > 4000) {
    errors.push('Message must be between 10 and 4000 characters.');
  }

  if (errors.length > 0) {
    return next(createHttpError(400, errors[0], errors));
  }

  req.validatedBody = { name, email, subject, message };
  return next();
}

export function validateContactStatusPayload(req, _res, next) {
  const body = req.body || {};
  const allowedStatuses = ['unread', 'read', 'archived'];

  if (typeof body.isRead === 'boolean') {
    req.validatedBody = {
      isRead: body.isRead,
      status: body.isRead ? 'read' : 'unread',
    };
    return next();
  }

  if (typeof body.status === 'string' && allowedStatuses.includes(body.status)) {
    req.validatedBody = {
      status: body.status,
      isRead: body.status === 'read',
    };
    return next();
  }

  return next(
    createHttpError(
      400,
      'Provide either boolean "isRead" or "status" (unread, read, archived).'
    )
  );
}
