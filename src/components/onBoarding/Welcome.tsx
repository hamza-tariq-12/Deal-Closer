"use client";
import React, { useEffect, useRef, useState } from "react";
import Input from "@/common/Input";
import Address from "@/assests/location.svg";
import { fetchAddresses } from "@/lib/features/address/addressSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { fetchProperty, resetFoundData } from "@/lib/features/basicInfo/basicInfoSlice";
import { fetchMaddData,  resetBuildingData } from "@/lib/features/building/buildingSlice";
import dynamic from "next/dynamic";
const PropertyMap = dynamic(() => import("./PropertyMap"), { ssr: false });
import BuildingAndObjects from "./BuildingAndObjects";
import { useRouter } from "next/navigation";
import { createProperty, resetPropertyState } from "@/lib/features/propertyData/propertyDataSlice";
import Button from "@/common/Button";
import { useFormik } from "formik";
import * as Yup from "yup";
import Loader from "@/common/Loader";
import { toast } from "react-toastify";

interface Welcome {
  isbuttonShow?: boolean;
}

const Welcome = ({ isbuttonShow }: Welcome) => {
  const router = useRouter();
  const [addressInput, setAddressInput] = useState<string>("");
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const dispatch = useAppDispatch();
  const { addresses } = useAppSelector((state) => state.address);
  const { property, loading: basicInfoLoading } = useAppSelector((state) => state.basicInfo);
  const { building, formState } = useAppSelector((state) => state.building);

  const wrapperRef = useRef<HTMLDivElement>(null);

  // Validation Schema
  const validationSchema = Yup.object().shape({
    street: Yup.string().required("Property name is required"),
    postalCode: Yup.string().required("Postal code is required"),
    location: Yup.string().required("Location is required"),
  });

  const formik = useFormik({
    initialValues: {
      address: "",
      egrid: "",
      street: "",
      postalCode: "",
      location: "",
      country: "",
      mendate: "",
      administrator: "",
      lat: 0,
      long: 0,
      wkid: 0,
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await handleAddProperty(values);
      } catch (error) {
        toast.error(`${error} || Property operation failed`);
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Clean up on unmount
  useEffect(() => {
    return () => {
      dispatch(resetFoundData());
      dispatch(resetPropertyState());
      dispatch(resetBuildingData());
    };
  }, [dispatch]);

  // Handle click outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Debounce address search
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (addressInput.trim().length > 2) {
        dispatch(fetchAddresses(addressInput));
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [addressInput, dispatch]);

  const handleAddressSelect = (address: string, featureId: string, addressEGID: string) => {
    setAddressInput(address || addressEGID);
    setShowDropdown(false);
    dispatch(fetchProperty(featureId));
    dispatch(fetchMaddData(parseInt(featureId)));
  };

  const handleCancel = () => {
    setAddressInput("");
    formik.resetForm();
    dispatch(resetFoundData());
    dispatch(resetPropertyState());
    dispatch(resetBuildingData());
  };

  const handleAddProperty = async (values: typeof formik.values) => {
    if (!building) return;

    const {
      EGID,
      houseNumber,
      designation,
      yearOfConstruction,
      numberOfFloors,
      properties,
    } = building;

    const firstRental = formState.firstRentalDate || "";

    const floorData = properties.map((property) => {
      const {
        EWID,
        dwelling: {
          dwellingStatus,
          floor,
          kitchen,
          multipleFloor,
          noOfHabitableRooms,
          surfaceAreaOfDwelling,
          yearOfConstruction: dwellingYearOfConstruction,
          designation: dwellingDesignation,
          subcategory,
        },
      } = property;

      return {
        EWID,
        subcategory,
        dwelling: {
          yearOfConstruction: dwellingYearOfConstruction,
          noOfHabitableRooms: noOfHabitableRooms,
          floor,
          multipleFloor,
          kitchen,
          surfaceAreaOfDwelling,
          dwellingStatus,
          designation: dwellingDesignation,
          subcategory,
          recordModification: {
            createDate: "2003-05-03",
            updateDate: "2023-11-21",
          },
        },
      };
    });

    const propertyDataCreate = {
      address: values.street || "",
      lat: values.lat,
      long: values.long,
      wkid: values.wkid,
      egrid: values.egrid || "",
      street: values.street || "",
      postalCode: values.postalCode?.split("/")[0] || "",
      location: values.location || "",
      country: values.country,
      mendate: values.mendate,
      administrator: values.administrator,
      EGID,
      houseNumber,
      designation,
      yearOfConstruction: yearOfConstruction === "" ? null : yearOfConstruction,
      firstRental,
      numberOfFloors: numberOfFloors.toString(),
      units:floorData,
    };

    try {
      await dispatch(createProperty(propertyDataCreate)).unwrap();
      router.push("/property-units");
    } catch (error) {
      console.error("Failed to add property:", error);
    }
  };

  // Update formik values when property data changes
  useEffect(() => {
    if (property && property.FoundData) {
      formik.setValues({
        address: property.address,
        egrid: property.egrid ?? "",
        street: property.street ?? "",
        postalCode: property.postalCode?.split("/")[0] ?? "",
        location: property.location ?? "",
        country: property.country ?? "",
        mendate: property.mendate ?? "",
        administrator: property.administrator ?? "",
        lat: property.lat,
        long: property.long,
        wkid: property.wkid,
      });
      setIsInitialLoad(false);
    }
  }, [property]);

  const isLoading = basicInfoLoading;

  return (
    <div className='relative w-full text-foreground bg-background'>
      <div ref={wrapperRef}>
        <Input
          label='Address'
          icon={<Address />}
          type='text'
          placeholder='Enter your address'
          className={`${property.FoundData ? "my-6" : "mb-[320px]"}`}
          width='w-full'
          value={addressInput || formik.values.address}
          onFocus={() => setShowDropdown(true)}
          onChange={(e) => {
            setAddressInput(e.target.value);
            setShowDropdown(true);
          }}
        />
        <div className={`relative w-full ${property.FoundData ? "-my-6" : "-top-[320px]"}`}>
          {showDropdown && (
            <div className='absolute w-full bg-white border border-[#DFE5E8] rounded-md shadow p-2 max-h-60 overflow-y-auto z-10000'>
              {addresses.length > 0 ? (
                addresses.map((address) => (
                  <div
                    key={address.featureId}
                    className='p-2 hover:bg-gray-100 cursor-pointer'
                    onClick={() =>
                      handleAddressSelect(
                        address.label,
                        address.featureId,
                        address.strname_deinr || address.label
                      )
                    }
                  >
                    <span dangerouslySetInnerHTML={{ __html: address.label }} />
                  </div>
                ))
              ) : (
                !isLoading && <p className='text-sm text-gray-500 p-2'>No addresses found.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {isLoading && (
        <Loader className='absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50' />
      )}

      {property.FoundData && !isInitialLoad && (
        <div className='my-10'>
          <div className='grid md:grid-cols-2 grid-cols-1 gap-4 my-4'>
            <div className='p-5 border border-[#DFE5E8] rounded-[16px]'>
              <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full md:w-[500px] lg:w-[750px] max-w-full'>
                <Input
                  label='EGRID'
                  type='text'
                  placeholder=''
                  width='w-full lg:max-w-[400px]'
                  className='mt-4'
                  value={formik.values.egrid}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  name='egrid'
                />
                <Input
                  label='Property name'
                  type='text'
                  placeholder=''
                  className='mt-4'
                  width='w-full lg:max-w-[400px]'
                  value={formik.values.street}
                  required
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  errorMessage={formik.errors.street}
                  name='street'
                />
                <Input
                  label='Postal code'
                  type='text'
                  placeholder=''
                  width='w-full lg:max-w-[400px]'
                  value={formik.values.postalCode}
                  required
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  errorMessage={formik.errors.postalCode}
                  name='postalCode'
                />
                <Input
                  label='Location'
                  type='text'
                  placeholder=''
                  width='w-full lg:max-w-[400px]'
                  required
                  value={formik.values.location}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  errorMessage={formik.errors.location}
                  name='location'
                />
              </div>
              <Input
                label='Country'
                type='text'
                placeholder='Enter your address'
                className='mt-6'
                width='w-full'
                value={formik.values.country}
                name='country'
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <Input
                label='Mandate'
                type='text'
                placeholder='Enter your address'
                className='mt-6'
                width='w-full'
                value={formik.values.mendate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                name='mendate'
              />
              <Input
                label='Responsible Administrator'
                type='text'
                placeholder='Enter your address'
                className='mt-6'
                width='w-full'
                value={formik.values.administrator}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                name='administrator'
              />
            </div>
            <div className='w-full border border-[#DFE5E8] rounded-[16px]'>
              {formik.values?.lat && formik.values?.long && formik.values?.wkid && (
                <PropertyMap
                  lat={formik.values.lat}
                  long={formik.values.long}
                  wkid={formik.values.wkid}
                />
              )}
            </div>
          </div>
          <BuildingAndObjects />
          {isbuttonShow && (
            <div className='flex justify-end gap-2 mt-4'>
              <Button
                typeStyle='type2'
                width='w-[180px]'
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                width='w-[180px]'
                onClick={() => formik.handleSubmit()}
                disabled={!(formik.isValid && formik.dirty)}
              >
                Add
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Welcome;