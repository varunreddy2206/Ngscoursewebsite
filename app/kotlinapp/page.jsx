import KotlinappCareerOpportunities from "@/components/Kotlinapp/KotlinappCareerOpportunities";
import KotlinappCertification from "@/components/Kotlinapp/KotlinappCertification";
import KotlinappFaqSection from "@/components/Kotlinapp/KotlinappFaqSection";
import KotlinappServiceDetails from "@/components/Kotlinapp/KotlinappServiceDetails";
import KotlinappServiceHeadline from "@/components/Kotlinapp/KotlinappServiceHeadline";
import Header from "@/components/Skill/Header";
import React from "react";
export default function KotlinappPage() {
    return (
        <div>
            <Header />
            <KotlinappServiceHeadline />
            <KotlinappServiceDetails />
            <KotlinappCareerOpportunities />
            <KotlinappCertification />
            <KotlinappFaqSection    />

        </div>
    );
}