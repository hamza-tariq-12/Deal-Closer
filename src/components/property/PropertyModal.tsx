/* eslint-disable @typescript-eslint/no-explicit-any */
import Button from "@/common/Button";
import { useAppDispatch } from "@/lib/hooks";
import { deleteSingleFile } from "@/lib/features/fileUpload/fileUploadSlice";
import Input from "@/common/Input";
import Modal from "@/common/Modal";
import { useFormik } from "formik";
import React, { useEffect } from "react";
import { GoPencil } from "react-icons/go";
import * as Yup from "yup";
import DragAndDrop from "../onBoarding/DragAndDrop";
import { UploadedFile } from "../Tenants/AddTenant";
import { addAndUpdateProperty } from "@/types/propertyTypes";

interface EditPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: addAndUpdateProperty | null;
  onSubmit: (values: addAndUpdateProperty) => Promise<void>;
  files: UploadedFile[];
  setFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
}

const PropertyModal = ({
  isOpen,
  onClose,
  onSubmit,
  property,
  files,
  setFiles,
}: EditPropertyModalProps) => {
  const dispatch = useAppDispatch();
  const validationSchema = Yup.object().shape({
    street: Yup.string().required("Property name is required"),
    postalCode: Yup.string().required("Postal code is required"),
    location: Yup.string().required("Location is required"),
  });

  const formik = useFormik<addAndUpdateProperty>({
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
      service: {
        serviceContract: "",
        maintenance: "",
        serviceProvider: "",
      },
      structural: {
        buildYear: "",
        noOfFloor: "",
        buildingType: "",
        yeatingSystem: "",
        lastRenovationYear: "",
      },
      condition: {
        buildingCondition: "",
        lastInspectionDate: "",
        upcomingMaintencance: "",
        reminder: "",
        internalNotes: "",
      },
      legalContract: {
        contractStartDate: "",
        contractEndDate: "",
      },
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await onSubmit(values);
      } catch (error) {
        console.error("Property operation failed:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (property) {
      formik.setValues({
        imagesUrl: property.imagesUrl ?? [],
        address: property.address,
        egrid: property.egrid,
        street: property.street,
        postalCode: property.postalCode?.split("/")[0] ?? "",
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
        service: property.service ?? {
          serviceContract: "",
          maintenance: "",
          serviceProvider: "",
        },
        structural: property.structural ?? {
          buildYear: "",
          noOfFloor: "",
          buildingType: "",
          yeatingSystem: "",
          lastRenovationYear: "",
        },
        condition: property.condition ?? {
          buildingCondition: "",
          lastInspectionDate: "",
          upcomingMaintencance: "",
          reminder: "",
          internalNotes: "",
        },
        legalContract: property.legalContract ?? {
          contractStartDate: "",
          contractEndDate: "",
        },
      });
      if (property.imagesUrl?.length) {
        const imageFiles = property.imagesUrl.map((url, index) => ({
          id: `${index}`,
          file: {} as File, // placeholder (not used in update UI)
          url,
        }));
        setFiles(imageFiles);
      }
    }
  }, [isOpen, property]);

  // Helper for nested value change
  const handleNestedChange =
    (section: string, field: string) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      formik.setFieldValue(`${section}.${field}`, e.target.value);
    };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      heading="Edit Property Details"
      subHeading="Here you can edit details of your selected property."
      icon={<GoPencil size={28} color="#ffff" />}
    >
      <h2 className="text-base font-bold mb-2">Basic Property Details</h2>
      <Input
        label="Property name"
        type="text"
        placeholder="Enter property name"
        className="mb-2"
        width="w-full"
        required
        value={formik.values.street}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        errorMessage={formik.errors.street}
        name="street"
      />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
        <Input
          label="Postal code"
          type="text"
          placeholder=" Enter postal code"
          width="w-full lg:max-w-[400px]"
          className="mt-2"
          required
          value={formik.values.postalCode}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errorMessage={formik.errors.postalCode}
          name="postalCode"
        />
        <Input
          label="Location"
          type="text"
          placeholder="Enter location"
          width="w-full lg:max-w-[400px]"
          className="mt-2"
          required
          value={formik.values.location}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errorMessage={formik.errors.location}
          name="location"
        />
        <Input
          label="EGRID"
          type="text"
          placeholder="Enter EGRID"
          width="w-full lg:max-w-[400px]"
          className="mt-2"
          value={formik.values.egrid}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="egrid"
        />
        <Input
          label="Country"
          type="text"
          placeholder="Enter Country"
          className="mt-2"
          width="w-full"
          name="country"
          value={formik.values.country}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <Input
          label="Mandate"
          type="text"
          placeholder="Enter Mandate"
          className="mt-2"
          width="w-full"
          value={formik.values.mendate}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="mendate"
        />
        <Input
          label="Responsible Administrator"
          type="text"
          placeholder="Enter Administrator"
          className="my-2"
          width="w-full"
          value={formik.values.administrator}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="administrator"
        />
      </div>
      <h2 className="text-base font-bold mb-2 mt-2">Service & Maintenance</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
        <Input
          label="Service Contracts:"
          type="text"
          placeholder="Enter Service Contracts"
          className="my-2"
          width="w-full"
          value={formik.values.service?.serviceContract || ""}
          onChange={handleNestedChange("service", "serviceContract")}
          name="service.serviceContract"
        />
        <Input
          label="Maintenance Frequency"
          type="text"
          placeholder="Enter Maintenance Frequency"
          className="my-2"
          width="w-full"
          value={formik.values.service?.maintenance || ""}
          onChange={handleNestedChange("service", "maintenance")}
          name="service.maintenance"
        />
        <Input
          label="Service Provider"
          type="text"
          placeholder="Enter Service Provider"
          className="my-2"
          width="w-full"
          value={formik.values.service?.serviceProvider || ""}
          onChange={handleNestedChange("service", "serviceProvider")}
          name="service.serviceProvider"
        />
      </div>
      <h2 className="text-base font-bold mb-2 mt-2">Structural Information</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
        <Input
          label="Property Year Built"
          type="text"
          placeholder="Enter Year Built"
          className="my-2"
          width="w-full"
          value={formik.values.structural?.buildYear || ""}
          onChange={handleNestedChange("structural", "buildYear")}
          name="structural.buildYear"
        />
        <Input
          label="Number of Floors"
          type="text"
          placeholder="Enter Number of Floors"
          className="my-2"
          width="w-full"
          value={formik.values.structural?.noOfFloor || ""}
          onChange={handleNestedChange("structural", "noOfFloor")}
          name="structural.noOfFloor"
        />
        <Input
          label="Building Type"
          type="text"
          placeholder="Enter Building Type"
          className="my-2"
          width="w-full"
          value={formik.values.structural?.buildingType || ""}
          onChange={handleNestedChange("structural", "buildingType")}
          name="structural.buildingType"
        />
        <Input
          label="Heating System"
          type="text"
          placeholder="Enter Heating System"
          className="my-2"
          width="w-full"
          value={formik.values.structural?.yeatingSystem || ""}
          onChange={handleNestedChange("structural", "yeatingSystem")}
          name="structural.yeatingSystem"
        />
        <Input
          label="Year of Last Renovation"
          type="text"
          placeholder="Enter Year of Last Renovation"
          className="my-2"
          width="w-full"
          value={formik.values.structural?.lastRenovationYear || ""}
          onChange={handleNestedChange("structural", "lastRenovationYear")}
          name="structural.lastRenovationYear"
        />
      </div>
      <h2 className="text-base font-bold mb-2 mt-2">
        Condition & Planning Section
      </h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
        <Input
          label="Building Condition"
          type="text"
          placeholder="Enter Building Condition"
          className="my-2"
          width="w-full"
          value={formik.values.condition?.buildingCondition || ""}
          onChange={handleNestedChange("condition", "buildingCondition")}
          name="condition.buildingCondition"
        />
        <Input
          label="Last Inspection Date"
          type="text"
          placeholder="Enter Last Inspection Date"
          className="my-2"
          width="w-full"
          value={formik.values.condition?.lastInspectionDate || ""}
          onChange={handleNestedChange("condition", "lastInspectionDate")}
          name="condition.lastInspectionDate"
        />
        <Input
          label="Upcoming Maintenance"
          type="text"
          placeholder="Enter Upcoming Maintenance"
          className="my-2"
          width="w-full"
          value={formik.values.condition?.upcomingMaintencance || ""}
          onChange={handleNestedChange("condition", "upcomingMaintencance")}
          name="condition.upcomingMaintencance"
        />
        <Input
          label="Reminder"
          type="text"
          placeholder="Enter Reminder"
          className="my-2"
          width="w-full"
          value={formik.values.condition?.reminder || ""}
          onChange={handleNestedChange("condition", "reminder")}
          name="condition.reminder"
        />
        <Input
          label="Internal Notes"
          type="text"
          placeholder="Enter Internal Notes"
          className="my-2"
          width="w-full"
          value={formik.values.condition?.internalNotes || ""}
          onChange={handleNestedChange("condition", "internalNotes")}
          name="condition.internalNotes"
        />
      </div>
      <h2 className="text-base font-bold mb-2 mt-2">Legal & Contract Info</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
        <Input
          label="Contract Start Date"
          type="text"
          placeholder="Enter Contract Start Date"
          className="my-2"
          width="w-full"
          value={formik.values.legalContract?.contractStartDate || ""}
          onChange={handleNestedChange("legalContract", "contractStartDate")}
          name="legalContract.contractStartDate"
        />
        <Input
          label="Contract End Date"
          type="text"
          placeholder="Enter Contract End Date"
          className="my-2"
          width="w-full"
          value={formik.values.legalContract?.contractEndDate || ""}
          onChange={handleNestedChange("legalContract", "contractEndDate")}
          name="legalContract.contractEndDate"
        />
      </div>
      <p className="block mb-1 font-medium text-sm">Property images</p>
      <DragAndDrop
        files={files}
        setFiles={setFiles}
        showDel={true}
        isImagesUpload={true}
        onDelete={async (url) => {
          try {
            await dispatch(deleteSingleFile(url));
            setFiles((prev) => prev.filter((file) => file.url !== url));
            formik.setFieldValue(
              "imagesUrl",
              formik.values?.imagesUrl?.filter(
                (imgUrl: string) => imgUrl !== url
              )
            );
          } catch (error) {
            console.error("Error deleting file:", error);
            alert("Failed to delete file");
          }
        }}
      />
      <div className="flex justify-end gap-4 mt-4">
        <Button typeStyle="type2" height="h-[44px]" onClick={onClose}>
          Close
        </Button>
        <Button
          height="h-[44px]"
          onClick={() => formik.handleSubmit()}
          disabled={!formik.isValid || formik.isSubmitting}
        >
          Update Property
        </Button>
      </div>
    </Modal>
  );
};

export default PropertyModal;
