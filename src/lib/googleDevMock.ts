export function isMockGoogleEnabled(): boolean {
    return process.env.NODE_ENV !== "production" && process.env.MOCK_GOOGLE_APIS === "true";
}

const LAGOS_COORDS: Record<string, { lat: number; lng: number }> = {
    lekki: { lat: 6.4698, lng: 3.5852 },
    ikeja: { lat: 6.6018, lng: 3.3515 },
    "victoria island": { lat: 6.4281, lng: 3.4219 },
    ikoyi: { lat: 6.4549, lng: 3.4346 },
    surulere: { lat: 6.5059, lng: 3.3509 },
    yaba: { lat: 6.5095, lng: 3.3711 },
    ajah: { lat: 6.4667, lng: 3.5667 },
    gbagada: { lat: 6.5538, lng: 3.3869 },
};

export function getMockCoordinates(location: string): { lat: number; lng: number } {
    const lower = location.toLowerCase();
    for (const [area, coords] of Object.entries(LAGOS_COORDS)) {
        if (lower.includes(area)) {
            return coords;
        }
    }
    return { lat: 6.5244, lng: 3.3792 };
}

export function getMockBusinessGoogleInfo(businessName: string, locationTitle: string) {
    const { lat, lng } = getMockCoordinates(locationTitle);
    return {
        name: businessName,
        rating: 4.7,
        user_ratings_total: 28,
        formatted_address: `${locationTitle}, Lagos, Nigeria`,
        url: `https://maps.google.com/?q=${lat},${lng}`,
        geometry: {
            location: { lat, lng },
        },
        editorial_summary: {
            overview: `Local test mock profile for ${businessName} in ${locationTitle}, Lagos.`,
        },
        formatted_phone_number: "+234 800 000 0000",
        international_phone_number: "+234 800 000 0000",
        opening_hours: {
            open_now: true,
            weekday_text: [
                "Monday: 8:00 AM – 6:00 PM",
                "Tuesday: 8:00 AM – 6:00 PM",
                "Wednesday: 8:00 AM – 6:00 PM",
                "Thursday: 8:00 AM – 6:00 PM",
                "Friday: 8:00 AM – 6:00 PM",
                "Saturday: 9:00 AM – 4:00 PM",
                "Sunday: Closed",
            ],
        },
        photos: [{ photo_reference: "mock-photo-ref" }],
        reviews: [
            {
                author_name: "Test Reviewer",
                rating: 5,
                relative_time_description: "a week ago",
                text: "Mock Google review for local development and testing.",
            },
        ],
    };
}

export function createMockPhotoSvgResponse(photoRef: string): Response {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#fef3c7"/>
  <rect x="24" y="24" width="752" height="452" rx="12" fill="none" stroke="#ee9513" stroke-width="4" stroke-dasharray="10 8"/>
  <text x="400" y="240" text-anchor="middle" font-family="system-ui, sans-serif" font-size="28" font-weight="600" fill="#92400e">Mock Google Photo</text>
  <text x="400" y="280" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#b45309">MOCK_GOOGLE_APIS=true (${photoRef.slice(0, 24)})</text>
</svg>`;
    return new Response(svg, {
        status: 200,
        headers: {
            "Content-Type": "image/svg+xml",
            "Cache-Control": "no-store",
        },
    });
}
