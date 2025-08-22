"use client";
import React from "react";
import Header from "@/components/Dashboard/Header";
import DocumentDetailsPage from "@/components/Documents/DocumentDetial";

const DocumentDetail = () => {
  return (
    <div className="w-full p-4 text-foreground bg-background">
      <Header
        heading="Documents & Files"
        subHeading="Here you can see details on all Documents & Files."
      />

      <div className="mt-20">
        <DocumentDetailsPage />
      </div>
    </div>
  );
};

export default DocumentDetail;
