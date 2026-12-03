// Team AstroForge: EV Society's team in the Model Rocketry category of the IN-SPACe Model
// Rocketry/CAN-7USAT India Student Competition 2026. Source of facts for the team page
// (/programs/inspace-model-rocketry-cansat/teams/astroforge) and the program page feature.
//
// Supplied by the EV Society project owner on 3 Dec 2026: the team name, the members and their
// LinkedIn profiles (share-link tracking parameters removed), the main team photograph and the
// workshop photographs. The team number, institution, workshop title, dates and venue are as
// printed on the IN-SPACe workshop certificates in those photographs. Captions describe what each
// photograph shows and never name the people in it.

import type { GPhoto } from '@/lib/gallery/types';
import type { PublicPerson } from '@/lib/competitions/model';
import { SPACE_PROGRAM } from './program.config';

const IMAGE_BASE = '/images/programs/inspace-model-rocketry-cansat/2026/teams/astroforge';

export const ASTROFORGE = {
    slug: 'astroforge',
    href: `${SPACE_PROGRAM.href}/teams/astroforge`,
    name: 'Team AstroForge',
    shortName: 'AstroForge',
    year: 2026,
    teamCode: 'INSPACe-ROCKETRY-059',
    category: 'Model Rocketry',
    institution: 'SRM Institute of Science and Technology, Trichy',
    // From the competition brief (IN-SPACe) and the team's engineering plan
    mission: 'Design, build, instrument, launch and recover a model rocket carrying a 1 kg CAN-7USAT to 1,000 metres.',

    /** The main team photograph: page hero, program-page feature and structured data */
    photo: {
        src: `${IMAGE_BASE}/team-astroforge.webp`,
        // 2400 px WebP from the supplied 8160 x 6120 original (StellrSpace_Team.jpg)
        width: 2400,
        height: 1800,
        alt: 'The eight members of Team AstroForge standing in a row in front of a glass-walled office, wearing lanyards.',
    },
    /** 1200x630 crop of the main photograph for Open Graph and X previews */
    socialImage: {
        src: `${IMAGE_BASE}/team-astroforge-og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Team AstroForge, EV Society’s Model Rocketry team for the IN-SPACe India Student Competition 2026.',
    },

    members: [
        { name: 'Shalini R', linkedin: 'https://www.linkedin.com/in/shalini-r-107487358' },
        { name: 'Pranay Grandhi', linkedin: 'https://www.linkedin.com/in/pranay-grandhi-88b431329' },
        { name: 'Harini N\u00a0S', linkedin: 'https://www.linkedin.com/in/harini-n-s-9722b1329' },
        { name: 'Lana Iqbal', linkedin: 'https://www.linkedin.com/in/lana-iqbal-1b56a8329' },
        { name: 'Harish Joshua M\u00a0V', linkedin: 'https://www.linkedin.com/in/harish-joshua-mv-616680242' },
        { name: 'Muhammad Salman\u00a0S', linkedin: 'https://www.linkedin.com/in/muhammad-salman-s-aa767534a' },
        { name: 'Marimuthu' },
        { name: 'Suvranil' },
    ] as { name: string; linkedin?: string }[],

    workshop: {
        title: 'Workshop on Essentials of Model Rocketry',
        organiser: 'IN-SPACe skill development programme, in association with ISRO',
        dates: { label: '24–30 August 2026', short: '24–30 Aug 2026', start: '2026-08-24', end: '2026-08-30' },
        venue: 'GNEC, IIT Roorkee, Knowledge Park, Greater Noida, Uttar Pradesh',
        venueShort: 'IIT Roorkee GNEC, Greater Noida',
    },

    links: {
        // EV Society's own pages about the team, supplied with the request
        engineeringPlan: 'https://labs.ev.engineer/Internships/Rocketry/astroforge.html',
        learningGuide: 'https://autonomous.ev.engineer/space/2026-INSPACe-ROCKETRY-059',
    },

    // The startup the team went on to start (supplied by the EV Society project owner on 3 Dec 2026).
    // Offering, tagline and curriculum as published on stellrspace.com on 3 Dec 2026; prices and
    // batch dates are left to the startup's own site, where they stay current.
    startup: {
        name: 'StellrSpace',
        wordmark: 'STELLRSPACE',
        url: 'https://www.stellrspace.com/',
        email: 'contactus@stellrspace.com',
        tagline: 'Model rocketry. Real space stuff.',
        summary: 'introduces students to model rocketry through live online lessons, guided simulations, challenges and real-world space stories',
        programme: {
            title: 'Five-day online learning sprint',
            detail: 'Two hours of live, instructor-led sessions a day. No prior experience needed.',
            href: 'https://www.stellrspace.com/#batches',
        },
        curriculum: ['Rocket systems & simulation', 'Structure & materials', 'Propulsion & flight physics', 'Navigation & recovery', 'Ground station & telemetry'],
    },

    // Design targets from the team's engineering plan (labs.ev.engineer); not flight results
    architecture: [
        { label: 'Target altitude', value: '1,000 m ± 100 m' },
        { label: 'Payload', value: '1 kg CAN-7U-class bay' },
        { label: 'Recovery', value: 'Parachute, 2–5 m/s descent' },
        { label: 'Avionics', value: 'GNSS (NavIC-capable), barometer, IMU, SD logging, backup altimeter' },
        { label: 'Telemetry', value: '≥ 1 Hz over XBee/LoRa, ≥ 1 km range' },
        { label: 'Design tools', value: 'OpenRocket and RasAero simulation' },
    ],
} as const;

/** Members in the competition platform's shape, for TeamMemberCard */
export const astroforgePeople = (): PublicPerson[] =>
    ASTROFORGE.members.map((m) => ({ role: 'member', name: m.name, photoUrl: null, linkedin: m.linkedin ?? null, email: null, phone: null }));

// ---- Workshop gallery ----

export type WorkshopGroup = 'sessions' | 'rocket' | 'ceremony' | 'around';

export const WORKSHOP_GROUPS: { id: WorkshopGroup; label: string }[] = [
    { id: 'sessions', label: 'Sessions & practicals' },
    { id: 'rocket', label: 'The rocket' },
    { id: 'ceremony', label: 'Certificates & mementos' },
    { id: 'around', label: 'Around the workshop' },
];

export interface WorkshopPhoto extends GPhoto {
    group: WorkshopGroup;
    /** Day the photograph was taken (from the original file), when known */
    date: string | null;
    /** CSS object-position where the photograph is shown cropped (the workshop highlight cards) */
    focus?: string;
}

type Entry = {
    slug: string;
    w: number;
    h: number;
    tw: number;
    bg: string;
    group: WorkshopGroup;
    date: string | null;
    title: string;
    alt: string;
    category: GPhoto['category'];
    feature?: boolean;
    focus?: string;
};

// Chronological. Full images: 2048 px long edge WebP (the four event photographs as supplied, 2000 px);
// thumbnails: 800 px. Metadata, including location, removed.
const entries: Entry[] = [
    { slug: 'workshop-hall-stage', w: 2048, h: 1536, tw: 800, bg: '#3848f8', group: 'sessions', date: '2026-08-27', category: 'mentorship', title: 'After a workshop session', alt: 'Four people stand together on a red-carpeted stage beside a lectern, in front of a blue projection screen.' },
    { slug: 'campus-between-sessions', w: 2048, h: 1536, tw: 800, bg: '#383838', group: 'around', date: '2026-08-27', category: 'teams', title: 'Between sessions on campus', alt: 'Four workshop participants wearing lanyards take a smiling selfie on a paved campus walkway lined with lawns and palms.' },
    { slug: 'electronics-bench', w: 2048, h: 1536, tw: 800, bg: '#e8e8d8', group: 'sessions', date: '2026-08-27', category: 'engineering', title: 'At the electronics bench', alt: 'Four people smile for a selfie at a workbench laid out with a soldering iron, pliers, a cutter and small electronic modules.', focus: '60% 50%' },
    { slug: 'electronics-practical', w: 2048, h: 1536, tw: 800, bg: '#e8e8d8', group: 'sessions', date: '2026-08-27', category: 'engineering', title: 'Electronics practical', alt: 'Participants at a long bench with a breadboard, jumper wires, a multimeter and a soldering iron during a hands-on session.', feature: true },
    { slug: 'recovery-parachute', w: 1536, h: 2048, tw: 600, bg: '#f8e8c8', group: 'rocket', date: '2026-08-27', category: 'engineering', title: 'The recovery parachute', alt: 'Three people in a corridor hold up a green recovery parachute by its shroud lines.', focus: '50% 40%' },
    { slug: 'evening-out', w: 2048, h: 1536, tw: 800, bg: '#f8f8f8', group: 'around', date: '2026-08-27', category: 'teams', title: 'An evening out', alt: 'Three people take a selfie in a brightly lit shopping arcade in the evening.' },
    { slug: 'end-of-the-day', w: 2048, h: 1536, tw: 800, bg: '#381808', group: 'around', date: '2026-08-27', category: 'teams', title: 'At the end of the day', alt: 'Three people stand together in a lobby with carved wooden screens, woven pendant lamps and a large potted plant.', focus: '40% 50%' },
    { slug: 'iit-roorkee-campus-night', w: 2048, h: 1536, tw: 800, bg: '#c8b8a8', group: 'around', date: '2026-08-27', category: 'teams', title: 'The workshop venue at night', alt: 'Five people stand in front of a building lit up at night with the sign “Indian Institute of Technology Roorkee”.', feature: true },
    { slug: 'soldering-practical', w: 2048, h: 1536, tw: 800, bg: '#e8e8d8', group: 'sessions', date: '2026-08-28', category: 'engineering', title: 'Soldering practical', alt: 'Two participants smile from a bench with a soldering iron, pliers and wire while others work around the room.' },
    { slug: 'lecture-hall', w: 2048, h: 1536, tw: 800, bg: '#181818', group: 'sessions', date: '2026-08-29', category: 'mentorship', title: 'In the lecture hall', alt: 'Workshop participants wearing lanyards sit in rows in a lecture hall with red curtains, a video camera on a tripod at the side.' },
    { slug: 'rocket-with-the-team', w: 2048, h: 1536, tw: 800, bg: '#e8e8d8', group: 'rocket', date: '2026-08-29', category: 'engineering', title: 'With the rocket', alt: 'Five people stand against a white wall; the one in the middle holds the black model rocket with red markings.', focus: '50% 65%' },
    { slug: 'rocket-portrait-navy', w: 1536, h: 2048, tw: 600, bg: '#e8e8d8', group: 'rocket', date: '2026-08-29', category: 'engineering', title: 'Rocket in hand', alt: 'A participant in a navy shirt holds the black model rocket with its red nose cone and red markings.', focus: '50% 60%' },
    { slug: 'rocket-portrait-striped', w: 1536, h: 2048, tw: 600, bg: '#e8e8e8', group: 'rocket', date: '2026-08-29', category: 'engineering', title: 'Rocket in hand', alt: 'A participant in a striped shirt and cap, wearing a workshop lanyard, holds the black-and-red model rocket.', focus: '50% 55%' },
    { slug: 'rocket-trio', w: 1536, h: 2048, tw: 600, bg: '#e8e8d8', group: 'rocket', date: '2026-08-29', category: 'engineering', title: 'Three with the rocket', alt: 'Three people stand against a white wall, the one in the middle holding the black-and-red model rocket.', focus: '50% 55%' },
    { slug: 'rocket-workshop-room', w: 1536, h: 2048, tw: 600, bg: '#383838', group: 'rocket', date: '2026-08-30', category: 'engineering', title: 'In the workshop room', alt: 'Two participants hold the model rocket in a workshop room, with tools and a drill on the desk behind them.', focus: '50% 40%' },
    { slug: 'mission-shakthisat-spacewalk', w: 1536, h: 2048, tw: 600, bg: '#f8f8e8', group: 'ceremony', date: '2026-08-30', category: 'teams', title: 'Mission ShakthiSAT SpaceWalk', alt: 'Six people, one holding the model rocket, stand in front of the Gautam Buddha University “Mission ShakthiSAT SpaceWalk” backdrop bearing IN-SPACe and ISRO logos.', focus: '50% 45%' },
    { slug: 'certificate-presentation-1', w: 2000, h: 1333, tw: 800, bg: '#d8d8d8', group: 'ceremony', date: null, category: 'awards', title: 'Certificate and memento', alt: 'A participant receives an IN-SPACe workshop certificate and a memento on stage between guests.', focus: '55% 50%' },
    { slug: 'certificate-presentation-2', w: 2000, h: 1333, tw: 800, bg: '#d8d8d8', group: 'ceremony', date: null, category: 'awards', title: 'Certificate and memento', alt: 'A participant in a black shirt receives an IN-SPACe workshop certificate and a memento on stage between guests.', focus: '55% 50%' },
    { slug: 'certificate-presentation-3', w: 2000, h: 1333, tw: 800, bg: '#d8d8d8', group: 'ceremony', date: null, category: 'awards', title: 'Certificate and memento', alt: 'A participant in a white shirt receives an IN-SPACe workshop certificate and a memento on stage between guests.', focus: '55% 50%' },
    { slug: 'mementos-and-rocket', w: 2000, h: 1500, tw: 800, bg: '#c8d8e8', group: 'ceremony', date: null, category: 'awards', title: 'Mementos and the rocket', alt: 'Five people outdoors in front of a domed, colonnaded building; two hold Mission ShakthiSAT mementos and a guest holds the model rocket.', feature: true },
    { slug: 'certificates-and-mementos', w: 2048, h: 1536, tw: 800, bg: '#c8c8b8', group: 'ceremony', date: '2026-08-30', category: 'awards', title: 'Certificates and mementos in hand', alt: 'Four participants holding certificates, mementos and the model rocket stand with a guest in a large atrium.' },
    { slug: 'atrium-group', w: 2048, h: 1536, tw: 800, bg: '#181818', group: 'ceremony', date: '2026-08-30', category: 'teams', title: 'In the atrium', alt: 'Nine people stand together in a two-level atrium hung with Mission ShakthiSAT banners, one holding the model rocket.', feature: true },
];

export const WORKSHOP_PHOTOS: WorkshopPhoto[] = entries.map((e) => ({
    id: e.slug,
    src: `${IMAGE_BASE}/gallery/${e.slug}.webp`,
    thumb: `${IMAGE_BASE}/gallery/thumb/${e.slug}.webp`,
    w: e.w,
    h: e.h,
    tw: e.tw,
    bg: e.bg,
    title: e.title,
    alt: e.alt,
    category: e.category,
    kind: 'photo',
    main: true,
    featured: Boolean(e.feature),
    program: 'model-rocketry',
    teamId: null,
    institutionId: null,
    credit: 'EV Society',
    alsoSharedBy: [],
    storyId: '',
    sourceUrl: '',
    group: e.group,
    date: e.date,
    focus: e.focus,
}));
