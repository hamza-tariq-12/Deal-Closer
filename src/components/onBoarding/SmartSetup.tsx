"use client";
import Checkbox from "@/common/Checkbox";
import Image from "next/image";
import React, { useState } from "react";

const checklist = [
  "Add service contract",
  "Upload insurance",
  "Activate Listing",
  "Link Documents",
];

const SmartSetupSuggestion = () => {
  const [checkedItems, setCheckedItems] = useState<boolean[]>(
    new Array(checklist.length).fill(false)
  );

  const handleCheckboxChange = (index: number) => {
    const updatedChecks = [...checkedItems];
    updatedChecks[index] = !updatedChecks[index];
    setCheckedItems(updatedChecks);
  };

  return (
    <>
      <Image
        src='/sss1.png'
        alt='Left side'
        width={518}
        height={500}
        className='object-contain w-full h-auto lg:w-[518px] lg:h-[500px]'
        sizes='(min-width: 1024px) 518px, 100vw'
      />

      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 my-6'>
        {checklist.map((item, index) => (
          <Checkbox
            key={index}
            isChecked={checkedItems[index]}
            handleChange={() => handleCheckboxChange(index)}
            text={item}
          />
        ))}
      </div>
    </>
  );
};

export default SmartSetupSuggestion;
