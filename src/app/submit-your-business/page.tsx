import SubmitBusinessComponentsPage from "@/components/pages/contactPages/submitBusinessComponentsPage";
import { getLocationsAndCategories } from "@/lib/directoryOptions";
import React from "react";

export default async function SubmitBusinessPage() {
    const { locations, categories } = await getLocationsAndCategories();

    return <SubmitBusinessComponentsPage locations={locations} categories={categories} />;
}
