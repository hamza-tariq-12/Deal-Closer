"use client";
import React from "react";
import Logo from "@/assests/Logo.svg";
import DashbaordIcon from "@/assests/dashboard.svg";
import PropertyUnitIcon from "@/assests/propertyUnits.svg";
import TenantsContractIcon from "@/assests/tentsContract.svg";
import FinancesManagementIcon from "@/assests/financeManagement.svg";
import MaintenanceRepairIcon from "@/assests/briefcase.svg";
import Communication from "@/assests/chatting.svg";
import ListingsApplications from "@/assests/list view-rectangle.svg";
import AnalyticsReports from "@/assests/chart-pie.svg";
import CampaignsMarketing from "@/assests/folder-share.svg";
import DocumentImage from "@/assests/documentimage.svg";
import STWEManagement from "@/assests/swte.svg";
import HeadPhone from "@/assests/headphones.svg";
import Settings from "@/assests/setting.svg";
import Logout from "@/assests/logout.svg";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Sidebar top section
const sidebarTopSection = [
  {
    icon: <DashbaordIcon />,
    name: "Dashboard",
    navigateTo: "/dashboard",
    activePaths: ["/dashboard"],
  },
  {
    icon: <PropertyUnitIcon />,
    name: "Property & Units",
    navigateTo: "/property-units",
    activePaths: [
      "/property-units",
      "/create-property",
      "/update-property",
      "/property-details",
    ],
  },
  {
    icon: <TenantsContractIcon />,
    name: "Tenants & Contracts",
    navigateTo: "/get-tenant",
    activePaths: [
      "/get-tenant",
      "/add-tenant",
      "/update-tenant",
      "/tenant-detail",
    ],
  },
  {
    icon: <FinancesManagementIcon />,
    name: "Finances Management",
    navigateTo: "/finances-management",
    activePaths: ["/finances-management"],
  },
  {
    icon: <MaintenanceRepairIcon />,
    name: "Maintenance & Repairs",
    navigateTo: "/maintenance-repairs",
    activePaths: ["/maintenance-repairs"],
  },
  {
    icon: <Communication />,
    name: "Communication",
    navigateTo: "/communication",
    activePaths: ["/communication"],
  },
  {
    icon: <ListingsApplications />,
    name: "Listings & Applications",
    navigateTo: "/listings-applications",
    activePaths: ["/listings-applications"],
  },
  {
    icon: <AnalyticsReports />,
    name: "Analytics & Reports",
    navigateTo: "/analytics-reports",
    activePaths: ["/analytics-reports"],
  },
  {
    icon: <DocumentImage />,
    name: "Documents & Files",
    navigateTo: "/document-files",
    activePaths: [
      "/document-files",
      "/upload-document",
      "/document-details",
    ],
  },
  {
    icon: <CampaignsMarketing />,
    name: "Campaigns & Marketing",
    navigateTo: "/campaigns-marketing",
    activePaths: ["/campaigns-marketing"],
  },
  {
    icon: <STWEManagement />,
    name: "STWE Management",
    navigateTo: "/stwe-management",
    activePaths: ["/stwe-management"],
  },
];

// Sidebar bottom section
const sidebarBottomSection = [
  {
    icon: <Settings />,
    name: "Settings & Team Access",
    navigateTo: "/settings-team-access",
    activePaths: ["/settings-team-access"],
  },
  {
    icon: <Logout />,
    name: "Sign Out",
    navigateTo: "/sign-out",
    activePaths: ["/sign-out"],
  },
];

// Styling constants
const base = `w-[260px] h-[48px]
  rounded-tl-[12px] rounded-tr-[50px] rounded-br-[50px] rounded-bl-[12px]
  pt-[12px] pr-[14px] pb-[12px] pl-[14px]
  flex items-center gap-[10px]
  border-l-[3px]
  transition-colors
  cursor-pointer`;

const inactive = `border-l-transparent hover:bg-[#5472FF] hover:border-l-[#5472FF] hover:text-white`;
const active = `bg-[#5472FF] border-l-[#5472FF] text-white`;

const SideBar = () => {
  const pathname = usePathname();

  const isPathActive = (activePaths: string[] = []) =>
    activePaths.some((path) => pathname?.startsWith(path));

  return (
    <div
      className="
      w-[292px] mt-5 mb-5 ml-5
      pt-6 pr-4 pb-6 pl-4
      flex flex-col gap-[10px]
      rounded-[24px] bg-[#F6F8FF]
      text-black sticky top-0 min-h-screen"
    >
      {/* Logo Section */}
      <div className="flex items-center mb-6">
        <span>
          <Logo />
        </span>
        <h1 className="font-extrabold text-3xl ml-1">ImmoPilot</h1>
      </div>

      {/* Top Navigation */}
      <nav className="flex flex-col gap-2">
        {sidebarTopSection.map(({ icon, name, navigateTo, activePaths }) => {
          const isActive = isPathActive(activePaths);
          return (
            <Link
              key={name}
              href={navigateTo || "#"}
              className={`${base} ${isActive ? active : inactive}`}
            >
              {icon}
              <span className="truncate">{name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Agent Center */}
      <div
        className="relative w-[260px] h-[56px]
          rounded-tl-[16px] rounded-tr-[50px] rounded-br-[50px] rounded-bl-[16px]
          p-[16px] flex items-center gap-[10px]
          bg-[#ECEFFF] border"
      >
        <HeadPhone />
        <span
          className="font-medium text-transparent bg-clip-text
          [background-image:linear-gradient(93.33deg,rgba(65,98,255,0.8)_0%,rgba(48,183,149,0.8)_100%)]"
        >
          Agent Center
        </span>
      </div>

      {/* Bottom Navigation */}
      <nav className="flex flex-col gap-2">
        {sidebarBottomSection.map(({ icon, name, navigateTo, activePaths }) => {
          const isActive = isPathActive(activePaths);
          return (
            <Link
              key={name}
              href={navigateTo || "#"}
              className={`${base} ${isActive ? active : inactive}`}
            >
              {icon}
              <span className="truncate">{name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default SideBar;
