import { getAllBusinessesCategory, getAllBusinessesLocations } from "@/sanity/lib/client";
import { customBusinessCategoryType } from "@/sanity/lib/customTypes/businessCategory";
import { customBusinessLocationType } from "@/sanity/lib/customTypes/businessLocation";

export type DirectoryOption = {
    value: string;
    title: string;
};

/**
 * Fallback list of Lagos locations used when Sanity returns no locations
 * or is temporarily unreachable.
 */
export const FALLBACK_LAGOS_LOCATIONS: readonly DirectoryOption[] = [
    { value: "abule-egba", title: "Abule Egba" },
    { value: "agege", title: "Agege" },
    { value: "ajah", title: "Ajah" },
    { value: "ajegunle", title: "Ajegunle" },
    { value: "alimosho", title: "Alimosho" },
    { value: "amuwo-odofin", title: "Amuwo-Odofin" },
    { value: "apapa", title: "Apapa" },
    { value: "banana-island", title: "Banana Island" },
    { value: "bariga", title: "Bariga" },
    { value: "chevron", title: "Chevron" },
    { value: "cms", title: "CMS" },
    { value: "ebute-metta", title: "Ebute Metta" },
    { value: "egbeda", title: "Egbeda" },
    { value: "eko-atlantic", title: "Eko Atlantic" },
    { value: "festac-town", title: "Festac Town" },
    { value: "gbagada", title: "Gbagada" },
    { value: "ibeju-lekki", title: "Ibeju Lekki" },
    { value: "ikeja", title: "Ikeja" },
    { value: "ikorodu", title: "Ikorodu" },
    { value: "ikotun", title: "Ikotun" },
    { value: "ikoyi", title: "Ikoyi" },
    { value: "isale-eko", title: "Isale Eko" },
    { value: "ketu", title: "Ketu" },
    { value: "lekki-phase-1", title: "Lekki Phase 1" },
    { value: "maryland", title: "Maryland" },
    { value: "mushin", title: "Mushin" },
    { value: "ojo", title: "Ojo" },
    { value: "ojota", title: "Ojota" },
    { value: "oshodi", title: "Oshodi" },
    { value: "oworonshoki", title: "Oworonshoki" },
    { value: "shomolu", title: "Shomolu" },
    { value: "surulere", title: "Surulere" },
    { value: "victoria-island", title: "Victoria Island" },
    { value: "yaba", title: "Yaba" },
] as const;

/**
 * Fallback list of business categories used when Sanity returns no categories
 * or is temporarily unreachable.
 */
export const FALLBACK_BUSINESS_CATEGORIES: readonly DirectoryOption[] = [
    { value: "air-conditioning-services", title: "Air Conditioning Services" },
    { value: "carpenters", title: "Carpenters" },
    { value: "cleaners", title: "Cleaners" },
    { value: "electricians", title: "Electricians" },
    { value: "interior-decors", title: "Interior Decors" },
    { value: "landscaping-services", title: "Landscaping Services" },
    { value: "painters", title: "Painters" },
    { value: "plumbers", title: "Plumbers" },
    { value: "pop-makers", title: "P.O.P Makers" },
    {
        value: "security-provider-and-installation-services",
        title: "Security Provider and Installation Services",
    },
    { value: "tilers", title: "Tilers" },
] as const;

export type LagosLocation = (typeof FALLBACK_LAGOS_LOCATIONS)[number];
export type LagosLocationValue = LagosLocation["value"];
export type BusinessCategory = (typeof FALLBACK_BUSINESS_CATEGORIES)[number];
export type BusinessCategoryValue = BusinessCategory["value"];

function toSlug(value: string): string {
    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function normalizeOptions(
    items: Array<{ title?: string; slug?: string }> | null | undefined,
    fallback: readonly DirectoryOption[]
): DirectoryOption[] {
    if (!items || items.length === 0) {
        return [...fallback];
    }

    const seen = new Set<string>();
    const normalized: DirectoryOption[] = [];

    for (const item of items) {
        const title = item.title?.trim();
        if (!title) continue;

        const value = item.slug?.trim() || toSlug(title);
        if (!value || seen.has(value)) continue;

        seen.add(value);
        normalized.push({ value, title });
    }

    if (normalized.length === 0) {
        return [...fallback];
    }

    return normalized.sort((a, b) => a.title.localeCompare(b.title));
}

export function normalizeLocations(
    locations?: customBusinessLocationType[] | null
): DirectoryOption[] {
    return normalizeOptions(locations, FALLBACK_LAGOS_LOCATIONS);
}

export function normalizeCategories(
    categories?: customBusinessCategoryType[] | null
): DirectoryOption[] {
    return normalizeOptions(categories, FALLBACK_BUSINESS_CATEGORIES);
}

/**
 * Fetches business locations from Sanity and normalizes them into dropdown/nav options,
 * falling back to `FALLBACK_LAGOS_LOCATIONS` if Sanity is empty or unavailable.
 */
export async function getLocationOptions(): Promise<DirectoryOption[]> {
    try {
        const locations = await getAllBusinessesLocations();
        return normalizeLocations(locations);
    } catch (error) {
        console.error("Failed to fetch locations from Sanity, using fallback:", error);
        return [...FALLBACK_LAGOS_LOCATIONS];
    }
}

/**
 * Fetches business categories from Sanity and normalizes them into dropdown/nav options,
 * falling back to `FALLBACK_BUSINESS_CATEGORIES` if Sanity is empty or unavailable.
 */
export async function getCategoryOptions(): Promise<DirectoryOption[]> {
    try {
        const categories = await getAllBusinessesCategory();
        return normalizeCategories(categories);
    } catch (error) {
        console.error("Failed to fetch categories from Sanity, using fallback:", error);
        return [...FALLBACK_BUSINESS_CATEGORIES];
    }
}

/**
 * Fetches both locations and categories from Sanity in parallel with automatic fallback.
 */
export async function getLocationsAndCategories(): Promise<{
    locations: DirectoryOption[];
    categories: DirectoryOption[];
}> {
    const [locations, categories] = await Promise.all([getLocationOptions(), getCategoryOptions()]);

    return { locations, categories };
}
