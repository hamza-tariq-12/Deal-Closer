import React, { ReactNode } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

interface DropDownItems {
  leftIcon: ReactNode;
  text: string;
}
interface DropDown {
  dropDownArray: DropDownItems[];
}

const DropDown = (props: DropDown) => {
  const { dropDownArray } = props;

  return (
    <>
      {dropDownArray &&
        dropDownArray.map((item, index) => {
          return (
            <div
              key={index}
              className='h-[48px] hidden sm:flex items-center justify-between rounded-[16px] border border-[#DFE5E8] bg-[#FDFDFE] px-[16px] gap-2'
            >
              <span className="hidden md:block">{item.leftIcon}</span>
              <p
                className={`font-medium text-sm whitespace-nowrap ${
                  index === 0 ? "text-black" : "text-[#7D8A92]"
                }`}
              >
                {item.text}
              </p>
              <MdOutlineKeyboardArrowDown size={24} />
            </div>
          );
        })}
    </>
  );
};

export default DropDown;