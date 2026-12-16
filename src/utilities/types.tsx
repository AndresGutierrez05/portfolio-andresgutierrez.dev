import type { IconType } from 'react-icons';
import { experiencesList } from '../data/cv';

export type ExperiencePage = `job-experience-${typeof experiencesList[number]['key']}`
export type Page = '' | 'experiences' | 'intro' | ExperiencePage | 'education' | 'languages'
export type Language = 'en' | 'es' | 'jp'
export type ExperienceReview = {
    key: ExperienceKey;
    company: string;
    stack: number[];
    link: string;
}

export type Experience = {
    highlights: string[];
    role: string;
    location: string;
    periodTime: string;
    period: string;
    information: string;
};

export type Copy = {
    helloLabel: string;
    roleLabel: string;
    introLabel: string;
    language: string;
    introTitleLabel: string;
    experienceLabel: string;
    experienceDetailLabel: string;
    educationLabel: string;
    degreesLabel: string;
    coursesLabel: string;
    LanguagesLabel: string;
    scrollIntroLabel: string;
    scrollExperiencesLabel: string;
    scrollEducationLabel: string;
    scrollLanguagesLabel: string;
    careerLabel: string;
    educationTitleLabel: string;
    recentLabel: string;
    previousLabel: string;
    responsibilitiesLabel: string;
    highlightsLabel: string;
    stacksLabel: string;
    descriptionLabel: string;
    externalLinksTitleLabel: string;
    externalLinksDescriptionLabel: string;
    languageTitleLabel: string;
    latestStacksLabel: string;
    experiences: Experiences;
    educationHistory: Educations;
    languages: Languages[];
    introScrollLabel: string;
    footerLabel: string;
};

export type Stack = {
    id: number;
    value: string;
}

export type Experiences = {
  globant: Experience;
  figroup: Experience;
  accenture: Experience;
  componenteserviex: Experience;
  azsmart: Experience;
};

export type Education = {
    location: string;
    title: string;
    school: string;
    periodTime: string;
    description: string;
    ended: boolean;  
}

export type Educations = {
    degrees : Array<Education>;
    courses : Array<Education>;
}

export type CopyTranslations = {
    en: Copy,
    es: Copy,
    jp: Copy,
};

export type ExternalLinks = {
    title: string;
    url: string;
    description: string;
    icon: IconType
}

export type Languages = {
    language: string;
    level: string;
}

export type LastestTechStack = {
    id: string, 
    title: string, 
    description: string
}

export type ExperienceKey = keyof Experiences;