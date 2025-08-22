"use client";
import Loader from "@/common/Loader";
import Filter from "@/components/Dashboard/Filter";
import Header from "@/components/Dashboard/Header";
import DataTable from "@/components/PropertyUnits/DataTable";
import { getAllTenants } from "@/lib/features/tenant/tenantSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Tenant } from "@/types/tenants";
import { formatDate } from "@/utils";
import React, { useEffect } from "react";

const TenantAndContract = () => {
  const dispatch = useAppDispatch();
  const { tenants, loading } = useAppSelector((state) => state.tenant);
  // const tenantsData = tenants.length > 0 ? tenants : tenantsData; // Fallback to static data if no tenants are found
  //     const tenantsData: Tenant[] = [
  //   {
  //     profile: "/Avatar.png",
  //     fullName: "Ellis Robel",
  //     property: "Sunset Villa - A101",
  //     email: "Simo@yahoo.com",
  //     startDate: "04/14/2012",
  //     endDate: "04/14/2012",
  //     status: "Active",
  //   },
  //   {
  //     profile: "/Avatar.png",
  //     fullName: "Kara Johns",
  //     property: "Maple Residency - B204",
  //     email: "johns@gmail.com",
  //     startDate: "06/10/2015",
  //     endDate: "06/10/2016",
  //     status: "Expiring",
  //   },
  //   {
  //     profile: "/Avatar.png",
  //     fullName: "Jayden Webb",
  //     property: "Hilltop Homes - 15A",
  //     email: "jayde@gmail.com",
  //     startDate: "11/30/2018",
  //     endDate: "11/30/2022",
  //     status: "Terminated",
  //   },
  //   {
  //     profile: "/Avatar.png",
  //     fullName: "Victoria Greene",
  //     property: "Sunset Villa - D110",
  //     email: "victoria.@gmail.com",
  //     startDate: "09/19/2014",
  //     endDate: "09/19/2018",
  //     status: "Expiring",
  //   },
  // ];
  // tenants.length > 0 &&

  const tenantsData: Tenant[] = tenants.map((tenant) => {
    return {
      tenantID: tenant.tenantID ?? "",
      profile: tenant.imageUrl !== "" ? tenant?.imageUrl : "/Avatar.png",
      fullName: tenant.name,
      property: tenant.name,
      email: tenant.email,
      startDate: formatDate(tenant.startDate),
      endDate: formatDate(tenant.endDate),
      status: "Active",
    };
  });
  useEffect(() => {
    dispatch(getAllTenants());
  }, [dispatch]);
  return (
    <div className='relative w-full p-4 text-foreground bg-background'>
      <Header
        heading='Tenants & Contracts'
        subHeading='Here you can see details on all tenants & contracts listed. '
        // backbutton={true}
      />
      {loading ? (
        <Loader className='absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50' />
      ) : (
        <>
          <Filter isTenants={true} />
          <DataTable data={tenantsData} isTenant={true} />
        </>
      )}
    </div>
  );
};

export default TenantAndContract;
