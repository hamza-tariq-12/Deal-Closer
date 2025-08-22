import SideBar from "@/components/Sidebar";
import React from "react";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className='flex'>
      <div className='hidden lg:block'>
        <SideBar />
      </div>
      <div className='w-full pl-4'>{children}</div>
    </div>
  );
};

export default Layout;
