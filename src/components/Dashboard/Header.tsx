"use client";

import Image from "next/image";
import Input from "@/common/Input";
// import SearchIcon from "@/assests/Search.svg";
import { CiSearch } from "react-icons/ci";
import Globe from "@/assests/globe.svg";
import DropDown from "@/assests/dropdown.svg";
// import Chatting from "@/assests/chat 01.svg";
import { PiChatTeardropDots } from "react-icons/pi";
import Bell from "@/assests/bell.svg";
import { ArrowLeft, Menu } from "lucide-react";
import Button from "@/common/Button";
import { useRouter } from "next/navigation";
import SideBar from "../Sidebar";
import { useState } from "react";
import Logo from "@/assests/Logo.svg";

interface Header {
  heading: string;
  subHeading: string;
  backbutton?: boolean;
  navigateTo?: string;
}
const Header = (props: Header) => {
  const {
    backbutton = false,
    heading,
    subHeading,
    navigateTo = "/property-units",
  } = props;
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <header className='flex items-center justify-between md:gap-4  mb-4'>
      {/* greeting */}
      <div className='flex items-center'>
        {isSidebarOpen && (
          <div className='fixed inset-0 z-50 flex'>
            <div className='w-[322px] bg-[#F6F8FF] h-full'>
              <SideBar />
            </div>
            <div
              className='flex-1 bg-[#b9b7b1c2] bg-opacity-50'
              onClick={() => setIsSidebarOpen(false)}
            ></div>
          </div>
        )}
        <div className='flex items-center mb-6 mt-4 lg:hidden'>
          <span>
            <Logo />
          </span>
          <h1 className='font-extrabold text-3xl ml-1'>ImmoPilot</h1>
        </div>
        <div className='hidden lg:flex gap-2'>
          {backbutton && (
            <div>
              <Button
                width='md:w-[48px]'
                typeStyle='type5'
                onClick={() => router.push(navigateTo)}
              >
                <ArrowLeft />
              </Button>
            </div>
          )}
          <div className='hidden xl:block'>
            <h1 className='font-extrabold text-xl md:text-2xl'>{heading}</h1>
            <p className='font-medium text-sm md:text-base'>{subHeading}</p>
          </div>
        </div>
      </div>
      {/* right‑side controls */}

      <div className='flex flex-wrap gap-3 md:gap-2 items-center'>
        {/* search (shrinks to 100 % on mobile) */}
        <Input
          icon={<CiSearch className='text-2xl' />}
          placeholder='Search by property name…'
          // onChange={()=>{}}
          rounded='50px'
          height='h-[48px]'
          width='w-[180px] md:w-[260px] lg:w-[300px] hidden lg:block'
          // className='flex‑1'
        />

        {/* language selector — hide label on very small screens */}
        <div
          className='
    hidden sm:flex h-[48px] px-4 items-center gap-2
    rounded-[50px] border border-[#DFE5E8] text-sm whitespace-nowrap
  '
        >
          <Globe className='shrink-0' />
          <span className='hidden lg:inline'>English</span>
          <DropDown className='shrink-0 hidden lg:inline' />
        </div>

        {/* chat badge */}
        <div
          className='
        relative h-[48px] w-[48px] hidden  sm:flex items-center justify-center
        rounded-full border border-[#DFE5E8] 
      '
        >
          <span
            className='
          absolute top-[4px] right-[4px] w-[9px] h-[9px]
          rounded-full bg-[#FF453A] border-[1.5px] border-[#FDFDFE]
        '
          />
          <PiChatTeardropDots className='text-2xl' />
        </div>

        {/* bell badge */}
        <div
          className='
        relative h-[48px] w-[48px] hidden  sm:flex items-center justify-center
        rounded-full border border-[#DFE5E8] 
      '
        >
          <span
            className='
          absolute top-[4px] right-[4px] w-[9px] h-[9px]
          rounded-full bg-[#FF453A] border-[1.5px] border-[#FDFDFE]
          
        '
          />
          <Bell />
        </div>

        {/* avatar */}
        <Image
          src='/User.png'
          alt='profile picture'
          width={48}
          height={48}
          className='rounded-full hidden sm:block'
        />
        <div className='lg:hidden sm:p-4 flex justify-between items-center'>
          {/* <h1 className="text-xl font-bold">ImmoPilot</h1> */}
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu className='w-6 h-6 text-black' />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
