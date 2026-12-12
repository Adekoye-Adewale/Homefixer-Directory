"use client";

type Props = {
    businessAddress?: string;
    businessName?: string;
    coordinates?: { lat: number; lng: number } | null;
    height?: string;
};

export default function SingleBusinessMapGoogle({
    businessAddress,
    businessName = "Business",
    coordinates,
    height = "200px",
}: Props) {
    const query = coordinates
        ? `${coordinates.lat},${coordinates.lng}`
        : businessAddress && businessAddress !== "Business address not available."
          ? `${businessName}, ${businessAddress}`
          : `${businessName}, Lagos, Nigeria`;

    const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

    return (
        <div
            style={{ height }}
            className="w-full border border-gray-300 rounded-sm overflow-hidden bg-gray-100"
        >
            <iframe
                title={`Google Map for ${businessName}`}
                src={embedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
            />
        </div>
    );
}
