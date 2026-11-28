// Shapes and labels for the competition photo gallery. The stored records (posts.json,
// photos.json, teams.json, institutions.json in src/data/gallery/<year>/) are reduced on the
// server to the slim view models below, which are all the browser receives.

export type ProgramCategory = 'model-rocketry' | 'cansat';
export type PhotoCategory = 'teams' | 'engineering' | 'launch' | 'awards' | 'mentorship';
export type FilterCategory = ProgramCategory | PhotoCategory;
export type AuthorType = 'student' | 'mentor' | 'faculty' | 'team' | 'institution' | 'official' | 'organisation' | 'guest' | 'unknown';
export type Verification = 'verified' | 'source-reported';

/** One LinkedIn post as stored in posts.json */
export interface GalleryPostRecord {
    id: string;
    sourceIndex: number;
    originalShortUrl: string;
    canonicalUrl: string | null;
    linkedinPostId: string | null;
    authorName: string | null;
    authorProfileUrl: string | null;
    authorType: AuthorType;
    repostedBy: { name: string | null; profileUrl: string | null } | null;
    title: string | null;
    editorialSummary: string | null;
    publishedAt: string | null;
    teamId: string | null;
    institutionId: string | null;
    category: ProgramCategory | 'event';
    eventName: string | null;
    eventAlias: string | null;
    categories: string[];
    achievements: { label: string; verification: Verification }[];
    engineeringTopics: string[];
    mediaType: 'photos' | 'video' | 'text';
    featuredTopic: string | null;
    teamNote: string | null;
    accessStatus: 'accessible' | 'restricted' | 'unavailable' | 'manual-review';
    verificationStatus: Verification | 'pending';
    publicationStatus: 'draft' | 'approved' | 'published' | 'duplicate' | 'removed';
    duplicateOf: string | null;
}

/** One unique photograph (or certificate, collage, screenshot) as stored in photos.json */
export interface GalleryPhotoRecord {
    id: string;
    sourceKey: string;
    postIds: string[];
    kind: 'photo' | 'collage' | 'certificate' | 'screenshot' | 'illustration' | 'graphic' | 'excluded';
    inMainGallery?: boolean;
    localImagePath: string | null;
    thumbnailPath: string | null;
    width?: number;
    height?: number;
    thumbWidth?: number;
    thumbHeight?: number;
    placeholder?: string;
    title: string | null;
    altText: string;
    credit?: string | null;
    alsoSharedBy?: string[];
    sourceUrls?: string[];
    category: PhotoCategory;
    teamId?: string | null;
    institutionId?: string | null;
    rightsStatus: 'approved' | 'licensed' | 'embed-only' | 'pending' | 'denied';
    featured: boolean;
    hidden: boolean;
    removed?: boolean;
}

export interface GalleryTeamRecord {
    id: string;
    slug: string;
    name: string | null;
    institutionId: string | null;
    categories: ProgramCategory[];
    profilePath: string | null;
    achievements: { label: string; verification: Verification }[];
}

export interface GalleryInstitution {
    id: string;
    name: string;
    place: string | null;
}

// ---- What the page and the browser receive ----

export interface GPhoto {
    id: string;
    src: string;
    thumb: string;
    w: number;
    h: number;
    tw: number;
    bg: string;
    title: string;
    alt: string;
    category: PhotoCategory;
    kind: GalleryPhotoRecord['kind'];
    /** Shown in the main photo grid (otherwise only inside its story) */
    main: boolean;
    featured: boolean;
    program: ProgramCategory | null;
    teamId: string | null;
    institutionId: string | null;
    credit: string;
    alsoSharedBy: string[];
    storyId: string;
    sourceUrl: string;
}

export interface GStory {
    id: string;
    author: string;
    authorUrl: string | null;
    authorType: AuthorType;
    repostedBy: string | null;
    title: string;
    summary: string;
    date: string | null;
    teamId: string | null;
    institutionId: string | null;
    program: ProgramCategory | null;
    categories: string[];
    topics: string[];
    achievements: { label: string; verification: Verification }[];
    media: 'photos' | 'video' | 'text';
    url: string;
    photoIds: string[];
    featuredTopic: string | null;
}

export interface GTeam {
    id: string;
    name: string;
    named: boolean;
    institutionId: string | null;
    programs: ProgramCategory[];
    achievements: { label: string; verification: Verification }[];
    profilePath: string | null;
    storyIds: string[];
    photoIds: string[];
}

export interface GalleryStats {
    photographs: number;
    stories: number;
    institutions: number;
    teams: number;
}

export interface GalleryModel {
    photos: GPhoto[];
    stories: GStory[];
    teams: GTeam[];
    institutions: GalleryInstitution[];
    /** Stories by organisers, officials and guests, not tied to one team */
    eventStoryIds: string[];
    stats: GalleryStats;
    categories: { id: FilterCategory; label: string }[];
}

export const FILTER_LABELS: Record<FilterCategory, string> = {
    'model-rocketry': 'Model Rocketry',
    cansat: 'CanSat',
    teams: 'Teams & Students',
    engineering: 'Engineering & Development',
    launch: 'Launch & Recovery',
    awards: 'Awards & Achievements',
    mentorship: 'Faculty & Mentorship',
};

export const PHOTO_CATEGORY_LABELS: Record<PhotoCategory, string> = {
    teams: 'Teams & Students',
    engineering: 'Engineering & Development',
    launch: 'Launch & Recovery',
    awards: 'Awards & Achievements',
    mentorship: 'Faculty & Mentorship',
};

export const TOPIC_LABELS: Record<string, string> = {
    avionics: 'Avionics & embedded systems',
    telemetry: 'Communication & telemetry',
    structures: 'Structural engineering',
    cad: 'CAD modelling & simulation',
    manufacturing: 'Manufacturing & prototyping',
    'flight-software': 'Flight software',
    'ground-station': 'Ground station software',
    testing: 'Testing & validation',
    'launch-readiness': 'Launch readiness',
    recovery: 'Mission recovery',
    payload: 'Payload & science',
    power: 'Power systems',
    leadership: 'Team leadership',
};

/** Shown next to a publisher's name only when the role is verified from the post itself */
export const AUTHOR_TYPE_LABELS: Partial<Record<AuthorType, string>> = {
    student: 'Student',
    mentor: 'Mentor',
    faculty: 'Faculty',
    team: 'Team',
    institution: 'Institution',
    official: 'IN-SPACe',
    organisation: 'Local organiser',
    guest: 'Guest',
};

export const PROGRAM_LABELS: Record<ProgramCategory, string> = {
    'model-rocketry': 'Model Rocketry',
    cansat: 'CAN-7USAT',
};

export const KIND_LABELS: Partial<Record<GPhoto['kind'], string>> = {
    collage: 'Collage',
    certificate: 'Certificate',
    screenshot: 'Screenshot',
    illustration: 'Technical illustration',
    graphic: 'Graphic',
};
