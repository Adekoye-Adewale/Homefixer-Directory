import { supabase } from "@/supabase/client";

export async function getCache<T>(key: string): Promise<T | null> {
    const { data, error } = await supabase
        .from("api_cache")
        .select("value, expires_at")
        .eq("key", key)
        .maybeSingle();

    if (error || !data) {
        return null;
    }

    if (new Date(data.expires_at).getTime() <= Date.now()) {
        await supabase.from("api_cache").delete().eq("key", key);
        return null;
    }

    return data.value as T;
}

export async function setCache(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    const expiresAt = new Date(Date.now() + ttlSeconds * 1000).toISOString();
    const { error } = await supabase.from("api_cache").upsert(
        {
            key,
            value,
            expires_at: expiresAt,
            updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
    );

    if (error) {
        console.warn(`Failed to write cache for ${key}:`, error.message);
    }
}

export async function deleteCache(key: string): Promise<void> {
    await supabase.from("api_cache").delete().eq("key", key);
}
