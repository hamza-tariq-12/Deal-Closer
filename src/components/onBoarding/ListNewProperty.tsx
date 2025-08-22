/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useState, useEffect, useRef } from "react";
import Stepper from "@/components/onBoarding/Stepper";
import Input from "@/common/Input";
// import DragAndDrop from "@/components/onBoarding/DragAndDrop";
import OnPropertyImage from "@/components/onBoarding/OnPropertyImage";
import Dropdown from "@/assests/dropdown.svg";
import Address from "@/assests/location.svg";
import Dollar from "@/assests/dollar.svg";
import { fetchAddresses } from "@/lib/features/address/addressSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { fetchProperty } from "@/lib/features/basicInfo/basicInfoSlice";
import DropdownInput from "./DropdownInput";
import dynamic from "next/dynamic";
// import PropertyMap from "./PropertyMap";
const PropertyMap = dynamic(() => import("./PropertyMap"), {
  ssr: false,
});
import { fetchMaddData } from "@/lib/features/building/buildingSlice";

type StepStatus = "completed" | "current" | "next";
interface Step {
  status: StepStatus;
}

const propertyImages = [
  { image: "/property1.png" },
  { image: "/property2.png" },
  { image: "/property1.png" },
  { image: "/property2.png" },
  { image: "/property1.png" },
  { image: "/property2.png" },
];

const ListNewProperty = () => {
  const [stepsStepper, setStepsStepper] = useState<Step[]>([
    { status: "completed" },
    { status: "current" },
    { status: "next" },
    { status: "next" },
  ]);
  const [addressInput, setAddressInput] = useState<string>("");
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [propertyData, setPropertyData] = useState<any>({
    egid: "",
    strname_deinr: "",
    plz_plz6: "",
    ggdename: "",
  });

  const dispatch = useAppDispatch();
  const { addresses } = useAppSelector((state) => state.address);
  //console.log("addresses", addresses);

  const { property } = useAppSelector((state) => state.basicInfo);
  const { data, loading, error } = useAppSelector((state) => state.building);
  //console.log("data", data);
  //console.log("error", error);

  const wrapperRef = useRef<HTMLDivElement>(null);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Debounced address input change to avoid unnecessary fetches
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (addressInput.trim().length > 2) {
        dispatch(fetchAddresses(addressInput));
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [addressInput, dispatch]);

  // Handle address selection and fetch property data
  const handleAddressSelect = (
    address: string,
    featureId: string,
    addressEGID: string
  ) => {
    setAddressInput(address || addressEGID);
    setShowDropdown(false);
    // Fetch the property details for the selected address
    dispatch(fetchProperty(featureId));
    dispatch(fetchMaddData(parseInt(featureId)));
  };

  // Set property data when property details are fetched
  useEffect(() => {
    if (property) {
      setPropertyData({
        egid: property.egrid || "",
        strname_deinr: property.street || "",
        plz_plz6: property.postalCode?.split("/")[0] || "", // assuming it's split
        ggdename: property.street || "",
      });
    }
  }, [property]);

  return (
    <>
      <Stepper steps={stepsStepper} />

      {/* Wrap input + dropdown together */}
      <div className='relative' ref={wrapperRef}>
        <Input
          label='Address'
          icon={<Address />}
          type='text'
          placeholder='Enter your address'
          className='mt-6'
          value={addressInput}
          onFocus={() => setShowDropdown(true)}
          onChange={(e) => {
            setAddressInput(e.target.value);
            setShowDropdown(true); // Show dropdown while typing
          }}
        />

        {showDropdown && (
          <div className=' absolute w-full bg-white border border-[#DFE5E8] rounded-md shadow p-2  max-h-60 overflow-y-auto z-10000'>
            {loading && (
              <p className='text-sm text-gray-500 p-2'>Loading addresses...</p>
            )}
            {error && (
              <p className='text-sm text-red-500 p-2'>Error: {error}</p>
            )}
            {addresses.length > 0
              ? addresses.map((address) => {
                  //console.log("address", address);

                  return (
                    <div
                      key={address.featureId}
                      className='p-2 hover:bg-gray-100 cursor-pointer'
                      onClick={() =>
                        handleAddressSelect(
                          address.label,
                          address.featureId,
                          address.strname_deinr || address.label
                        )
                      } // Pass featureId here
                    >
                      <span
                        dangerouslySetInnerHTML={{ __html: address.label }}
                      />
                    </div>
                  );
                })
              : !loading && (
                  <p className='text-sm text-gray-500 p-2'>
                    No addresses found.
                  </p>
                )}
          </div>
        )}
      </div>
      {/* {property?.geometry && <PropertyMap geometry={property.geometry} />} */}
      {/* Property Data Inputs */}
      <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full md:w-[500px] lg:w-[582px] max-w-full'>
        <Input
          label='EGRID'
          type='text'
          placeholder=''
          width='w-full lg:max-w-[220px]'
          className='mt-4'
          value={propertyData.egid}
          onChange={(e) =>
            setPropertyData({ ...propertyData, egid: e.target.value })
          }
        />
        <Input
          label='Property name'
          type='text'
          placeholder=''
          className='mt-4'
          width='w-full lg:max-w-[220px]'
          value={propertyData.strname_deinr}
          required
          onChange={(e) =>
            setPropertyData({ ...propertyData, strname_deinr: e.target.value })
          }
        />
        <Input
          label='Postal code'
          type='text'
          placeholder=''
          width='w-full lg:max-w-[220px]'
          value={propertyData.plz_plz6}
          required
          onChange={(e) =>
            setPropertyData({ ...propertyData, plz_plz6: e.target.value })
          }
        />
        <Input
          label='Location'
          type='text'
          placeholder=''
          width='w-full lg:max-w-[220px]'
          required
          value={propertyData.ggdename}
          onChange={(e) =>
            setPropertyData({ ...propertyData, ggdename: e.target.value })
          }
        />
      </div>

      {/* Dropdown Inputs */}
      <DropdownInput
        label='Country'
        value={"Switzerland"}
        onChange={(value: string) =>
          setPropertyData({ ...propertyData, country: value })
        }
      />
      <DropdownInput
        label='Mandate'
        value={"Thesh Sritharan"}
        onChange={(value: string) =>
          setPropertyData({ ...propertyData, mandate: value })
        }
      />
      <DropdownInput
        label='Responsible Administrator'
        value={"Thesh Sritharan"}
        onChange={(value: string) =>
          setPropertyData({ ...propertyData, administrator: value })
        }
      />
    </>
  );
};

export default ListNewProperty;
