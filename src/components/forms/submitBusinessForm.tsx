"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import FormInput from "./formInput";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import SubmitButton from "./submitButton";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import Link from "next/link";
import FormConfirmation from "../layouts/formConfirmation";
import {
    DirectoryOption,
    FALLBACK_BUSINESS_CATEGORIES,
    FALLBACK_LAGOS_LOCATIONS,
} from "@/lib/directoryOptions";

const formSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.email("Invalid email"),
    businessName: z.string().min(1, "Legal business name is required"),
    businessEmail: z.email("Invalid business email"),
    businessPhone: z
        .string()
        .min(10, "Phone number is required")
        .max(11, "Check Phone number, digit too long, number can not be longer than 11"),
    businessAddress: z.string().min(1, "Business address is required"),
    businessLocation: z.string().min(1, "Select a location"),
    businessCategory: z.string().min(1, "Select a category"),
    businessDescription: z.string().min(10, "Business description is required"),
    businessWebsite: z.url("Enter a valid website URL e.g https://domain.com"),
    businessLogo: z
        .any()
        .refine((file) => file?.[0], "Logo is required")
        .refine((file) => file?.[0]?.size <= 5 * 1024 * 1024, "Max size is 5MB")
        .refine(
            (file) => ["image/png", "image/jpeg", "image/jpg"].includes(file?.[0]?.type),
            "Only PNG, JPEG, or JPG allowed"
        ),
    businessCoverImage: z
        .any()
        .refine((file) => file?.[0], "Cover image is required")
        .refine((file) => file?.[0]?.size <= 10 * 1024 * 1024, "Max size is 10MB")
        .refine(
            (file) => ["image/png", "image/jpeg", "image/jpg"].includes(file?.[0]?.type),
            "Only PNG, JPEG, or JPG allowed"
        ),
    authorisation: z.boolean().refine((val) => val === true, "You must confirm authorisation"),
});

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

type SubmitBusinessFormProps = {
    locations?: readonly DirectoryOption[];
    categories?: readonly DirectoryOption[];
};

