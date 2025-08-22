"use client";
import Input from "@/common/Input";
import { SearchIcon } from "lucide-react";
import React, { useState } from "react";
import DropDown from "./DropDown";
import Location from "@/assests/location.svg";
import Mail from "@/assests/proptyunits/mail.svg";
import Calender from "@/assests/proptyunits/calendar 01.svg";
import Button from "@/common/Button";
import Arrows from "@/assests/proptyunits/arrows.svg";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { resetFoundData } from "@/lib/features/basicInfo/basicInfoSlice";
import { resetIsFoundData } from "@/lib/features/propertyData/propertyDataSlice";
import { useAppDispatch } from "@/lib/hooks";
import { MdFilterList, MdOutlineKeyboardArrowDown } from "react-icons/md";

const dropDownArray = [
  {
    leftIcon: <Mail />,
    text: "Rent a Building",
  },
  {
    leftIcon: <Calender />,
    text: "Date Listed",
  },
  {
    leftIcon: <Location />,
    text: "Location",
  },
];
interface FilterProps {
  isTenants: boolean;
}
const Filter = ({ isTenants = false }: FilterProps) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const handleReset = () => {
    dispatch(resetFoundData()); // This resets the basic property data
    dispatch(resetIsFoundData()); // This will reset the FoundData/isDataFound flags
  };
  const [active, setActive] = useState("All");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const sortOptions = ["Status", "Date"];
  const items = ["All", "Active", "Terminated", "Former", "Expiring"];
  return (
    <>
      {isTenants ? (
        <div className="w-full">
      {/* Header for all devices */}
      <div className="flex items-center justify-between mb-4 sm:hidden">
        <button
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium bg-white text-[#5472FF] border-[#5472FF]"
        >
          <MdFilterList size={20} />
          Filter
        </button>
        <Button
          height="h-[48px]"
          width="min-w-[140px]"
          onClick={() => router.push("/add-tenant")}
        >
          <BsFillPlusCircleFill />
          Add Tenant
        </Button>
      </div>

      {/* Mobile Filter Dropdown */}
      {isMobileFilterOpen && (
        <div className="sm:hidden mb-4 flex flex-col gap-4 border border-[#DFE5E8] bg-[#FDFDFE] rounded-[16px] p-4">
          {/* Filter Items */}
          <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
              <li
                key={item}
                onClick={() => setActive(item)}
                className={`text-sm font-semibold py-2 px-4 rounded-4xl cursor-pointer ${
                  active === item
                    ? "bg-[#5472FF] text-white"
                    : "bg-[#F1F3F5] text-black"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Sort Options on same line */}
          <div className="flex flex-wrap gap-3">
            {sortOptions.map((option) => (
              <div
                key={option}
                className="flex items-center justify-between gap-2 rounded-[16px] border border-[#DFE5E8] bg-[#FDFDFE] px-4 py-2 text-sm font-medium"
              >
                <span className="whitespace-nowrap">Sort By:</span>
                <p className="text-[#7D8A92] whitespace-nowrap">{option}</p>
                <MdOutlineKeyboardArrowDown size={24} />
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              typeStyle="type3"
              width="min-w-[80px]"
              height="h-[48px]"
            >
              Search
            </Button>
            <Button
              typeStyle="type3"
              width="min-w-[40px]"
              height="h-[48px]"
            >
              <Arrows />
            </Button>
            {/* <Button
              height="h-[48px]"
              width="min-w-[150px]"
              onClick={() => {
                handleResetFilters();
                router.push("/add-tenant");
              }}
            >
              <BsFillPlusCircleFill />
              Add Tenant
            </Button> */}
          </div>
        </div>
      )}

      {/* Desktop Filter Layout */}
      <div className="hidden sm:flex flex-col xl:flex-row justify-between gap-4 sm:gap-6 xl:gap-10 mb-4 rounded-[16px] border border-[#DFE5E8] bg-[#FDFDFE] p-4 text-black">
        <ul className="flex gap-2 items-center flex-wrap">
          {items.map((item) => (
            <li
              key={item}
              onClick={() => setActive(item)}
              className={`text-sm font-semibold py-2 px-4 rounded-4xl cursor-pointer ${
                active === item
                  ? "bg-[#5472FF] text-white"
                  : "bg-[#F1F3F5] text-black"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>

        <ul className="flex gap-2 items-center flex-wrap">
          {sortOptions.map((option) => (
            <li
              key={option}
              className="flex items-center justify-between gap-2 rounded-[16px] border border-[#DFE5E8] bg-[#FDFDFE] px-4 py-2 text-sm font-medium max-w-[240px]"
            >
              <span className="hidden md:block whitespace-nowrap">
                Sort By:
              </span>
              <p className="text-[#7D8A92] whitespace-nowrap">{option}</p>
              <MdOutlineKeyboardArrowDown size={24} />
            </li>
          ))}
          <li>
            <Button
              typeStyle="type3"
              width="lg:w-[94px] min-w-[80px]"
              height="h-[48px]"
            >
              Search
            </Button>
          </li>
          <li>
            <Button
              typeStyle="type3"
              width="max-w-[60px] min-w-[40px]"
              height="h-[48px]"
            >
              <Arrows />
            </Button>
          </li>
          <li>
            <Button
              height="h-[48px]"
              width="lg:w-[220px] max-w-[180px] min-w-[150px]"
              onClick={() => {
                handleReset();
                router.push("/add-tenant");
              }}
            >
              <BsFillPlusCircleFill />
              Add Tenant
            </Button>
          </li>
        </ul>
      </div>
    </div>
      ) : (
        <div className='flex justify-between xl:gap-20 lg:gap-10 h-[80px] rounded-[16px] sm:border border-[#DFE5E8]  bg-[#FDFDFE] p-[16px] text-black'>
          <div className='flex  gap-2'>
            <Input
              icon={<SearchIcon />}
              placeholder='Search by property name…'
              // onChange={()=>{}}
              // rounded="50px"

              width='max-w-[220px]'
              height='h-[48px]'
              className='hidden xl:flex'
            />
            <DropDown dropDownArray={dropDownArray} />
            <Button
              typeStyle='type3'
              width={"lg:w-[94px] min-w-[80px]"}
              height='h-[48px]'
            >
              Search
            </Button>
            <Button
              typeStyle='type3'
              width={"max-w-[60px] min-w-[40px]"}
              height='h-[48px]'
            >
              <Arrows />
            </Button>
          </div>
          <Button
            height='h-[48px]'
            width='lg:w-[220px] max-w-[180px] min-w-[150px]'
            onClick={() => {
              handleReset();
              router.push("/create-property");
            }}
          >
            <BsFillPlusCircleFill />
            Add Property
          </Button>
        </div>
      )}
    </>
  );
};

export default Filter;
