import Image from "next/image";
import HeroCards from "./HeroCards";

const Hero = () => {
  return (
    <div className='xl:flex gap-4 items-center text-black mb-4 xl:mb-0'>
      <div
        className='h-auto md:h-[174px] pt-6 pl-6 md:pr-7  flex flex-row  md:gap-30 rounded-[16px] border border-[#DFE5E8]
        bg-[#FDFDFE] relative my-4'
      >
        <div className='flex-1 lg:w-[510px]'>
          <h1 className='font-bold text-base md:text-lg'>
            Total Listed Properties
          </h1>
          <p className='font-bold text-3xl md:text-4xl text-[#5472FF] mt-5'>
            4,562
          </p>

          <div className='flex items-center gap-2 mt-1'>
            <span
              className='
              pt-[2px] pr-[10px] pb-[2px] pl-[10px]
              rounded-[16px]
              bg-[#ECEFFF] text-xs font-medium text-[#5472FF]
            '
            >
              +431
            </span>
            <p className='font-medium text-xs md:text-sm'>
              more to break last month record
            </p>
          </div>
        </div>

        <Image
          src='/heroimg.png'
          alt='image'
          width={274}
          height={199}
          className='
          mx-auto md:mx-0
          w-[200px] sm:w-[240px] md:w-[274px]
          h-[145px] sm:h-[175px] md:h-[199px]
          md:absolute md:-top-6 md:right-0
        '
        />
      </div>

      <HeroCards />
    </div>
  );
};

export default Hero;
