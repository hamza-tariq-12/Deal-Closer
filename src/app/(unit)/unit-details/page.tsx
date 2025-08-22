/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { Suspense, useEffect, useState } from "react";
import Header from "@/components/Dashboard/Header";
import AssignedPropertyImages from "@/components/PropertyUnits/AssignedPropertyImages";
import Button from "@/common/Button";
import { GoPencil } from "react-icons/go";
// import Archieve from "@/assests/proptyunits/archieve2.svg";
import LocationProperty from "@/components/PropertyUnits/LocationProperty";
import PropertyGroup from "@/components/PropertyUnits/PropertyGroup";
import Heading from "@/components/PropertyUnits/Heading";
import StackedBarChart from "@/components/PropertyUnits/StackedBarChart";
import BasicProperty from "@/assests/proptyunits/basicProperty.svg";
import Financial from "@/assests/proptyunits/financial.svg";
import Structual from "@/assests/proptyunits/structual.svg";
import Service from "@/assests/proptyunits/service.svg";
import { useSearchParams } from "next/navigation";
import Loader from "@/common/Loader";
// import Modal from "@/common/Modal";
// import Input from "@/common/Input";
// import DragAndDrop from "@/components/onBoarding/DragAndDrop";
import { UploadedFile } from "@/components/Tenants/AddTenant";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { getUnitDetail, updateUnit } from "@/lib/features/units/propertUnits";
import { useFormik } from "formik";
import * as Yup from "yup";
import { uploadMultipleFiles } from "@/lib/features/fileUpload/fileUploadSlice";
import UnitModal from "@/components/unit/unitModal";

// Dynamic data based on unit information
const getRentalData = (unit: any) => [
  {
    label: "Current Actual Rental Income",
    value: unit?.finacialData?.currentRentalIncome || "$0 USD",
    borderColor: "#121415",
  },
  {
    label: "Target Monthly Rental Income",
    value: unit?.finacialData?.monthlyRentalIncome || "$0 USD",
    borderColor: "#5472FF",
  },
  {
    label: "Annual Maintenance Cost",
    value: unit?.finacialData?.annualRentalIncome || "$0 USD",
    borderColor: "#FF453A",
  },
];

const getServiceProvider = (unit: any) => [
  { propertyName: "Ace Maintenance:", propertyValue: unit?.serviceProvider?.aceMaintenance || "Not specified" },
  { propertyName: "Superior Plumbing:", propertyValue: unit?.serviceProvider?.superiorPlumbing || "Not specified" },
  { propertyName: "Lift-Tech:", propertyValue: unit?.serviceProvider?.liftTech || "Not specified" },
];

const getMaintenanceValidation = (unit: any) => [
  { propertyName: "Last Renovation:", propertyValue: unit?.maintenance?.lastRenovation || "Not specified" },
  { propertyName: "Planned Renovation:", propertyValue: unit?.maintenance?.plannedRenovation || "Not specified" },
  { propertyName: "Market Value:", propertyValue: unit?.maintenance?.marketValue || "Not specified" },
];

const getValuationHistory = (unit: any) => {
  if (!unit?.valuationHistory || unit.valuationHistory.length === 0) {
    return [{ propertyName: "No data available", propertyValue: "" }];
  }
  return unit.valuationHistory.map((item: any) => ({
    propertyName: `${item.year}:`,
    propertyValue: `${item.value} ${item.currency}`,
  }));
};

const getMaintenanceHistory = (unit: any) => {
  if (!unit?.maintenanceHistory || unit.maintenanceHistory.length === 0) {
    return [{ propertyName: "No data available", propertyValue: "" }];
  }
  return unit.maintenanceHistory.map((item: any) => ({
    propertyName: `${item.year}:`,
    propertyValue: item.description,
  }));
};

