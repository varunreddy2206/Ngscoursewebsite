import Header from "@/components/Skill/Header";
import SwiftappCareerOpportunities from "@/components/Swiftapp/SwiftappCareerOpportunities";
import SwiftappCertification from "@/components/Swiftapp/SwiftappCertification";
import SwiftappFaqSection from "@/components/Swiftapp/SwiftappFaqSection";
import SwiftappServiceDetails from "@/components/Swiftapp/SwiftappServiceDetails";
import SwiftappServiceHeadline from "@/components/Swiftapp/SwiftappServiceHeadline";
import React from "react";
export default function SwiftappPage() {
    return (
        <div>
            <Header />
            <SwiftappServiceHeadline />
            <SwiftappServiceDetails />
            <SwiftappCareerOpportunities />
            <SwiftappCertification />
            <SwiftappFaqSection />

        </div>
    );
}