export default function SubmitBusinessForm({
    locations = FALLBACK_LAGOS_LOCATIONS,
    categories = FALLBACK_BUSINESS_CATEGORIES,
}: SubmitBusinessFormProps) {
    const [status, setStatus] = useState<"idle" | "submitting" | "submitted">("idle");

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            businessName: "",
            businessEmail: "",
            businessPhone: "",
            businessAddress: "",
            businessLocation: "",
            businessCategory: "",
            businessDescription: "",
            businessWebsite: "",
            businessLogo: "",
            businessCoverImage: "",
            authorisation: false,
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setStatus("submitting");
        try {
            const token = await grecaptcha.enterprise.execute(`${siteKey}`, { action: "submit" });

            if (!token) {
                toast.error("Recaptcha verification failed");
                return;
            }

            const formData = new FormData();

            // Append form fields
            formData.append("firstName", values.firstName);
            formData.append("lastName", values.lastName);
            formData.append("email", values.email);
            formData.append("businessName", values.businessName);
            formData.append("businessEmail", values.businessEmail);
            formData.append("businessPhone", values.businessPhone);
            formData.append("businessAddress", values.businessAddress);
            formData.append("businessLocation", values.businessLocation);
            formData.append("businessCategory", values.businessCategory);
            formData.append("businessDescription", values.businessDescription);
            formData.append("businessWebsite", values.businessWebsite);
            formData.append("businessLogo", values.businessLogo[0]);
            formData.append("businessCoverImage", values.businessCoverImage[0]);
            formData.append("recaptchaToken", token);

            const res = await fetch("/api/submit-business", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            if (!res.ok) {
                toast.error(
                    data?.error ??
                        `Failed to submit business (status: ${res.status}. ${data?.error ?? ""})`
                );
                console.log("ERROR", data?.error);
                setStatus("idle");
                return;
            }

            toast.success("Business submitted successfully!");
            setStatus("submitted");
            form.reset();
        } catch (err) {
            console.error(err);
            toast.error("An unexpected error occurred");
            setStatus("idle");
        }
    }

    if (status === "submitted") {
        return <FormConfirmation title="Business Submitted!" />;
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className={`space-y-6 text-xs w-full ${status === "submitting" ? "opacity-70 cursor-progress" : ""}`}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput
                        control={form.control}
                        name="firstName"
                        label="First Name"
                        placeholder="John"
                    />

                    <FormInput
                        control={form.control}
                        name="lastName"
                        label="Last Name"
                        placeholder="Doe"
                    />
                </div>

                <FormInput
                    control={form.control}
                    name="email"
                    label="Your Email"
                    placeholder="person@email.com"
                />

                <FormInput
                    control={form.control}
                    name="businessName"
                    label="Legal Business Name"
                    placeholder="Mak and Sons PLC"
                />

                <FormInput
                    control={form.control}
                    name="businessEmail"
                    label="Business Email"
                    placeholder="info@sample.org"
                />

                <FormInput
                    control={form.control}
                    name="businessPhone"
                    label="Business Phone Number"
                    placeholder="09012345678"
                />

                <FormInput
                    control={form.control}
                    name="businessAddress"
                    label="Business Address"
                    placeholder="123 sample road, Ojota, Lagos"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="businessLocation"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Business Location</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="text-xs w-full rounded-[4px] border-2 placeholder:text-xs focus-visible:ring-[0px]">
                                            <SelectValue placeholder="Select location" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {locations.map((loc) => (
                                            <SelectItem key={loc.value} value={loc.value}>
                                                {loc.title}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="businessCategory"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Business Category</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="text-xs w-full rounded-[4px] border-2 placeholder:text-xs focus-visible:ring-[0px]">
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.value} value={cat.value}>
                                                {cat.title}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="businessDescription"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Business Description</FormLabel>
                            <FormControl>
                                <Textarea
                                    className="rounded-[4px] border-2 placeholder:text-xs text-xs focus-visible:ring-[0px] min-h-32"
                                    placeholder="Describe your business briefly..."
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormInput
                    control={form.control}
                    name="businessWebsite"
                    label="Business Website"
                    placeholder="https://domain.com"
                />

                {/* Logo */}
                <FormField
                    control={form.control}
                    name="businessLogo"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Business Logo (Max 5MB, PNG/JPEG/JPG, 16:6 ratio)</FormLabel>
                            <FormControl>
                                <Input
                                    type="file"
                                    accept="image/png, image/jpeg"
                                    onChange={(e) => field.onChange(e.target.files)}
                                    className="rounded-[4px] border-2 placeholder:text-xs text-xs focus-visible:ring-[0px]"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Cover Image */}
                <FormField
                    control={form.control}
                    name="businessCoverImage"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                Business Cover Image (Max 10MB, PNG/JPEG/JPG, 1:1 ratio)
                            </FormLabel>
                            <FormControl>
                                <Input
                                    type="file"
                                    accept="image/png, image/jpeg, image/jpg"
                                    onChange={(e) => field.onChange(e.target.files)}
                                    className="rounded-[4px] border-2 placeholder:text-xs text-xs focus-visible:ring-[0px]"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Checkbox */}
                <FormField
                    control={form.control}
                    name="authorisation"
                    render={({ field }) => (
                        <FormItem className="flex items-center space-x-2 cursor-pointer">
                            <FormControl>
                                <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    className="border-black rounded-[4px]"
                                />
                            </FormControl>
                            <FormLabel className="leading-snug text-xs">
                                I have legal authorisation to represent this business and provide
                                verification documents if requested.
                            </FormLabel>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <SubmitButton status={status} label="Submit Business" />

                <AgreeTerms />
            </form>
        </Form>
    );
}

export const AgreeTerms = () => {
    return (
        <p className="text-xs text-center text-gray-500 mt-2">
            By continuing, you agree to Lagos Home Fixers&apos;{" "}
            <Link
                href={`/terms-and-conditions`}
                target="_blank"
                className="underline cursor-pointer"
            >
                Terms of Use
            </Link>{" "}
            and{" "}
            <Link href={`/privacy-policy`} target="_blank" className="underline cursor-pointer">
                Privacy Policy
            </Link>
            .
        </p>
    );
};
