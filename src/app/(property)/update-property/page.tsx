"use client"
import Loader from "@/common/Loader";
import Header from "@/components/Dashboard/Header";
import Welcome from "@/components/onBoarding/Welcome";
// import AddProperty from "@/pages/AddProperty";
import React, { Suspense } from "react";

const UpdateProperty = () => {
  return (
    <Suspense fallback={<Loader className='absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50' />}>
      <div className="w-full p-4 text-foreground bg-background">
        <Header
        heading='Update Property'
        subHeading='Fill out the following details to update the property.'
        backbutton={true}
      />
      <Welcome isbuttonShow={true} />
      </div>
    </Suspense>
  );
};

export default UpdateProperty;
