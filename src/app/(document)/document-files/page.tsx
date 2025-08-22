"use client";
import React from "react";
import Header from "@/components/Dashboard/Header";
import Filter from "@/components/Documents/Filter";
import DocumentTable from "@/components/Documents/DocumentTable";

const DocumentAndFile = () => {
  return (
    <div className="w-full p-4 text-foreground bg-background">
      <Header
        heading="Documents & Files"
        subHeading="Here you can see details on all Documents & Files."
      />
      <Filter />

      <div className="mt-6">
        <DocumentTable />
      </div>
    </div>
  );
};

export default DocumentAndFile;
