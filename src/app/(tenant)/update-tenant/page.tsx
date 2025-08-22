import Loader from "@/common/Loader";
import AddTenantPage from "@/components/Tenants/AddTenant";
import React, { Suspense } from "react";

const UpdateTenant = () => {
  return (
    <Suspense fallback={<Loader className='absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50' />}>
      <AddTenantPage />
    </Suspense>
  );
};

export default UpdateTenant;
