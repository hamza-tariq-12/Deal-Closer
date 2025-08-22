import SideBar from "@/components/Sidebar";
import React from "react";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className='flex min-h-screen'>
      <div className='hidden lg:block'>
        <SideBar />
      </div>
      <div className='w-full overflow-y-auto'>{children}</div>
    </div>
  );
};

export default Layout;
