import React from "react";
import HeroSection from "./heroSection";
import { submitBusinessContents } from "@/contents/submitBusiness";
import SubmitBusinessForm from "@/components/forms/submitBusinessForm";
import BodySectionComponents from "./bodySectionComponents";
import { DirectoryOption } from "@/lib/directoryOptions";

type SubmitBusinessComponentsPageProps = {
    locations?: readonly DirectoryOption[];
    categories?: readonly DirectoryOption[];
};

export default function SubmitBusinessComponentsPage({
    locations,
    categories,
}: SubmitBusinessComponentsPageProps) {
    return (
        <main>
            <HeroSection
                imageUrl={submitBusinessContents.imageUrl}
                pageTitle={submitBusinessContents.pageTitle}
                pageParagraph={submitBusinessContents.pageParagraph}
            />
            <BodySectionComponents>
                <SubmitBusinessForm locations={locations} categories={categories} />
            </BodySectionComponents>
        </main>
    );
}
