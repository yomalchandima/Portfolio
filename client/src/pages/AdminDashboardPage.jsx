import {
  FolderKanban,
  MessageSquare,
  UserCheck,
  Wrench,
} from 'lucide-react';
import AdminModuleCard from '../components/admin/AdminModuleCard';

const PLANNED_MODULES = [
  {
    id: 'projects',
    title: 'Manage Projects',
    icon: FolderKanban,
    description:
      'Create, update, reorder, and archive portfolio projects, screenshots, repository links, and live deployment URLs.',
    plannedFeatures: [
      'Project creation & metadata editing',
      'Technology tags & category ordering',
      'Screenshot & live link management',
    ],
  },
  {
    id: 'profile',
    title: 'Portfolio Information',
    icon: UserCheck,
    description:
      'Maintain hero summary, availability status, biography, education records, and experience timeline entries.',
    plannedFeatures: [
      'Availability badge toggle',
      'Biography & quick-facts editor',
      'Resume document upload & versioning',
    ],
  },
  {
    id: 'skills',
    title: 'Manage Skills',
    icon: Wrench,
    description:
      'Organize programming languages, frameworks, databases, and developer tooling across structured categories.',
    plannedFeatures: [
      'Skill category organization',
      'Icon & display order controls',
      'Visibility toggles',
    ],
  },
  {
    id: 'messages',
    title: 'Contact Messages',
    icon: MessageSquare,
    description:
      'Review and manage inquiries submitted through the public portfolio contact form.',
    plannedFeatures: [
      'Read / unread message tracking',
      'Sender metadata & timestamps',
      'Archive & cleanup controls',
    ],
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Admin Foundation
        </p>
        <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-primary">
          Dashboard Overview<span className="text-accent">.</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-secondary">
          Architectural foundation for private portfolio management. Backend authentication and database CRUD operations will be connected in the upcoming phase.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PLANNED_MODULES.map((mod) => (
          <AdminModuleCard
            key={mod.id}
            icon={mod.icon}
            title={mod.title}
            description={mod.description}
            plannedFeatures={mod.plannedFeatures}
          />
        ))}
      </div>
    </div>
  );
}
