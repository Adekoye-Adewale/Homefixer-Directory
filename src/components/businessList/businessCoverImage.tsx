"use client";

import { useState } from "react";
import Image from "next/image";

type BusinessCoverImageProps = {
    googleImageUrl?: string | null;
    sanityImageUrl?: string | null;
    fallbackUrl?: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
    priority?: boolean;
};

/**
 * Loads business cover image with fallback order:
 * Google Places photo -> Sanity coverImage -> local fallback asset.
 */
export default function BusinessCoverImage({
    googleImageUrl,
    sanityImageUrl,
    fallbackUrl = "/cover-image.webp",
    alt,
    width = 1200,
    height = 758,
    className = "absolute inset-0 size-full object-cover",
    priority = false,
}: BusinessCoverImageProps) {
    const candidates = Array.from(
        new Set(
            [googleImageUrl, sanityImageUrl, fallbackUrl].filter((url): url is string =>
                Boolean(url && url.trim().length > 0)
            )
        )
    );

    const [candidateIndex, setCandidateIndex] = useState(0);
    const activeSrc = candidates[Math.min(candidateIndex, candidates.length - 1)] ?? fallbackUrl;
    const isProxyUrl = activeSrc.startsWith("/api/google-photo");

    return (
        <Image
            src={activeSrc}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            unoptimized={isProxyUrl}
            className={className}
            onError={() => {
                if (candidateIndex < candidates.length - 1) {
                    setCandidateIndex((prev) => prev + 1);
                }
            }}
        />
    );
}
