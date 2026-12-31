import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  aboutData as fallbackAbout,
  contactData as fallbackContact,
  profileData as fallbackProfile,
  projectsData as fallbackProjects,
  skillsData as fallbackSkills,
} from '../data/portfolioData';
import {
  fetchProfileApi,
  fetchProjectsApi,
  fetchSkillsApi,
} from '../services/api';

export const PortfolioContext = createContext(null);

function normalizeStateFromProfile(apiProfile) {
  if (!apiProfile) {
    return {
      profile: fallbackProfile,
      about: fallbackAbout,
      contact: fallbackContact,
      githubProfileUrl: fallbackProjects.githubProfileUrl,
    };
  }

  const profile = {
    logoText: apiProfile.logoText || fallbackProfile.logoText,
    availability: apiProfile.availability ?? fallbackProfile.availability,
    greeting: apiProfile.greeting || fallbackProfile.greeting,
    name: apiProfile.name || fallbackProfile.name,
    title: apiProfile.title || fallbackProfile.title,
    intro: apiProfile.intro ?? fallbackProfile.intro,
    resumeUrl: apiProfile.resumeUrl || fallbackProfile.resumeUrl,
    profileImageUrl: apiProfile.profileImageUrl || '',
    location: apiProfile.location || 'Sri Lanka',
    codeProfile:
      apiProfile.codeProfile && apiProfile.codeProfile.fields
        ? apiProfile.codeProfile
        : fallbackProfile.codeProfile,
    quickFacts:
      Array.isArray(apiProfile.quickFacts) && apiProfile.quickFacts.length > 0
        ? apiProfile.quickFacts
        : fallbackProfile.quickFacts,
  };

  const about = {
    number: fallbackAbout.number,
    eyebrow: fallbackAbout.eyebrow,
    heading: apiProfile.aboutHeading || fallbackAbout.heading,
    biography: apiProfile.biography ?? fallbackAbout.biography,
    highlights:
      Array.isArray(apiProfile.highlights) && apiProfile.highlights.length > 0
        ? apiProfile.highlights
        : fallbackAbout.highlights,
    timelineHeading:
      apiProfile.timelineHeading || fallbackAbout.timelineHeading,
    timeline: Array.isArray(apiProfile.timeline)
      ? apiProfile.timeline
      : fallbackAbout.timeline,
  };

  const contact = {
    number: fallbackContact.number,
    eyebrow: fallbackContact.eyebrow,
    heading: apiProfile.contactHeading || fallbackContact.heading,
    description: apiProfile.contactDescription ?? fallbackContact.description,
    channels:
      Array.isArray(apiProfile.contactChannels) &&
      apiProfile.contactChannels.length > 0
        ? apiProfile.contactChannels
        : fallbackContact.channels,
  };

  return {
    profile,
    about,
    contact,
    githubProfileUrl:
      apiProfile.githubProfileUrl || fallbackProjects.githubProfileUrl,
  };
}

export function PortfolioProvider({ children }) {
  const [rawProfile, setRawProfile] = useState(null);
  const [projects, setProjects] = useState(fallbackProjects.items);
  const [skillCategories, setSkillCategories] = useState(
    fallbackSkills.categories
  );
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadedFromApi, setHasLoadedFromApi] = useState(false);
  const [error, setError] = useState(null);

  const refreshPortfolio = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const [profileResult, projectsResult, skillsResult] =
      await Promise.allSettled([
        fetchProfileApi(),
        fetchProjectsApi(),
        fetchSkillsApi({ includeHidden: false }),
      ]);

    let anySucceeded = false;

    if (profileResult.status === 'fulfilled' && profileResult.value?.data) {
      setRawProfile(profileResult.value.data);
      anySucceeded = true;
    }

    if (
      projectsResult.status === 'fulfilled' &&
      Array.isArray(projectsResult.value?.data)
    ) {
      const normalizedProjects = projectsResult.value.data.map((item) => ({
        ...item,
        id: item.id || item._id,
        image: item.image || item.imageUrl || '/images/project-mern-posts.svg',
      }));
      setProjects(normalizedProjects);
      anySucceeded = true;
    }

    if (
      skillsResult.status === 'fulfilled' &&
      Array.isArray(skillsResult.value?.categories)
    ) {
      const normalizedCategories = skillsResult.value.categories.map((cat) => ({
        ...cat,
        skills: (cat.skills || []).map((s) => ({
          ...s,
          id: s.id || s._id,
          iconId: s.iconId || s.id,
        })),
      }));
      setSkillCategories(normalizedCategories);
      anySucceeded = true;
    }

    if (!anySucceeded) {
      setError('Unable to reach portfolio API; displaying cached baseline data.');
    } else {
      setHasLoadedFromApi(true);
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  const derived = useMemo(
    () => normalizeStateFromProfile(rawProfile),
    [rawProfile]
  );

  const value = useMemo(
    () => ({
      profile: derived.profile,
      about: derived.about,
      contact: derived.contact,
      projectsSection: {
        ...fallbackProjects,
        githubProfileUrl: derived.githubProfileUrl,
        items: projects,
      },
      skillsSection: {
        ...fallbackSkills,
        categories: skillCategories,
      },
      isLoading,
      hasLoadedFromApi,
      error,
      refreshPortfolio,
    }),
    [
      derived,
      projects,
      skillCategories,
      isLoading,
      hasLoadedFromApi,
      error,
      refreshPortfolio,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}
