// components/Loader.tsx
"use client"
import Image from "next/image";
import React from "react";
interface LoaderProps {
  className?: string;
}
const Loader = (props:LoaderProps) => {
  const { className } = props;
  return (
    <div className={className}>
      <Image
        src="/Infinity.gif"
        alt="Loading..."
        width={200}
        height={200}
        // className="w-[50px] h-[50px]"
      />
    </div>
  );
};

export default Loader;
