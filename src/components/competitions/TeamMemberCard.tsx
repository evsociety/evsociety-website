import { ArrowUpRight, Linkedin } from 'lucide-react';
import type { PublicPerson } from '@/lib/competitions/model';
import ProfilePhoto from './ProfilePhoto';

// One member of the engineering team on the team's own page: a list row on phones and a card
// from 640 px up. With an approved LinkedIn profile the whole row or card is the link, so the
// target is large; without one it is plain text. Email and phone are never shown here.
export default function TeamMemberCard({ person }: { person: PublicPerson }) {
    const role = person.role === 'leader' ? 'Team Leader' : 'Team Member';
    const layout = 'flex h-full items-center gap-4 px-4 py-3.5 sm:flex-col sm:gap-0 sm:rounded-2xl sm:border sm:border-gray-200 sm:bg-white sm:p-6 sm:text-center';
    const content = (
        <>
            <ProfilePhoto name={person.name} src={person.photoUrl} size="card" decorative />
            <span className="min-w-0 flex-1 sm:mb-5 sm:mt-4 sm:flex-none">
                <span className="block break-words font-semibold text-gray-900">{person.name}</span>
                <span className="mt-0.5 block text-sm text-gray-500">{role}</span>
            </span>
        </>
    );

    if (!person.linkedin) return <div className={layout}>{content}</div>;
    return (
        <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className={`group ${layout} transition-colors duration-200 hover:bg-primary-50/60 motion-reduce:transition-none sm:hover:border-primary-200 sm:hover:bg-white sm:hover:shadow-md`}
        >
            {content}
            <span
                aria-hidden="true"
                className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary-50 px-3 text-sm font-semibold text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white motion-reduce:transition-none max-[379px]:w-9 max-[379px]:px-0 sm:mt-auto sm:min-h-10 sm:w-full sm:px-4"
            >
                <Linkedin className="h-4 w-4" />
                {/* The narrowest phones keep the name's width: icon only */}
                <span className="max-[379px]:hidden">LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 max-sm:hidden" />
            </span>
            <span className="sr-only">, LinkedIn profile (opens in a new tab)</span>
        </a>
    );
}
