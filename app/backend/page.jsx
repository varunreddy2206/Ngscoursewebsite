import BackendCareerOpportunities from "@/components/Backend/BackendCareerOpportunities";
import BackendCertification from "@/components/Backend/BackendCertification";
import BackendFaqSection from "@/components/Backend/BackendFaqSection";
import BackendServiceDetails from "@/components/Backend/BackendServiceDetails";
import BackendServiceHeadline from "@/components/Backend/BackendServiceHeadline";
import Header from "@/components/Skill/Header";
import React from "react";
export default function backendPage() {
    return (
        <div>
            <Header />
            <BackendServiceHeadline />
            <BackendServiceDetails   />
            <BackendCareerOpportunities />
            <BackendCertification />
            <BackendFaqSection      />

        </div>
    );
}