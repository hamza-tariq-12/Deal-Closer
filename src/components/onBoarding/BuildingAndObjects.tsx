"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import Input from "@/common/Input";
import { Plus, Minus } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import RentalForm from "./RentalPropertyForm";
import {
  initializeFormData,
  updateBuilding,
  addProperty,
  updateFirstRentalDate,
} from "@/lib/features/building/buildingSlice";
import { BuildingFormValues } from "@/types/propertyTypes";
import { useFormik } from "formik";
import * as Yup from "yup";

// Validation Schema
const buildingValidationSchema = Yup.object().shape({
  EGID: Yup.string().nullable(),
  street: Yup.string().required("Street is required"),
  houseNumber: Yup.string().required("House number is required"),
  designation: Yup.string().required("Designation is required"),
  yearOfConstruction: Yup.string().nullable(),
  numberOfFloors: Yup.number()
    .required("Number of floors is required")
    .min(0, "Must be at least 0"),
  firstRentalDate: Yup.date().nullable(),
});

const BuildingAndObjects: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, building, loading, error, formState } = useAppSelector(
    (state) => state.building
  );

  // Initialize formik with building data
  const formik = useFormik({
    initialValues: {
      EGID: building?.EGID || "",
      street: building?.street || "",
      houseNumber: building?.houseNumber || "",
      designation: building?.designation || "",
      yearOfConstruction: building?.yearOfConstruction || "",
      numberOfFloors: building?.numberOfFloors || "0",
      firstRentalDate: formState.firstRentalDate
        ? new Date(formState.firstRentalDate)
        : null,
    },
    validationSchema: buildingValidationSchema,
    enableReinitialize: true,
    onSubmit: () => {}, // Not needed as we're using Redux for state management
  });

  // Initialize form data when API data is loaded
  useEffect(() => {
    if (data && data.length > 0) {
      dispatch(initializeFormData(data[0]));
    }
  }, [data, dispatch]);

  const handleInputChange =
    (field: keyof BuildingFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (building) {
        const rawValue = e.target.value;
        const value =
          (field === "yearOfConstruction" || field === "EGID") &&
          rawValue.trim() === ""
            ? null
            : rawValue;

        const updated = {
          ...building,
          [field]: value,
          designation:
            field === "street" || field === "houseNumber"
              ? `${field === "street" ? rawValue : building.street} ${
                  field === "houseNumber" ? rawValue : building.houseNumber
                }`
              : building.designation,
        };

        dispatch(updateBuilding(updated));
      }

      // Update Formik's state
      formik.setFieldValue(field, e.target.value);
    };

  const handleDateChange = (date: Date | null) => {
    dispatch(updateFirstRentalDate(date ? date.toISOString() : null));
    formik.setFieldValue("firstRentalDate", date);
  };

  const handleIncrement = () => {
    if (building) {
      const newValue = (parseInt(building.numberOfFloors) + 1).toString();
      dispatch(
        updateBuilding({
          ...building,
          numberOfFloors: newValue,
        })
      );
      formik.setFieldValue("numberOfFloors", newValue);
    }
  };

  const handleDecrement = () => {
    if (building) {
      const newValue = Math.max(
        parseInt(building.numberOfFloors) - 1,
        0
      ).toString();
      dispatch(
        updateBuilding({
          ...building,
          numberOfFloors: newValue,
        })
      );
      formik.setFieldValue("numberOfFloors", newValue);
    }
  };

  const handleAddProperty = () => {
    if (building) {
      const newProperty = {
        id: crypto.randomUUID(),
        EWID: "",
        dwelling: {
          administrativeDwellingNo: "",
          yearOfConstruction: "",
          noOfHabitableRooms: "0",
          floor: "0",
          multipleFloor: "0",
          kitchen: "0",
          surfaceAreaOfDwelling: "",
          dwellingStatus: "",
          subcategory: "Apartment",
          designation: "",
        },
      };
      dispatch(addProperty(newProperty));
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!building) return <div>No building data available</div>;

  return (
    <div className='p-8 border border-gray-200 rounded-[16px]'>
      <div className='font-bold text-xl mb-4'>Buildings and objects</div>

      <div className='shadow border border-gray-200 rounded-[16px] mb-4 overflow-hidden'>
        <div className='overflow-auto w-full'>
          <div className='min-w-fit w-full'>
            <div className='font-bold text-lg text-blue-500 flex justify-between items-center h-[64px] gap-[12px] p-[24px] bg-gradient-to-r from-[#F2F2F2] to-[#e7dede] rounded-tl-lg rounded-tr-lg'>
              <div>
                {building.street} {building.houseNumber}
              </div>
            </div>

            <div className='flex m-4 gap-2'>
              <Input
                label='EGID'
                type='text'
                value={building.EGID || ""}
                onChange={handleInputChange("EGID")}
                width='w-full max-w-[150px] min-w-[80px] '
                className='mb-4'
              />
              <Input
                label='Street'
                type='text'
                value={building.street || ""}
                onChange={handleInputChange("street")}
                width='w-full max-w-[200px]  min-w-[80px]'
                className='mb-4'
                required
                errorMessage={formik.errors.street}
                onBlur={formik.handleBlur}
                name='street'
              />
              <Input
                label='House number'
                type='text'
                value={building.houseNumber || ""}
                onChange={handleInputChange("houseNumber")}
                width='w-full max-w-[150px]  min-w-[80px]'
                className='mb-4'
                required
                errorMessage={formik.errors.houseNumber}
                onBlur={formik.handleBlur}
                name='houseNumber'
              />
              <Input
                label='Designation'
                type='text'
                value={building.designation || ""}
                onChange={handleInputChange("designation")}
                width='w-full max-w-[200px]  min-w-[80px]'
                className='mb-4'
                required
                errorMessage={formik.errors.designation}
                onBlur={formik.handleBlur}
                name='designation'
              />
              <Input
                label='Year of construction'
                type='text'
                value={building?.yearOfConstruction ?? ""}
                onChange={handleInputChange("yearOfConstruction")}
                width='w-full max-w-[150px]  min-w-[80px]'
                className='mb-4'
              />
              <div className=' max-w-[250px] min-w-[150px] mb-4'>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  First rental
                </label>
                <DatePicker
                  selected={formik.values.firstRentalDate}
                  onChange={handleDateChange}
                  placeholderText='Select date'
                  dateFormat='yyyy-MM-dd'
                  className='w-full h-[44px] px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  wrapperClassName='w-full'
                  required
                  onBlur={() => formik.setFieldTouched("firstRentalDate", true)}
                  name='firstRentalDate'
                />
                {formik.touched.firstRentalDate &&
                  formik.errors.firstRentalDate && (
                    <div className='text-red-500 text-xs mt-1'>
                      {formik.errors.firstRentalDate}
                    </div>
                  )}
              </div>

              <div>
                <label htmlFor=''>Number of floors</label>
                <div className='relative w-[150px]   mb-4 items-center h-[44px]'>
                  <button
                    type='button'
                    className='h-[44px] absolute left-0 top-1/2 -translate-y-1/2 px-3 py-2 text-white bg-blue-500 rounded-l-md hover:bg-blue-600'
                    onClick={handleDecrement}
                  >
                    <Minus size={18} />
                  </button>
                  <input
                    type='number'
                    className='w-full h-[44px] text-center px-10 py-2 border border-gray-300 rounded-md [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield'
                    value={building.numberOfFloors}
                    onChange={(e) => {
                      handleInputChange("numberOfFloors")(e as any);
                      formik.handleChange(e);
                    }}
                    onBlur={formik.handleBlur}
                    name='numberOfFloors'
                  />
                  {formik.touched.numberOfFloors &&
                    formik.errors.numberOfFloors && (
                      <div className='text-red-500 text-xs mt-1'>
                        {formik.errors.numberOfFloors}
                      </div>
                    )}
                  <button
                    type='button'
                    className='absolute h-[44px] right-0 top-1/2 -translate-y-1/2 px-3 py-2 text-white bg-blue-500 rounded-r-md hover:bg-blue-600'
                    onClick={handleIncrement}
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>

            <RentalForm
              buildingId={building.id}
              properties={building.properties}
            />

            <button
              type='button'
              className='flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-600 m-8'
              onClick={handleAddProperty}
            >
              <Plus size={18} />
              Add rental property
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildingAndObjects;
