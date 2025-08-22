import Button from "@/common/Button";
import Toggle from "@/common/Toggle";
import React, { ReactNode } from "react";
import { BsFillPlusCircleFill } from "react-icons/bs";

interface Heading {
  name: string;
  icon: ReactNode;
  showButton?: boolean;
  buttontext?: string;
  onButtonClick?: () => void;
  showCheckbox?: boolean;
  ischecked?: boolean;
  handlecheck?: () => void;
}
const Heading = ({
  icon,
  name,
  showButton = false,
  buttontext,
  showCheckbox = false,
  onButtonClick,
  ischecked,
  handlecheck,
}: Heading) => {
  return (
    <div className='flex justify-between'>
      <div className='flex items-center gap-1'>
        <div className='w-8 h-8 rounded-[8px] bg-[#ECEFFF] flex items-center justify-center mr-2'>
          {icon}
        </div>
        <p className='font-bold text-[#1E1E1E] text-lg'>{name}</p>
      </div>
      {showButton && (
        <Button height='h-[48px]' width='w-[180px]' onClick={onButtonClick}>
          <BsFillPlusCircleFill />
          {buttontext}
        </Button>
      )}
      {showCheckbox && handlecheck && (
        <Toggle checked={ischecked ?? false} onChange={handlecheck} />
      )}
    </div>
  );
};

export default Heading;
