import { SPACE_PROGRAM, recipientName, type AwardRecipient, type AwardRecipientMember } from '@/data/programs/space-innovation/program.config';
import type { PublicTeam } from '@/lib/competitions/model';
import type { CompetitionDefinition } from './types';

// The award recipients named on the program page, published as verified winners of their
// category. With no team name, the institution is the team's public name.
function recipientTeam(categoryId: string, recipient: AwardRecipient): PublicTeam {
    const name = recipientName(recipient);
    const [photo] = recipient.photos;
    const person = (member: AwardRecipientMember) => ({ role: 'member' as const, name: member.name, photoUrl: null, linkedin: member.linkedin ?? null, email: null, phone: null });
    return {
        slug: recipient.slug,
        year: recipient.year,
        name,
        teamCode: recipient.teamCode,
        college: recipient.teamName ? recipient.institution : '',
        entryType: 'Team',
        revision: 1,
        teamLogoUrl: null,
        institutionLogoUrl: null,
        teamPhoto: photo ? { url: photo.src, width: photo.width, height: photo.height, alt: photo.alt } : null,
        categories: [{ categoryId, participationVerified: true, winnerVerified: true, achievement: '', verifiedAt: recipient.confirmedOn, officialResultUrl: '' }],
        leader: null,
        members: recipient.members.map(person),
        mentors: (recipient.mentors ?? []).map((m) => ({ name: m.name, role: m.role, institution: m.institution, linkedin: null, photoUrl: null })),
        links: recipient.link ? [recipient.link] : [],
    };
}

// First competition on the platform. Titles come from the existing program config so the
// program page, registration and directories always use the same wording.
export const INSPACE_COMPETITION: CompetitionDefinition = {
    id: 'inspace-model-rocketry-cansat',
    slug: 'inspace-model-rocketry-cansat',
    basePath: SPACE_PROGRAM.href,
    name: SPACE_PROGRAM.competitionTitle,
    shortName: 'IN-SPACe Model Rocketry/CAN-7USAT',
    organiser: SPACE_PROGRAM.organizer,
    organiserUrl: SPACE_PROGRAM.officialUrl,
    participantType: 'team',
    landing: 'custom',
    categories: [
        {
            id: 'model-rocketry',
            label: 'Model Rocketry',
            winnersLabel: 'Model Rocketry Winners',
            slug: 'model-rocketry',
            winnersTitle: 'IN-SPACe Model Rocketry India Student Competition Winners',
            winnersIntro: 'Recognising student engineering excellence, innovation and the next generation of space technology leaders.',
        },
        {
            id: 'can-7usat',
            label: 'CAN-7USAT',
            winnersLabel: 'CAN-7USAT Winners',
            slug: 'can-7usat',
            winnersTitle: 'IN-SPACe CAN-7USAT India Student Competition Winners',
            winnersIntro: 'Recognising student engineering excellence, innovation and the next generation of space technology leaders.',
        },
    ],
    registrationOptions: [
        { id: 'model-rocketry', label: 'Model Rocketry', categoryIds: ['model-rocketry'] },
        { id: 'can-7usat', label: 'CAN-7USAT', categoryIds: ['can-7usat'] },
        {
            id: 'both',
            label: 'Model Rocketry & CAN-7USAT',
            description: 'One team profile, recognised separately in each category.',
            categoryIds: ['model-rocketry', 'can-7usat'],
        },
    ],
    defaults: {
        availableYears: [2026],
        registrationYears: [2026],
        defaultRegistrationYear: 2026,
        registrationOpen: true,
        showRegisteredTeams: false,
    },
    rules: { maxMentors: 4, maxMembers: null, minMembers: 0 },
    fields: {
        institutionLogo: true,
        teamLogo: true,
        teamPhoto: true,
        memberPhoto: true,
        memberResume: true,
        memberEmail: true,
        memberPhone: true,
        mentorPhoto: true,
        mentorInstitution: true,
    },
    directories: { participants: true, winners: true },
    publishedTeams: SPACE_PROGRAM.awards.flatMap((award) => (award.winner ? [recipientTeam(award.id, award.winner)] : [])),
    galleries: [
        {
            year: 2026,
            href: `${SPACE_PROGRAM.href}/2026/gallery`,
            title: 'Moments of Innovation',
            text: 'Photographs and stories from the 2026 finale in Kushinagar, shared by students, teams, institutions and organisers.',
            // Supplied with permission by the EV Society project owner (also the gallery's social preview)
            image: {
                src: '/programs/space-innovation/can-7usat-award-presentation.jpg',
                width: 1600,
                height: 1065,
                alt: 'Students celebrating on stage at the 2026 IN-SPACe competition prize ceremony, one holding the trophy overhead.',
            },
        },
    ],
    awards: {
        heading: 'EV Society Innovation Awards 2026',
        intro: 'EV Society’s proposed innovation awards for the winning CAN-7USAT and Model Rocketry teams.',
        documents: [
            {
                id: 'AWD-INSPACE-2026-CAN7USAT',
                year: 2026,
                categoryId: 'can-7usat',
                title: 'EV Society CAN-7USAT Innovation Award 2026',
                status: 'Proposed',
                // Not supplied yet; the administrator publishes it from the Awards tab
                pdf: null,
            },
            {
                id: 'AWD-INSPACE-2026-ROCKETRY',
                year: 2026,
                categoryId: 'model-rocketry',
                title: 'EV Society Model Rocketry Innovation Award 2026',
                status: 'Proposed',
                pdf: null,
            },
        ],
        facts: [
            { label: 'Proposed innovation award', value: SPACE_PROGRAM.awardAmount, note: 'For each winning team' },
            { label: 'Proposed engineering development support', value: SPACE_PROGRAM.supportDuration, note: 'For both winning teams, after the competition' },
            { label: 'Proposed final demonstration deadline', value: SPACE_PROGRAM.finalDeadline.label, note: 'Subject to confirmation' },
        ],
        disclaimer: `The ${SPACE_PROGRAM.initiativeTitle}, including the award amounts, the engineering development support, the collaborators named and the ${SPACE_PROGRAM.finalDeadline.label} deadline, is EV Society's own proposed initiative and remains subject to formal confirmation. The competition is organised independently by IN-SPACe; nothing here represents approval, sponsorship or endorsement by IN-SPACe.`,
        links: [
            { label: 'Proposed collaboration details', href: `${SPACE_PROGRAM.href}#contact` },
            { label: 'Full disclaimer', href: `${SPACE_PROGRAM.href}#disclaimer` },
        ],
    },
    copy: {
        heroEyebrow: 'EV Society team platform',
        registerSubtitle: "Showcase your team's engineering talent, mentors and achievements through the EV Society competition platform.",
        registerIntro: 'Register your team and maintain your profile. Submitted information is reviewed before being published on EV Society.',
        registrationNotice: 'This is an EV Society team-profile and recognition submission. It is not an entry to the IN-SPACe competition, which IN-SPACe organises and judges independently. To compete, register with IN-SPACe.',
        participantsTitle: 'Participating Teams',
        participantsSubtitle: "Recognising the engineering students, colleges and mentors contributing to India's space technology ecosystem.",
        winnersTitle: 'IN-SPACe Model Rocketry/CAN-7USAT India Student Competition Winners',
        winnersSubtitle: 'Celebrating the next generation of aerospace engineers, student innovators and future space entrepreneurs.',
        shareName: 'IN-SPACe India Student Competition',
        organiserShort: 'IN-SPACe',
    },
};