// const unitData: UnitData[] = [
//   {
//     unitType: "Studio",
//     Floor: "5",
//     Area: "75m²",
//     Rooms: "2",
//   },
// ];
const data = {
  "PRODUCT A": [48000, 50000, 52000, 54000, 56000],
  "PRODUCT B": [2000, 3000, 3000, 4000, 4000],
  "PRODUCT C": [2000, 2000, 2000, 3000, 3000],
};
interface UnitFormValues {
  subcategory: string;
  rooms: string;
  floor: string;
  designation: string;
  area: string;
  ewid: string;
  imagesUrl: string[];
  serviceProvider: {
    aceMaintenance: string;
    superiorPlumbing: string;
    liftTech: string;
  };
  finacialData: {
    currentRentalIncome: string;
    monthlyRentalIncome: string;
    annualRentalIncome: string;
  };
  maintenance: {
    lastRenovation: string;
    plannedRenovation: string;
    marketValue: string;
  };
  valuationHistory: Array<{
    year: string;
    value: string;
    currency: string;
  }>;
  maintenanceHistory: Array<{
    year: string;
    description: string;
  }>;
}
const UnitDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const { unit } = useAppSelector((state) => state.unit);
  console.log("unit", unit);
  const searchParams = useSearchParams();
  const unitId = searchParams?.get("id");
  console.log("unitId", unitId);
  const unitData = {
    title: (unit && unit?.property?.address) || "",
    location:
      `${unit?.property?.location}, ${unit?.property?.postalCode}, ${unit?.property?.country}` ||
      "",
    beds: 2,
    baths: 1,
    area: `${unit?.dwelling?.surfaceAreaOfDwelling}m²` || "",
  };
  const basicInfo = [
    {
      propertyName: "Unit Label:",
      propertyValue: `${unit?.dwelling?.subcategory}`,
    },
    { propertyName: "Unit Type:", propertyValue: "Bedroom" },
    {
      propertyName: "Floor Number:",
      propertyValue: `${unit?.dwelling?.multipleFloor}`,
    },
    {
      propertyName: "Area (sq.ft):",
      propertyValue: `${unit?.dwelling?.surfaceAreaOfDwelling}`,
    },
    {
      propertyName: "Number of Room:",
      propertyValue: `${unit?.dwelling?.noOfHabitableRooms}`,
    },
    { propertyName: "Condition:", propertyValue: "Excellent" },
  ];
  const legalContract = [
    { propertyName: "Occupency Status:", propertyValue: `${unit?.status}` },
    {
      propertyName: "Tenant:",
      propertyValue: unit?.tenant?.name ? unit.tenant.name : "None",
    },
  ];
  const existedfiles = unit?.tenant?.filesUrls ?? [];

  const legalContractFiles = existedfiles.map((url: any, index: any) => ({
    id: `${index}`,
    fileName: decodeURIComponent(
      (url.split("/").pop() || "").split("_").slice(1).join("_")
    ),
    url,
  }));

  const validationSchema = Yup.object().shape({
    subcategory: Yup.string().required("Subcategory is required"),
    rooms: Yup.string().required("Number of rooms is required"),
    floor: Yup.string().required("Number of floor is required"),
  });
  const formik = useFormik<UnitFormValues>({
    initialValues: {
      subcategory: "",
      rooms: "",
      floor: "",
      designation: "",
      area: "",
      ewid: "",
      imagesUrl: [],
      serviceProvider: {
        aceMaintenance: "",
        superiorPlumbing: "",
        liftTech: "",
      },
      finacialData: {
        currentRentalIncome: "",
        monthlyRentalIncome: "",
        annualRentalIncome: "",
      },
      maintenance: {
        lastRenovation: "",
        plannedRenovation: "",
        marketValue: "",
      },
      valuationHistory: [],
      maintenanceHistory: [],
    },
    validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      try {
        console.log("values", values);
        handleUpdateUnit(values);
      } catch (error) {
        console.error("Update Unit Detail failed:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });
  const handleSubmitFiles = async () => {
    const newFiles = files.filter((f) => f.file instanceof File);
    if (newFiles.length === 0) return [];
    const formData = new FormData();
    newFiles.forEach((fileObj) => {
      formData.append("files", fileObj.file);
    });
    try {
      const result = await dispatch(uploadMultipleFiles(formData));
      if (uploadMultipleFiles.rejected.match(result)) {
        console.error("Error uploading files:", result.payload);
        // alert("Failed to upload files");
        return [];
      }
      return result.payload;
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload files");
      return [];
    }
  };

  const handleUpdateUnit = async (values: typeof formik.values) => {
    try {
      const handleSubmitFilesResponse = await handleSubmitFiles();
      console.log("handleSubmitFilesResponse", handleSubmitFilesResponse);
      console.log("values", values);

      if (!unit || !unit.dwelling || !unit.property) {
        console.error("Missing required unit data");
        return;
      }

      const updateUnitDetail = {
        unitID: unit.unitID,
        propertyID: unit.propertyID,
        EWID: String(values.ewid),
        subcategory: values.subcategory,
        imagesUrl: [...values.imagesUrl, ...handleSubmitFilesResponse],
        dwelling: {
          ...unit.dwelling,
          surfaceAreaOfDwelling: values.area,
          noOfHabitableRooms: values.rooms,
          multipleFloor: values.floor,
          subcategory: values.subcategory,
          designation: values.designation,
        },
        serviceProvider: values.serviceProvider,
        finacialData: values.finacialData,
        maintenance: values.maintenance,
        valuationHistory: values.valuationHistory,
        maintenanceHistory: values.maintenanceHistory,
      };

      console.log("updateUnitDetail", updateUnitDetail);

      const res = await dispatch(updateUnit(updateUnitDetail)).unwrap();
      console.log("res", res);

      // ✅ Fetch latest unit details after successful update
      if (unitId) {
        dispatch(getUnitDetail(unitId));
      }

      setIsModalOpen(false);
      setFiles([]);
    } catch (error) {
      console.error("Update failed:", error);
      // Optionally: show toast or form error
    }
  };

  useEffect(() => {
    if (unit) {
      formik.setValues({
        area: unit?.dwelling?.surfaceAreaOfDwelling,
        designation: unit?.dwelling?.designation ?? "",
        ewid: unit?.EWID ?? "",
        floor: unit?.dwelling?.multipleFloor,
        rooms: unit?.dwelling?.noOfHabitableRooms,
        subcategory: unit?.subcategory,
        imagesUrl: unit?.imagesUrl,
        serviceProvider: unit?.serviceProvider || {
          aceMaintenance: "",
          superiorPlumbing: "",
          liftTech: "",
        },
        finacialData: unit?.finacialData || {
          currentRentalIncome: "",
          monthlyRentalIncome: "",
          annualRentalIncome: "",
        },
        maintenance: unit?.maintenance || {
          lastRenovation: "",
          plannedRenovation: "",
          marketValue: "",
        },
        valuationHistory: unit?.valuationHistory || [],
        maintenanceHistory: unit?.maintenanceHistory || [],
      });
      if (unit?.imagesUrl?.length) {
        const imageFiles = unit.imagesUrl.map((url, index) => ({
          id: `${index}`,
          file: {} as File, // placeholder (not used in update UI)
          url,
        }));
        setFiles(imageFiles);
      }
    }
  }, [isModalOpen, unit]);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (unitId) {
      dispatch(getUnitDetail(unitId));
    }
  }, [unitId, dispatch]);
  
  // Debug: Log unit images
  console.log("Unit images:", unit?.imagesUrl);
  
  return (
    <div className="w-full h-full p-4">
      <Header
        heading="Unit Details"
        subHeading="Here you can see details of your selected unit."
        backbutton={true}
      />

      {/* Display unit images dynamically */}
      {unit?.imagesUrl && unit.imagesUrl.length > 0 ? (
        <AssignedPropertyImages images={unit.imagesUrl} />
      ) : (
        <div className="w-full rounded-[16px] border border-[#DFE5E8] p-[24px] mt-4 mb-4">
          <div className="flex items-center justify-center h-[200px] bg-gray-50 rounded-[12px]">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">📷</div>
              <p className="text-sm">No unit images available</p>
              <p className="text-xs mt-1">Images will appear here when uploaded</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-4">
        {/* Left column: Edit button + content */}
        <div className="w-full">
          <Button
            typeStyle="type3"
            width="w-full"
            onClick={() => setIsModalOpen(true)}
          >
            <GoPencil size={28} color="#0016B2" /> Edit Unit
          </Button>
        </div>

        {/* Right column: Archive button */}
        {/* <div className='w-full md:w-[calc(50%-0.5rem)]'>
          <Button typeStyle='type6' width='w-full'>
            <Archieve /> Mark Unit As Archived
          </Button>
        </div> */}
      </div>
      <div className="flex flex-wrap gap-4">
        <div className="w-full md:w-[calc(50%-0.5rem)]">
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <LocationProperty
              area={unitData.area}
              baths={unitData.baths}
              beds={unitData.beds}
              location={unitData.location}
              title={unitData.title}
            />
          </div>
          <PropertyGroup
            title="Basic Unit Details"
            icon={<BasicProperty />}
            items={basicInfo}
          />
          <PropertyGroup
            title="Rental Info"
            icon={<Structual />}
            items={legalContract}
            files={legalContractFiles}
          />
          <PropertyGroup
            title="Service Provider"
            icon={<Service />}
            items={getServiceProvider(unit)}
          />{" "}
        </div>
        <div className="w-full md:w-[calc(50%-0.5rem)]">
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <Heading name="Financial Data" icon={<Financial />} />
            <div className="pt-4">
              <div className="h-px bg-[#DFE5E8] w-full" />
            </div>
            <div className="flex mt-4 pt-3 pr-4 pb-3 pl-4 gap-[10px] rounded-[12px] bg-[#FBFCFD] border border-[#DFE5E8]">
              {getRentalData(unit).map((item: any, index: number) => (
                <div key={index} className="flex-1 flex gap-2 items-start mt-4">
                  <div
                    className="w-[5px] h-[50px] rounded-full mt-[2px]"
                    style={{ backgroundColor: item.borderColor }}
                  ></div>
                  <div>
                    <p className="font-medium text-xs">{item.label}</p>
                    <h1 className="font-bold text-base">{item.value}</h1>
                  </div>
                </div>
              ))}
            </div>

            <StackedBarChart rawSeries={data} baseValue={40000} />
          </div>
          <PropertyGroup
            title="Maintenance & Validation"
            icon={<Service />}
            items={getMaintenanceValidation(unit)}
          />{" "}
          <PropertyGroup
            title="Valuation History"
            icon={<BasicProperty />}
            items={getValuationHistory(unit)}
          />
          <PropertyGroup
            title="Maintenance History"
            icon={<Service />}
            items={getMaintenanceHistory(unit)}
          />
        </div>
      </div>
      <UnitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        unit={unit}
        onSubmit={handleUpdateUnit} // ✅ Pass your handler
        files={files}
        setFiles={setFiles}
      />

      {/* <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        heading='Edit Unit Details'
        subHeading='Here you can edit details of your selected unit.'
        icon={<GoPencil size={28} color='#ffff' />}
      >
        <Input
          label='Subcategory'
          type='text'
          placeholder='Select the Subcategory'
          className='mb-2'
          width='w-full'
          required
          value={formik.values.subcategory}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errorMessage={formik.errors.subcategory}
          name='subcategory'
        />
        <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 '>
          <Input
            label='Number of Rooms'
            type='text'
            placeholder=' Enter Number of Rooms'
            width='w-full lg:max-w-[400px]'
            className='mt-2'
            required
            value={formik.values.rooms}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errorMessage={formik.errors.rooms}
            name='rooms'
          />
          <Input
            label='Floor'
            type='text'
            placeholder='Enter Floor'
            width='w-full lg:max-w-[400px]'
            className='mt-2'
            required
            value={formik.values.floor}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errorMessage={formik.errors.floor}
            name='floor'
          />
          <Input
            label='Designation'
            type='text'
            placeholder='Enter Designation'
            width='w-full lg:max-w-[400px]'
            className='mt-2'
            value={formik.values.designation}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            name='designation'
          />
          <Input
            label='Area'
            type='text'
            placeholder='Enter Area'
            className='mt-2'
            width='w-full'
            name='area'
            value={formik.values.area}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <Input
            label='EWID'
            type='text'
            placeholder='Enter EWID'
            className='mt-2'
            width='w-full'
            value={formik.values.ewid}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            name='ewid'
          />
        </div>
        <p className='block mt-2 font-medium text-sm'>Unit images</p>
        <DragAndDrop
          files={files}
          setFiles={setFiles}
          showDel={true}
          isImagesUpload={true}
        />
        <div className='flex justify-end gap-4 mt-4'>
          <Button
            typeStyle='type2'
            height='h-[44px]'
            onClick={() => setIsModalOpen(false)}
          >
            Close
          </Button>
          <Button
            height='h-[44px]'
            onClick={() => formik.handleSubmit()}
            disabled={!formik.isValid || formik.isSubmitting}
          >
            Update Unit
          </Button>
        </div>
      </Modal> */}
    </div>
  );
};

const UnitDetailPage = () => {
  return (
    <Suspense
      fallback={
        <Loader className="absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50" />
      }
    >
      <UnitDetails />
    </Suspense>
  );
};

export default UnitDetailPage;
