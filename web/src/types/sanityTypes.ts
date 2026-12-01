export interface SanityEvent {
    title: string;
    date?: string;
    time?: string;
    location?: string;
    description?: string;
    image?: any;
}

export interface SiteContent {
    themeFont?: string;
    groupName?: string;
    logo?: any;
    titleAboutUs?: string;
    titlePerformances?: string;
    titleCalendar?: string;
    titleMembers?: string;
    titleContact?: string;
    titleHistory?: string;
    titleHome?: string;
    heroImage?: any;
    tagline?: string;
    aboutText?: string;
    email?: string;
    phone?: string;
    phoneContactName?: string;
    facebookUrl?: string;
    instagramUrl?: string;
    youtubeUrl?: string;
    introHistory?: string;
    titleFormerMembers?: string;
    titleArchivePerformances?: string;
    formerMembersNote?: string;
    formerMembersLinkText?: string;
    membersHistoryLinkText?: string;
    footerText?: string;
    footerLinkText?: string;
    footerUrl?: string;
}

export interface SanityPerformance {
    title: string;
    performanceType: 'theatre' | 'fire';
    isActive: boolean;
    yearsActive?: string;
    description?: string;
    youtubeUrl?: string;
    image?: any;
    galleryUrls?: string[];
}

export interface SanityMember {
    name: string;
    role?: string;
    image?: any;
    yearsActive?: string;
    isActive?: boolean;
}