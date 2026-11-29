'use client';

import { useEffect, useState } from 'react';
import { Check, Share } from 'lucide-react';

/**
 * Shares the page with the device's own share sheet (Web Share API). Where that is not available
 * it copies the link instead and says so. No third-party share services.
 */
export default function ShareButton({ title, text, className = '' }: { title: string; text: string; className?: string }) {
    const [copied, setCopied] = useState(false);
    useEffect(() => {
        if (!copied) return;
        const t = setTimeout(() => setCopied(false), 2500);
        return () => clearTimeout(t);
    }, [copied]);

    const share = async () => {
        // The address without any viewer or filter state
        const url = `${window.location.origin}${window.location.pathname}`;
        if (typeof navigator.share === 'function') {
            try {
                await navigator.share({ title, text, url });
                return;
            } catch (error) {
                // Closing the share sheet is not an error worth reporting
                if ((error as DOMException)?.name === 'AbortError') return;
            }
        }
        try {
            await navigator.clipboard.writeText(url);
        } catch {
            const area = document.createElement('textarea');
            area.value = url;
            document.body.appendChild(area);
            area.select();
            document.execCommand('copy');
            area.remove();
        }
        setCopied(true);
    };

    return (
        <>
            <button type="button" onClick={share} className={className}>
                {copied ? <Check className="h-5 w-5" aria-hidden="true" /> : <Share className="h-5 w-5" aria-hidden="true" />}
                <span className="sr-only">Share this gallery</span>
            </button>
            <span role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[60] flex justify-center px-4">
                {copied && <span className="rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-lg animate-fade-in motion-reduce:animate-none">Link copied</span>}
            </span>
        </>
    );
}
