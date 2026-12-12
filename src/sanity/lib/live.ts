import { client } from "./client";

export const sanityFetch = <T>(query: string, params?: Record<string, unknown>): Promise<T> => {
    return client.fetch(query, params);
};
