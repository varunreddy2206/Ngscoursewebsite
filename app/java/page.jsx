import JavafullstackServiceDetails from "@/components/Javafullstack/JavafullstackServiceDetails";
import JavafullstackServiceSection from "@/components/Javafullstack/JavafullstackServiceHeadline";
import JavafullstackCareerOpportunities from "@/components/Javafullstack/JavafullstackCareerOpportunities";
import JavafullstackCertification from "@/components/Javafullstack/JavafullstackCertification";
import JavafullstackFaqSection from "@/components/Javafullstack/JavafullstackFaqSection";
import Header from "@/components/Skill/Header";
import React from "react";
export default function javaPage() {
    return (
        <div>
            <Header />
            <JavafullstackServiceSection />
            <JavafullstackServiceDetails   />
            <JavafullstackCareerOpportunities />
            <JavafullstackCertification />
            <JavafullstackFaqSection      />
            {/* Add your Java fullstack page components here */}
        </div>
    );
}