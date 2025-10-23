import FlutterCareerOpportunities from "@/components/Flutter/FlutterCareerOpportunities";
import FlutterCertification from "@/components/Flutter/FlutterCertification";
import FlutterServiceDetails from "@/components/Flutter/FlutterServiceDetails";
import FlutterServiceHeadline from "@/components/Flutter/FlutterServiceHeadline";
import FullstackFaqSection from "@/components/Fullstack/FullstackFaqSection";
import Header from "@/components/Skill/Header";
import React from "react";
export default function FlutterPage() {
    return (
        <div>
            <Header />
            <FlutterServiceHeadline />
            <FlutterServiceDetails />
            <FlutterCareerOpportunities />
            <FlutterCertification />
            <FullstackFaqSection />

        </div>
    );      
}