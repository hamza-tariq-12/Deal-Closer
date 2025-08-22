"use client";

import React, { useEffect, useState } from "react";
import PropertyCardList from "@/components/PropertyUnits/PropertyCardList";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  getAllProperties,
} from "@/lib/features/propertyData/propertyDataSlice";
import { useRouter } from "next/navigation";
import Filter from "@/components/Dashboard/Filter";
import Header from "@/components/Dashboard/Header";
import Loader from "@/common/Loader";

const PropertyUnits = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { properties, loading } = useAppSelector((state) => state.propertyData);

  // Each toggle keyed by property ID
  const [toggleStates, setToggleStates] = useState<{ [id: string]: boolean }>(
    {}
  );
  const transformedProperties =
    properties?.map((property) => ({
      id: property?.propertyID,
      image: "/propertyUnits1.png",
      price: "$145,000 USD",
      title: property.street || property.address || "No title",
      location: `${property.street || ""}, ${property.postalCode || ""}, ${
        property.location || ""
      }`,
      beds: 2,
      baths: 3,
      area: "24m",
    })) || [];

  // const onhandleDelete = async (id?: string) => {
  //   try {
  //     if (id) {
  //       await dispatch(deleteProperty(id)).unwrap();
  //     }
  //     dispatch(getAllProperties());
  //   } catch (error) {
  //     console.error("Failed to delete property:", error);
  //   }
  // };

  // const onhandleEdit = (id?: string) => {
  //   if (id) {
  //     router.push(`/update-property?id=${id}`);
  //   }
  // };
  const onhandleView = (id?: string) => {
    if (id) {
      router.push(`/property-details?id=${id}`);
    }
  };
  useEffect(() => {
    dispatch(getAllProperties());
  }, [dispatch]);

  return (
    <div className='relative w-full p-4 text-foreground bg-background'>
      <Header
        heading='Property & Units'
        subHeading='Here you can see details on all properties & units listed. '
      />

      {loading ? (
        <Loader className='absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50' />
      ) : (
        <>
          <Filter isTenants={false} />
          <div className='mt-4'>
            <PropertyCardList
              properties={transformedProperties}
              // onhandleDelete={onhandleDelete}
              // onhandleEdit={onhandleEdit}
              toggleStates={toggleStates}
              setToggleStates={setToggleStates}
              onhandleView={onhandleView}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default PropertyUnits;
