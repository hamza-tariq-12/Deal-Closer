
import React from "react";
import ImageIcon from "@/assests/image.svg";
import Image from "next/image";
interface PropertyImages {
  image: string;
}
interface OnPropertyImage {
  className?: string;
  isUploaded?: boolean;
  propertyImages?: PropertyImages[];
}
const OnPropertyImage = ({
  className,
  isUploaded,
  propertyImages,
}: OnPropertyImage) => {
  return (
    <div className={className}>
      {isUploaded ? (
        <div
          className={` min-h-[150px] h-[112px] rounded-[24px] bg-[#ECEFFF] flex justify-center items-center`}
        >
          <ImageIcon />
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2">
        {propertyImages?.map((item, index) => {
          return (
            <div key={index}>
              <Image src={item.image} alt="image" width={112} height={112} />
            </div>
          );
        })}
         <div
          className={` min-h-[11px] h-[112px] rounded-[24px] bg-[#ECEFFF] flex justify-center items-center`}
        >
          <ImageIcon />
        </div>
      </div>
      
      )}
    </div>
  );
};

export default OnPropertyImage;
