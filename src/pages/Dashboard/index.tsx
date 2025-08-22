"use client";
import dynamic from "next/dynamic";
import Header from "@/components/Dashboard/Header";
import Hero from "@/components/Dashboard/Hero";
// import Listing from "@/components/Dashboard/Listing";
const MasterAgentSection = dynamic(
  () => import("@/components/Dashboard/MasterAgentSection"),
  { ssr: false }
);
import React from "react";

const DashboardPage = () => {
  return (
    <div className='w-full p-4 text-foreground bg-background'>
      <Header
        heading='Hello Dear Soth 👋🏻'
        subHeading='Good Morning'
        // backbutton={true}
      />
      <Hero />
      <MasterAgentSection />
      {/* <Listing /> */}
    </div>
  );
};

export default DashboardPage;
