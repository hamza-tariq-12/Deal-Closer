import SimpleSlider from "@/components/SlickSlider";
import Image from "next/image";
import React from "react";
// import Image from "next/image";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="min-h-screen bg-[url('/bg.png')] bg-cover bg-center bg-no-repeat bg-[#F8FCFF] flex justify-center items-center sm:px-6 ">
      <div className='flex flex-col lg:flex-row w-full max-w-screen-xl min-h-screen'>
        <div className='hidden lg:flex items-center justify-center lg:w-[911px] p-4'>
          <div className='relative w-full aspect-[9/16] max-h-[90vh]'>
            <div className='absolute left-10 -top-10 z-1 '>
              <Image
                src='/smallSquare.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "50px", height: "50px" }}
              />
            </div>
            <div className='absolute -bottom-8 right-[8%] z-1 '>
              <Image
                src='/bigSquare.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "100px", height: "95px" }}
              />
            </div>
            <div className='absolute top-0 right-[8%] z-1 '>
              <Image
                src='/bigDot.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "40px", height: "40px" }}
              />
            </div>
            <div className='absolute top-50  z-1 '>
              <Image
                src='/bigDot.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "40px", height: "40px" }}
              />
            </div>
            <div className='absolute top-30 left-40  z-1 '>
              <Image
                src='/bigDot.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "40px", height: "40px" }}
              />
            </div>
            <div className='absolute top-50 left-50  z-1 '>
              <Image
                src='/smallDot.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "18px", height: "18px" }}
              />
            </div>
            <div className='absolute bottom-2 left-40  z-1 '>
              <Image
                src='/smallDot.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "18px", height: "18px" }}
              />
            </div>
            <SimpleSlider />
          </div>
        </div>
        <div className='lg:max-w-[516px] flex-1 flex items-center justify-center'>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
