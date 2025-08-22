/* eslint-disable @typescript-eslint/no-explicit-any */
import Button from "@/common/Button";
import Input from "@/common/Input";
import Modal from "@/common/Modal";
import { useFormik } from "formik";
import React, { useEffect } from "react";
import { GoPencil } from "react-icons/go";
import * as Yup from "yup";
import DragAndDrop from "../onBoarding/DragAndDrop";
import { UploadedFile } from "../Tenants/AddTenant";
import { PropertyUnits } from "@/types/units";
import { deleteSingleFile } from "@/lib/features/fileUpload/fileUploadSlice";
import { useAppDispatch } from "@/lib/hooks";
interface EditUnitModalProps {
  isOpen: boolean;
  onClose: () => void;
  unit: PropertyUnits | null;
  onSubmit: (values: any) => Promise<void>;
  files: UploadedFile[];
  setFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
  isAddUnit?: boolean;
  
}
const UnitModal = ({
  isOpen,
  onClose,
  onSubmit,
  unit,
  files,
  setFiles,
  isAddUnit,
}: EditUnitModalProps) => {
  const dispatch = useAppDispatch();
  // const [files, setFiles] = useState<UploadedFile[]>([]);
  console.log("unit", unit);
  const validationSchema = Yup.object().shape({
    subcategory: Yup.string().required("Subcategory is required"),
    rooms: Yup.string().required("Number of rooms is required"),
    floor: Yup.string().required("Number of floor is required"),
  });
  interface FormValues {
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

  const formik = useFormik<FormValues>({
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
    onSubmit: async (
      values: FormValues,
      { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }
    ) => {
      try {
        console.log("values", values);
        await onSubmit(values);
      } catch (error) {
        console.error("Update Unit Detail failed:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (!isOpen) {
      formik.resetForm();
      setFiles([]);
    } else if (unit) {
      formik.setValues({
        area: unit.dwelling?.surfaceAreaOfDwelling,
        designation: unit.dwelling?.designation ?? "",
        ewid: unit.EWID ?? "",
        floor: unit.dwelling?.multipleFloor,
        rooms: unit.dwelling?.noOfHabitableRooms,
        subcategory: unit?.subcategory,
        imagesUrl: unit?.imagesUrl || [],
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
        const imageFiles = unit.imagesUrl.map((url: string, index: number) => ({
          id: `${index}`,
          file: {} as File,
          url,
        }));
        setFiles(imageFiles);
      }
    }
  }, [isOpen, unit]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      heading={isAddUnit ? "Add Unit" : "Edit Unit"}
      subHeading={isAddUnit ? "Here you can add a new unit to your property." : "Here you can edit details of your selected unit."}
      icon={<GoPencil size={28} color="#ffff" />}
    >
      <Input
        label="Subcategory"
        type="text"
        placeholder="Select the Subcategory"
        className="mb-2"
        width="w-full"
        required
        value={formik.values.subcategory}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        errorMessage={formik.errors.subcategory}
        name="subcategory"
      />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 ">
        {/* <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full md:w-[500px] lg:w-[750px] max-w-full'> */}
        <Input
          label="Number of Rooms"
          type="text"
          placeholder=" Enter Number of Rooms"
          width="w-full lg:max-w-[400px]"
          className="mt-2"
          required
          value={formik.values.rooms}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errorMessage={formik.errors.rooms}
          name="rooms"
        />
        <Input
          label="Floor"
          type="text"
          placeholder="Enter Floor"
          width="w-full lg:max-w-[400px]"
          className="mt-2"
          required
          value={formik.values.floor}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errorMessage={formik.errors.floor}
          name="floor"
        />
        <Input
          label="Designation"
          type="text"
          placeholder="Enter Designation"
          width="w-full lg:max-w-[400px]"
          className="mt-2"
          value={formik.values.designation}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="designation"
        />
        {/* </div> */}
        <Input
          label="Area"
          type="text"
          placeholder="Enter Area"
          className="mt-2"
          width="w-full"
          name="area"
          value={formik.values.area}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <Input
          label="EWID"
          type="text"
          placeholder="Enter EWID"
          className="mt-2"
          width="w-full"
          value={formik.values.ewid}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="ewid"
        />
      </div>

      {/* Service Provider Section */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Service Provider</h3>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
          <Input
            label="Ace Maintenance"
            type="text"
            placeholder="Enter Ace Maintenance"
            width="w-full"
            value={formik.values.serviceProvider.aceMaintenance}
            onChange={(e) => formik.setFieldValue('serviceProvider.aceMaintenance', e.target.value)}
            onBlur={formik.handleBlur}
            name="serviceProvider.aceMaintenance"
          />
          <Input
            label="Superior Plumbing"
            type="text"
            placeholder="Enter Superior Plumbing"
            width="w-full"
            value={formik.values.serviceProvider.superiorPlumbing}
            onChange={(e) => formik.setFieldValue('serviceProvider.superiorPlumbing', e.target.value)}
            onBlur={formik.handleBlur}
            name="serviceProvider.superiorPlumbing"
          />
          <Input
            label="Lift Tech"
            type="text"
            placeholder="Enter Lift Tech"
            width="w-full"
            value={formik.values.serviceProvider.liftTech}
            onChange={(e) => formik.setFieldValue('serviceProvider.liftTech', e.target.value)}
            onBlur={formik.handleBlur}
            name="serviceProvider.liftTech"
          />
        </div>
      </div>

      {/* Financial Data Section */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Financial Data</h3>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
          <Input
            label="Current Rental Income"
            type="text"
            placeholder="Enter Current Rental Income"
            width="w-full"
            value={formik.values.finacialData.currentRentalIncome}
            onChange={(e) => formik.setFieldValue('finacialData.currentRentalIncome', e.target.value)}
            onBlur={formik.handleBlur}
            name="finacialData.currentRentalIncome"
          />
          <Input
            label="Monthly Rental Income"
            type="text"
            placeholder="Enter Monthly Rental Income"
            width="w-full"
            value={formik.values.finacialData.monthlyRentalIncome}
            onChange={(e) => formik.setFieldValue('finacialData.monthlyRentalIncome', e.target.value)}
            onBlur={formik.handleBlur}
            name="finacialData.monthlyRentalIncome"
          />
          <Input
            label="Annual Rental Income"
            type="text"
            placeholder="Enter Annual Rental Income"
            width="w-full"
            value={formik.values.finacialData.annualRentalIncome}
            onChange={(e) => formik.setFieldValue('finacialData.annualRentalIncome', e.target.value)}
            onBlur={formik.handleBlur}
            name="finacialData.annualRentalIncome"
          />
        </div>
      </div>

      {/* Maintenance Section */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Maintenance</h3>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2">
          <Input
            label="Last Renovation"
            type="text"
            placeholder="Enter Last Renovation"
            width="w-full"
            value={formik.values.maintenance.lastRenovation}
            onChange={(e) => formik.setFieldValue('maintenance.lastRenovation', e.target.value)}
            onBlur={formik.handleBlur}
            name="maintenance.lastRenovation"
          />
          <Input
            label="Planned Renovation"
            type="text"
            placeholder="Enter Planned Renovation"
            width="w-full"
            value={formik.values.maintenance.plannedRenovation}
            onChange={(e) => formik.setFieldValue('maintenance.plannedRenovation', e.target.value)}
            onBlur={formik.handleBlur}
            name="maintenance.plannedRenovation"
          />
          <Input
            label="Market Value"
            type="text"
            placeholder="Enter Market Value"
            width="w-full"
            value={formik.values.maintenance.marketValue}
            onChange={(e) => formik.setFieldValue('maintenance.marketValue', e.target.value)}
            onBlur={formik.handleBlur}
            name="maintenance.marketValue"
          />
        </div>
      </div>

      {/* Valuation History Section */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Valuation History</h3>
        {formik.values.valuationHistory.length === 0 && (
          <div className="grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-2 mb-2">
            <Input
              label="Year"
              type="text"
              placeholder="Enter Year"
              width="w-full"
              value=""
              onChange={() => {}}
            />
            <Input
              label="Value"
              type="text"
              placeholder="Enter Value"
              width="w-full"
              value=""
              onChange={() => {}}
            />
            <div className="flex items-center gap-2">
              <Input
                label="Currency"
                type="text"
                placeholder="USD"
                width="w-full"
                value=""
                onChange={() => {}}
              />
              <Button
                typeStyle="type3"
                height="h-[44px]"
                width="w-[44px]"
                onClick={() => {
                  formik.setFieldValue('valuationHistory', [{ year: "", value: "", currency: "" }]);
                }}
              >
                +
              </Button>
            </div>
          </div>
        )}
        {formik.values.valuationHistory.map((item, index) => (
          <div key={index} className="grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-2 mb-2">
            <Input
              label="Year"
              type="text"
              placeholder="Enter Year"
              width="w-full"
              value={item.year}
              onChange={(e) => {
                const newHistory = [...formik.values.valuationHistory];
                newHistory[index].year = e.target.value;
                formik.setFieldValue('valuationHistory', newHistory);
              }}
            />
            <Input
              label="Value"
              type="text"
              placeholder="Enter Value"
              width="w-full"
              value={item.value}
              onChange={(e) => {
                const newHistory = [...formik.values.valuationHistory];
                newHistory[index].value = e.target.value;
                formik.setFieldValue('valuationHistory', newHistory);
              }}
            />
            <div className="flex items-center gap-2">
              <Input
                label="Currency"
                type="text"
                placeholder="USD"
                width="w-full"
                value={item.currency}
                onChange={(e) => {
                  const newHistory = [...formik.values.valuationHistory];
                  newHistory[index].currency = e.target.value;
                  formik.setFieldValue('valuationHistory', newHistory);
                }}
              />
              {index === 0 ? (
                <Button
                  typeStyle="type3"
                  height="h-[44px]"
                  width="w-[44px]"
                  onClick={() => {
                    const newHistory = [...formik.values.valuationHistory];
                    newHistory.push({ year: "", value: "", currency: "" });
                    formik.setFieldValue('valuationHistory', newHistory);
                  }}
                >
                  +
                </Button>
              ) : (
                <Button
                  typeStyle="type6"
                  height="h-[44px]"
                  width="w-[44px]"
                  onClick={() => {
                    const newHistory = formik.values.valuationHistory.filter((_, i) => i !== index);
                    formik.setFieldValue('valuationHistory', newHistory);
                  }}
                >
                  -
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Maintenance History Section */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-4">Maintenance History</h3>
        {formik.values.maintenanceHistory.length === 0 && (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 mb-2">
            <Input
              label="Year"
              type="text"
              placeholder="Enter Year"
              width="w-full"
              value=""
              onChange={() => {}}
            />
            <div className="flex items-center gap-2">
              <Input
                label="Description"
                type="text"
                placeholder="Enter Description"
                width="w-full"
                value=""
                onChange={() => {}}
              />
              <Button
                typeStyle="type3"
                height="h-[44px]"
                width="w-[44px]"
                onClick={() => {
                  formik.setFieldValue('maintenanceHistory', [{ year: "", description: "" }]);
                }}
              >
                +
              </Button>
            </div>
          </div>
        )}
        {formik.values.maintenanceHistory.map((item, index) => (
          <div key={index} className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 mb-2">
            <Input
              label="Year"
              type="text"
              placeholder="Enter Year"
              width="w-full"
              value={item.year}
              onChange={(e) => {
                const newHistory = [...formik.values.maintenanceHistory];
                newHistory[index].year = e.target.value;
                formik.setFieldValue('maintenanceHistory', newHistory);
              }}
            />
            <div className="flex items-center gap-2">
              <Input
                label="Description"
                type="text"
                placeholder="Enter Description"
                width="w-full"
                value={item.description}
                onChange={(e) => {
                  const newHistory = [...formik.values.maintenanceHistory];
                  newHistory[index].description = e.target.value;
                  formik.setFieldValue('maintenanceHistory', newHistory);
                }}
              />
              {index === 0 ? (
                <Button
                  typeStyle="type3"
                  height="h-[44px]"
                  width="w-[44px]"
                  onClick={() => {
                    const newHistory = [...formik.values.maintenanceHistory];
                    newHistory.push({ year: "", description: "" });
                    formik.setFieldValue('maintenanceHistory', newHistory);
                  }}
                >
                  +
                </Button>
              ) : (
                <Button
                  typeStyle="type6"
                  height="h-[44px]"
                  width="w-[44px]"
                  onClick={() => {
                    const newHistory = formik.values.maintenanceHistory.filter((_, i) => i !== index);
                    formik.setFieldValue('maintenanceHistory', newHistory);
                  }}
                >
                  -
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="block mt-2 font-medium text-sm">Unit images</p>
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
      {/* <OnPropertyImage /> */}
      <div className="flex justify-end gap-4 mt-4">
        <Button
          typeStyle="type2"
          height="h-[44px]"
          onClick={() => {
            formik.resetForm(); // clear form
            setFiles([]); // clear images
            onClose(); // close modal
          }}
        >
          Close
        </Button>
        <Button
          height="h-[44px]"
          onClick={() => formik.handleSubmit()}
          disabled={!formik.isValid || formik.isSubmitting}
        >
          {isAddUnit ? "Add Unit" : "Update Unit"}
        </Button>
      </div>
    </Modal>
  );
};

export default UnitModal;
