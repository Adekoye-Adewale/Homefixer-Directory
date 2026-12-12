import { supabase } from "@/supabase/client";

export default async function checkRateLimit(ip: string, limit = 10, windowSec = 60) {
    const key = `rate_limit:${ip}`;
    const { data, error } = await supabase.rpc("check_rate_limit", {
        p_key: key,
        p_limit: limit,
        p_window_seconds: windowSec,
    });

    if (error || !Array.isArray(data) || data.length === 0) {
        console.error("Supabase rate limit error:", error);
        // Fail open so transient DB errors don't block legitimate submissions
        return { ok: true, remaining: limit };
    }

    const row = data[0] as { allowed: boolean; remaining: number };
    return { ok: Boolean(row.allowed), remaining: Number(row.remaining ?? 0) };
}
