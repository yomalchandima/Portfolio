import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Profile } from '../models/Profile.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getAdminOverviewStats = asyncHandler(async (_req, res) => {
  const [
    totalProjects,
    featuredProjects,
    totalSkills,
    visibleSkills,
    totalMessages,
    unreadMessages,
    profileDoc,
    recentMessages,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ featured: true }),
    Skill.countDocuments(),
    Skill.countDocuments({ visible: true }),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ status: 'unread' }),
    Profile.findOne({ singletonKey: 'primary' }).select('name title availability updatedAt'),
    ContactMessage.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email subject status createdAt'),
  ]);

  res.status(200).json({
    success: true,
    data: {
      projects: {
        total: totalProjects,
        featured: featuredProjects,
      },
      skills: {
        total: totalSkills,
        visible: visibleSkills,
      },
      messages: {
        total: totalMessages,
        unread: unreadMessages,
      },
      profile: {
        initialized: Boolean(profileDoc),
        name: profileDoc?.name || 'Yomal Peiris',
        availability: profileDoc?.availability || 'AVAILABLE FOR OPPORTUNITIES',
        updatedAt: profileDoc?.updatedAt || null,
      },
      recentMessages,
    },
  });
});
