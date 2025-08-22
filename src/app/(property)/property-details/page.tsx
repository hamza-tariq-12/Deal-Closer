"use client";
import Button from "@/common/Button";
import Header from "@/components/Dashboard/Header";
import Heading from "@/components/PropertyUnits/Heading";
import LocationProperty from "@/components/PropertyUnits/LocationProperty";
import React, { Suspense, useEffect, useState } from "react";
import BasicProperty from "@/assests/proptyunits/basicProperty.svg";
import Service from "@/assests/proptyunits/service.svg";
import Structual from "@/assests/proptyunits/structual.svg";
import Legal from "@/assests/proptyunits/legal.svg";
import Financial from "@/assests/proptyunits/financial.svg";
import Units from "@/assests/proptyunits/units.svg";
// import Archieve from "@/assests/proptyunits/archieve2.svg";
import { GoPencil } from "react-icons/go";
import PropertyGroup from "@/components/PropertyUnits/PropertyGroup";
import StackedBarChart from "@/components/PropertyUnits/StackedBarChart";
import DataTable from "@/components/PropertyUnits/DataTable";
import {
  getPropertyById,
  updateProperty,
} from "@/lib/features/propertyData/propertyDataSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { useSearchParams } from "next/navigation";
import { UnitData } from "@/types/tenants";
import AssignedPropertyImages from "@/components/PropertyUnits/AssignedPropertyImages";
import Loader from "@/common/Loader";
import { UploadedFile } from "@/components/Tenants/AddTenant";
import { uploadMultipleFiles } from "@/lib/features/fileUpload/fileUploadSlice";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addAndUpdateProperty } from "@/types/propertyTypes";
import PropertyModal from "@/components/property/PropertyModal";
import UnitModal from "@/components/unit/unitModal";
import { addUnit } from "@/lib/features/units/propertUnits";


const data = {
  "PRODUCT A": [48000, 50000, 52000, 54000, 56000],
  "PRODUCT B": [2000, 3000, 3000, 4000, 4000],
  "PRODUCT C": [2000, 2000, 2000, 3000, 3000],
  // Add more products if needed
};

