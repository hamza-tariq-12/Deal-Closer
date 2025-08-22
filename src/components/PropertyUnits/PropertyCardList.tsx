"use client";

import Image from "next/image";
import React from "react";
// import { GoPencil } from "react-icons/go";
import { IoEyeOutline, IoBedOutline } from "react-icons/io5";
// import { AiOutlineDelete } from "react-icons/ai";
import { HiMiniMapPin } from "react-icons/hi2";
import PinLocation from "@/assests/proptyunits/pinlocation.svg";
import { FaArrowsAlt } from "react-icons/fa";
import Toilet from "@/assests/proptyunits/toilet.svg";
// import Toggle from "@/common/Toggle";

interface Property {
  id?: string;
  image: string;
  price: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  area: string;
}

interface PropertyCardListProps {
  properties: Property[];
  // onhandleDelete: (id?: string) => void;
  // onhandleEdit: (id?: string) => void;
  onhandleView: (id?: string) => void;
  toggleStates: { [id: string]: boolean };
  setToggleStates: React.Dispatch<React.SetStateAction<{ [id: string]: boolean }>>;
}

const PropertyCardList: React.FC<PropertyCardListProps> = ({
  properties,
  // onhandleDelete,
  // onhandleEdit,
  onhandleView,
  // toggleStates,
  // setToggleStates,
}) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
      {properties.map((property, index) => (
        <div
          key={index}
          className='w-full h-auto rounded-[16px] border border-[#DFE5E8] bg-white text-black'
        >
         <div className="cursor-pointer" onClick={() =>onhandleView(property.id)}>
           <Image
            src={property.image}
            alt='Property Image'
            width={410}
            height={324}
            className='rounded-t-[16px] w-full'
          />
         </div>

          <div className='flex justify-between px-4 mt-2'>
            <span className='inline-flex items-center gap-[10px] rounded-[8px] px-[8px] py-[4px] font-semibold text-base bg-[#ECEFFF] text-[#5472FF]'>
              {property.price}
            </span>
            <div className='flex gap-1'>
              <span className='inline-flex items-center justify-center w-[32px] h-[32px] rounded-[24px] bg-[#EBEFF1] cursor-pointer'>
                <button onClick={() =>onhandleView(property.id)}>
                  <IoEyeOutline size={20} className="cursor-pointer" />
                </button>
              </span>
              {/* <span className='inline-flex items-center justify-center w-[32px] h-[32px] rounded-[24px] bg-[#EBEFF1] cursor-pointer'>
                <button onClick={() => onhandleEdit(property.id)}>
                  <GoPencil color='blue' className="cursor-pointer" />
                </button>
              </span> */}
              {/* <span className='inline-flex items-center justify-center w-[32px] h-[32px] rounded-[24px] bg-[#FFDFDD] cursor-pointer'>
                <button onClick={() => onhandleDelete(property?.id)}>
                  <AiOutlineDelete color='red' className="cursor-pointer" />
                </button>
              </span> */}
            </div>
          </div>

          <div className='flex justify-between px-3 m-2'>
            <div>
              <span className='font-bold text-base'>{property.title}</span>
              <div className='flex gap-2 mt-2 text-sm text-gray-600'>
                <HiMiniMapPin size={20} />
                <span>{property.location}</span>
              </div>
            </div>
            <PinLocation />
          </div>

          <div className='flex items-center gap-4 px-4 my-2 text-[#7D8A92]'>
            <span className='flex items-center gap-1'>
              <IoBedOutline /> {property.beds}
            </span>
            <span className='flex items-center gap-1'>
              <Toilet /> {property.baths}
            </span>
            <span className='flex items-center gap-1'>
              <FaArrowsAlt /> {property.area}
            </span>
          </div>

          {/* <div className='px-4 pt-4'>
            <div className='h-px bg-[#DFE5E8] w-full'></div>
          </div>

          <span className='font-semibold text-base flex p-4 gap-2 items-center'>
            <Toggle
              checked={toggleStates[property.id ?? ""] || false}
              onChange={() =>
                property.id &&
                setToggleStates((prev) => ({
                  ...prev,
                  [property.id!]: !prev[property.id!],
                }))
              }
            />
            Show Additional Info
          </span> */}

          {/* {toggleStates[property.id ?? ""] && (
            <div className="px-4 pb-4 text-sm text-gray-600">
              <p>This is additional information for property: {property.title}</p>
            </div>
          )} */}
        </div>
      ))}
    </div>
  );
};

export default PropertyCardList;
