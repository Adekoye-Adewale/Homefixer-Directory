import { z } from "zod";
import { DirectoryOption } from "@/lib/directoryOptions";

export const createSearchSchema = (locations: readonly DirectoryOption[]) => {
    return z.object({
        businessName: z
            .string()
            .trim()
            .max(100, "Business name too long")
            .regex(/^[a-zA-Z0-9\s\-']*$/, "Invalid characters")
            .optional()
            .or(z.literal("")),

        location: z.enum(["", ...locations.map((loc) => loc.value)]).optional(),
    });
};
