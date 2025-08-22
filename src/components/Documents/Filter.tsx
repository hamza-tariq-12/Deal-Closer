"use client";
import React, { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { useRouter } from "next/navigation";
import Button from "@/common/Button";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { MdFilterList } from "react-icons/md";
import RotateCw from "@/assests/Refresh.svg"

const Filter: React.FC = () => {
  const [mainTab, setMainTab] = useState("Documents & Files");
  const [dateTab, setDateTab] = useState("Today");
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const router = useRouter();

  const mainTabs = [
    "Documents & Files",
    "Document Organization",
    "Access Management & Permissions",
  ];
  const dateTabs = ["Today", "This Week", "This Month"];

  const SortByDropdown: React.FC<{ label: string }> = ({ label }) => (
    <div className="flex cursor-pointer items-center gap-4 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm">
      <span className="text-gray-500">Sort By:</span>
      <span className="font-medium text-gray-800">{label}</span>
      <ChevronDown size={16} className="text-gray-400 ml-auto" />
    </div>
  );

  const handleNavigation = () => {
    router.push("/upload-document");
  };

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="flex sm:hidden justify-between items-center mb-4">
        <button
          onClick={() => setShowMobileFilter(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium bg-white text-[#5472FF] border-[#5472FF]"
        >
          <MdFilterList size={20} />
          Filter
        </button>

        <Button
          height="h-[44px]"
          width="min-w-[160px]"
          onClick={handleNavigation}
        >
          <BsFillPlusCircleFill />
          Upload Document
        </Button>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilter && (
        <div className="sm:hidden  bg-white p-5 overflow-y-auto rounded-3xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Filters</h2>
            <button onClick={() => setShowMobileFilter(false)}>
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Mobile Tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {mainTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setMainTab(tab)}
                className={`px-4 py-2 text-sm font-semibold rounded-full ${
                  mainTab === tab
                    ? "bg-[#5472FF] text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Mobile Date Tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {dateTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setDateTab(tab)}
                className={`px-4 py-2 text-sm font-semibold rounded-full ${
                  dateTab === tab
                    ? "bg-[#5472FF] text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Mobile Sort Options */}
          <div className="flex flex-col gap-3 mb-4">
            <SortByDropdown label="Property" />
            <SortByDropdown label="Document Type" />
          </div>

          {/* Mobile Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-4">
            <Button typeStyle="type3" width="w-full" onClick={() => setShowMobileFilter(false)}>
              Search
            </Button>
            <button className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200">
              <RotateCw size={18} className="text-gray-600" />
              Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* Desktop Filters */}
      <div className="hidden sm:flex flex-col gap-4 my-6 border-2 p-5 bg-[#FDFDFE] border-[#DFE5E8] rounded-2xl">
        {/* Top Row: Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {mainTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setMainTab(tab)}
              className={`px-4 py-2 text-sm font-semibold rounded-full ${
                mainTab === tab
                  ? "bg-[#5472FF] text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bottom Row: Date + Sort + Upload */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {dateTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setDateTab(tab)}
                className={`px-4 py-2 text-sm font-semibold rounded-full ${
                  dateTab === tab
                    ? "bg-[#5472FF] text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <SortByDropdown label="Property" />
            <SortByDropdown label="Document Type" />
            <button className="px-5 py-2.5 text-sm font-semibold text-[#5472FF] bg-[#E9F0FF] rounded-lg hover:bg-blue-200">
              Search
            </button>
            <button className="p-2.5 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200">
              <RotateCw size={18} className="text-gray-600" />
            </button>
            <Button
              height="h-[48px]"
              width="md:min-w-[200px] sm:min-w-[260px]"
              onClick={handleNavigation}
            >
              <BsFillPlusCircleFill />
              Upload Document
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Filter;