const legalInfoFiles = [
  {
    fileName: "Ownership_Stucture1.pdf",
    url: "https://example.com/lease_agreement.pdf",
  },
  {
    fileName: "Ownership_Stucture2.pdf",
    url: "https://example.com/lease_agreement.pdf",
  },
];
const rentalData = [
  {
    label: "Current Actual Rental Income",
    value: "$85,000 USD",
    borderColor: "#121415",
  },
  {
    label: "Target Monthly Rental Income",
    value: "$1,25,000 USD",
    borderColor: "#5472FF",
  },
  {
    label: "Annual Maintenance Cost",
    value: "$25,000 USD",
    borderColor: "#FF453A",
  },
];
const propertyDetailData = [
  {
    label: "Rented:",
    value: "12/15",
    borderColor: "#121415",
  },
  {
    label: "Vacant:",
    value: "3",
    borderColor: "#5472FF",
  },
  {
    label: "Vacant:",
    value: "OK",
    borderColor: "#7F56F8",
  },
  {
    label: "Gross Rent:",
    value: "CHF 148,000",
    borderColor: "#FF453A",
  },
];
interface UnitFormValues {
  propertyID: string;
  subcategory: string;
  rooms: string;
  floor: string;
  designation: string;
  area: string;
  ewid: string;
  imagesUrl: string[];
}
const PropertyDetail = () => {
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [isUnitModalOpen, setIsUnitModalOpen] = useState(false);
  const searchParams = useSearchParams();
  const propertyID = searchParams?.get("id");
  const dispatch = useAppDispatch();
  const [propertyFiles, setPropertyFiles] = useState<UploadedFile[]>([]);
  const [unitFiles, setUnitFiles] = useState<UploadedFile[]>([]);
  const { selectedProperty } = useAppSelector((state) => state.propertyData);
  const propertyValidationSchema = Yup.object().shape({
    street: Yup.string().required("Property name is required"),
    postalCode: Yup.string().required("Postal code is required"),
    location: Yup.string().required("Location is required"),
  });
  const propertyFormik = useFormik<addAndUpdateProperty>({
    initialValues: {
      imagesUrl: [],
      address: "",
      lat: 0,
      long: 0,
      wkid: 0,
      egrid: "",
      street: "",
      postalCode: "",
      location: "",
      country: "",
      mendate: "",
      administrator: "",
      EGID: "",
      houseNumber: "",
      designation: "",
      yearOfConstruction: "",
      firstRental: "",
      numberOfFloors: "",
    },
    validationSchema: propertyValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await handleUpdateProperty(values);
      } catch (error) {
        console.error("Property operation failed:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });
  useEffect(() => {
    const property = selectedProperty?.property;
    if (property) {
      propertyFormik.setValues({
        imagesUrl: property.imagesUrl,
        address: property.address,
        egrid: property.egrid,
        street: property.street,
        postalCode: property.postalCode?.split("/")[0],
        location: property.location,
        country: property.country,
        mendate: property.mendate,
        administrator: property.administrator,
        lat: property.lat,
        long: property.long,
        wkid: property.wkid,
        EGID: property.EGID,
        houseNumber: property.houseNumber,
        designation: property.designation,
        yearOfConstruction: property.yearOfConstruction,
        firstRental: property.firstRental,
        numberOfFloors: property.numberOfFloors,
      });
      if (property.imagesUrl?.length) {
        const imageFiles = property.imagesUrl.map((url, index) => ({
          id: `${index}`,
          file: {} as File, // placeholder (not used in update UI)
          url,
        }));
        setPropertyFiles(imageFiles);
      }
    }
  }, [isPropertyModalOpen, selectedProperty]);

  const handleSubmitFiles = async (propertyFiles: UploadedFile[]) => {
    const newFiles = propertyFiles.filter((f) => f.file instanceof File);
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

  const handleUpdateProperty = async (values: typeof propertyFormik.values) => {
    const handleSubmitFilesResponse = await handleSubmitFiles(propertyFiles);
    console.log("handleSubmitFilesResponse", handleSubmitFilesResponse);
    console.log("values.imagesUrl", ...(values.imagesUrl ?? []));
    const propertyDataCreate = {
      imagesUrl: [...(values.imagesUrl ?? []), ...handleSubmitFilesResponse],
      address: values.street,
      lat: values.lat,
      long: values.long,
      wkid: values.wkid,
      egrid: values.egrid,
      street: values.street,
      postalCode: values.postalCode?.split("/")[0],
      location: values.location,
      country: values.country,
      mendate: values.mendate,
      administrator: values.administrator,
      EGID: values.EGID,
      houseNumber: values.houseNumber,
      designation: values.designation,
      yearOfConstruction: values.yearOfConstruction || null,
      firstRental: values.firstRental,
      numberOfFloors: values.numberOfFloors,
      service: values.service,
      structural: values.structural,
      condition: values.condition,
      legalContract: values.legalContract,
    };
    console.log("propertyDataCreate", propertyDataCreate);
    try {
      await dispatch(
        updateProperty({ id: propertyID ?? null, data: propertyDataCreate })
      ).unwrap();
      if (propertyID) {
        await dispatch(getPropertyById(propertyID));
      }
      setIsPropertyModalOpen(false);
      setPropertyFiles([]);
    } catch (error) {
      console.error("Failed to add property:", error);
    }
  };
  const unitValidationSchema = Yup.object().shape({
    subcategory: Yup.string().required("Subcategory is required"),
    rooms: Yup.string().required("Number of rooms is required"),
    floor: Yup.string().required("Number of floor is required"),
  });
  useFormik<UnitFormValues>({
    initialValues: {
      subcategory: "",
      rooms: "",
      floor: "",
      designation: "",
      area: "",
      ewid: "",
      imagesUrl: [],
      propertyID: "",
    },
    validationSchema: unitValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      try {
        console.log("values", values);
        handleAddUnit(values);
      } catch (error) {
        console.error("Update Unit Detail failed:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleAddUnit = async (values: UnitFormValues) => {
    try {
      const handleSubmitFilesResponse = await handleSubmitFiles(unitFiles);
      const addUnitDetail = {
        propertyID: propertyID || "",
        EWID: String(values.ewid),
        subcategory: values.subcategory,
        imagesUrl: [...handleSubmitFilesResponse],
        dwelling: {
          surfaceAreaOfDwelling: values.area,
          noOfHabitableRooms: values.rooms,
          multipleFloor: values.floor,
          subcategory: values.subcategory,
          designation: values.designation,
        },
      };
      console.log("addUnitDetail", addUnitDetail);
      await dispatch(addUnit(addUnitDetail)).unwrap();

      if (propertyID) {
        await dispatch(getPropertyById(propertyID));
      }

      setIsUnitModalOpen(false);
      setUnitFiles([]);
    } catch (error) {
      console.error("Failed to add unit:", error);
    }
  };

  const propertyDetails = {
    title: selectedProperty?.property?.street || "",
    location: `${selectedProperty?.property?.street || ""}, ${
      selectedProperty?.property?.postalCode || ""
    }, ${selectedProperty?.property?.location || ""}`,
    beds: 2,
    baths: 3,
    area: "24m",
  };
  const basicProperty = [
    {
      propertyName: "Property Name:",
      propertyValue: `${selectedProperty?.property?.street}` || "",
    },
    {
      propertyName: "Property Type:",
      propertyValue: "Residential",
    },
    { propertyName: "Owner Name:", propertyValue: "The Soth" },
    { propertyName: "Owner Type:", propertyValue: "Private" },
    { propertyName: "Mandate Type:", propertyValue: "Partial" },
    {
      propertyName: "Assigned Property Manager:",
      propertyValue: `${selectedProperty?.property?.administrator}` || "N/A",
    },

    {
      propertyName: "Street:",
      propertyValue: `${selectedProperty?.property?.street}` || "N/A",
    },
    {
      propertyName: "City:",
      propertyValue: `${selectedProperty?.property?.location}` || "N/A",
    },
    {
      propertyName: "Zip:",
      propertyValue: `${selectedProperty?.property?.postalCode}` || "",
    },
    {
      propertyName: "Property Address:",
      propertyValue: `${selectedProperty?.property?.address}` || "",
    },
  ];

  const serviceMaintenance = [
  { propertyName: "Service Contracts:", propertyValue: `${selectedProperty?.property?.service?.serviceContract}` || "N/A", },
  { propertyName: "Maintenance Frequency:", propertyValue: `${selectedProperty?.property?.service?.maintenance}` || "N/A",},
  { propertyName: "Service Provider:", propertyValue: `${selectedProperty?.property?.service?.serviceProvider}` || "N/A",},
];
  const conditionAndPlanning = [
    {
      propertyName: "Building Condition:",
      propertyValue: `${selectedProperty?.property?.condition?.buildingCondition}` || "N/A",
    },
    {
      propertyName: "Last Inspection Date:",
      propertyValue: `${selectedProperty?.property?.condition?.lastInspectionDate}` || "N/A",
    },
    {
      propertyName: "Upcoming Maintenance:",
      propertyValue: `${selectedProperty?.property?.condition?.upcomingMaintencance}` || "N/A",
    },
    {
      propertyName: "Reminders:",
      propertyValue: `${selectedProperty?.property?.condition?.reminder}` || "N/A",
    },
    { propertyName: "Internal Notes:", 
       propertyValue: `${selectedProperty?.property?.condition?.internalNotes}` || "N/A",
    },
  ];
  const legalContract = [
  { propertyName: "Contract Start Date:", propertyValue: `${selectedProperty?.property?.legalContract?.contractStartDate}` || "N/A" },
  { propertyName: "Contract End Date:", propertyValue: `${selectedProperty?.property?.legalContract?.contractEndDate}` || "N/A" },
];
  const structualInfo = [
    {
      propertyName: "Property Year Built:",
      propertyValue: `${selectedProperty?.property?.yearOfConstruction}`,
    },
    {
      propertyName: "Number of Floors:",
      propertyValue: `${selectedProperty?.property?.numberOfFloors}`,
    },
    {
      propertyName: "Building Type:",
      propertyValue: `${selectedProperty?.property?.address}`,
    },
    { propertyName: "Heating System:", propertyValue: `${selectedProperty?.property?.structural?.yeatingSystem}` || "N/A",},
    { propertyName: "Year of Last Renovation:", propertyValue: `${selectedProperty?.property?.structural?.lastRenovationYear}` || "N/A",},
  ];
  const mappedUnitData: UnitData[] =
    selectedProperty?.units?.map((floor) => ({
      unitId: floor.unitID || "",
      unitType: floor.subcategory || "",
      Floor: floor.dwelling.multipleFloor || "",
      Area: floor.dwelling.surfaceAreaOfDwelling || "",
      Rooms: floor.dwelling.noOfHabitableRooms || "",
    })) || [];

  useEffect(() => {
    if (propertyID) {
      dispatch(getPropertyById(propertyID));
    }
  }, [propertyID, dispatch]);
  return (
    <div className="w-full h-full p-4">
      <Header
        heading="Property Details"
        subHeading="Here you can see details of your selected property."
        backbutton={true}
      />
      <AssignedPropertyImages images={propertyFormik.values.imagesUrl || []} />
      <div className="flex flex-wrap gap-4">
        <Button
          typeStyle="type3"
          width="w-full"
          onClick={() => setIsPropertyModalOpen(true)}
        >
          <GoPencil size={28} color="#0016B2" /> Edit Property
        </Button>
        {/* <Button typeStyle='type6' width='w-full md:w-[calc(50%-0.5rem)]'>
          <Archieve /> Mark Property As Archived
        </Button> */}
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="w-full md:w-[calc(50%-0.5rem)]">
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <LocationProperty
              area={propertyDetails.area}
              baths={propertyDetails.baths}
              beds={propertyDetails.beds}
              location={propertyDetails.location}
              title={propertyDetails.title}
            />
            <div className="pt-4 pb-4">
              <div className="h-px bg-[#DFE5E8] w-full" />
            </div>
            <div className="flex mt-4 pt-3 pr-4 pb-3 pl-4 gap-[10px] rounded-[12px] bg-[#FBFCFD] border border-[#DFE5E8]">
              {propertyDetailData.map((item, index) => (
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
          </div>
          <PropertyGroup
            title="Basic Property Details"
            icon={<BasicProperty />}
            items={basicProperty}
          />
          <PropertyGroup
            title="Service & Maintenance"
            icon={<Service />}
            items={serviceMaintenance}
          />{" "}
          <PropertyGroup
            title="Structural Information"
            icon={<Structual />}
            items={structualInfo}
          />
          <PropertyGroup
            title="Condition & Planning Section"
            icon={<Structual />}
            items={conditionAndPlanning}
          />
          <PropertyGroup
            title="Legal & Contract Info"
            icon={<Legal />}
            items={legalContract}
            files={legalInfoFiles}
          />
        </div>
        <div className="w-full md:w-[calc(50%-0.5rem)]">
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <Heading name="Financial Data" icon={<Financial />} />
            <div className="pt-4">
              <div className="h-px bg-[#DFE5E8] w-full" />
            </div>
            <div className="flex mt-4 pt-3 pr-4 pb-3 pl-4 gap-[10px] rounded-[12px] bg-[#FBFCFD] border border-[#DFE5E8]">
              {rentalData.map((item, index) => (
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
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <Heading
              name="Units"
              icon={<Units />}
              showButton={true}
              buttontext="Add Unit"
              onButtonClick={() => setIsUnitModalOpen(true)}
            />
            <div className="pt-4 pb-4">
              <div className="h-px bg-[#DFE5E8] w-full" />
            </div>
            <DataTable data={mappedUnitData} />
          </div>
        </div>
      </div>
      <PropertyModal
        isOpen={isPropertyModalOpen}
        onClose={() => setIsPropertyModalOpen(false)}
        onSubmit={handleUpdateProperty}
        property={selectedProperty?.property || null}
        files={propertyFiles}
        setFiles={setPropertyFiles}
      />
      <UnitModal
        isOpen={isUnitModalOpen}
        onClose={() => setIsUnitModalOpen(false)}
        unit={null}
        onSubmit={handleAddUnit}
        files={unitFiles}
        setFiles={setUnitFiles}
        isAddUnit={true}
      />
    </div>
  );
};

const PropertyDetailPage = () => {
  return (
    <Suspense
      fallback={
        <Loader className="absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50" />
      }
    >
      <PropertyDetail />
    </Suspense>
  );
};

export default PropertyDetailPage;
