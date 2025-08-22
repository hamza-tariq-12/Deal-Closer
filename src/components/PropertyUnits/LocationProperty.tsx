import { HiMiniMapPin } from "react-icons/hi2";
// import PinLocation from "@/assests/proptyunits/pinlocation.svg";
import { FaArrowsAlt } from "react-icons/fa";
import Toilet from "@/assests/proptyunits/toilet.svg";
import { IoBedOutline } from "react-icons/io5";
import Image from "next/image";
interface LocationProperty{
    title: string,
    location: string,
    beds: number,
    baths: number,
    area: string,
}
const LocationProperty = ({area,baths,beds,location,title}:LocationProperty) => {

  return (
    <div>
      <div className='flex justify-between items-center'>
        <div>
          <span className='font-bold text-2xl'>{title}</span>
          <div className='flex gap-2 mt-2 text-sm text-gray-600 font-medium'>
            <HiMiniMapPin size={20} />
            <span>{location}</span>
          </div>
          <div className='flex items-center gap-4 mt-2 text-[#7D8A92]'>
            <span className='flex items-center gap-1'>
              <IoBedOutline /> {beds}
            </span>
            <span className='flex items-center gap-1'>
              <Toilet /> {baths}
            </span>
            <span className='flex items-center gap-1'>
              <FaArrowsAlt /> {area}
            </span>
          </div>
        </div>
        <Image src='/map.png' alt='profile picture' width={82} height={82} />
      </div>
    </div>
  );
};

export default LocationProperty;
