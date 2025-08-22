"use client";
import React, { useEffect, useState, useRef } from "react";
import Header from "../Dashboard/Header";
import Avatar from "@/assests/tenants/Avatar";
import DatePicker from "@/common/DatePicker";
import Heading from "../PropertyUnits/Heading";
import Input from "@/common/Input";
import { Calendar, Mail } from "lucide-react";
import Upload from "@/assests/tenants/Upload";
import DragAndDrop from "../onBoarding/DragAndDrop";
import FileIcon from "@/assests/tenants/File";
import Wallet from "@/assests/tenants/Wallet";
import MoneyBag from "@/assests/tenants/MoneyBag";
import Bank from "@/assests/tenants/Bank";
import IBAN from "@/assests/tenants/IBAN";
import Button from "@/common/Button";

import { HiCurrencyDollar } from "react-icons/hi2";
import { useRouter, useSearchParams } from "next/navigation";
import {
  addTenant,
  clearCurrentTenant,
  getTenantById,
  updateTenant,
} from "@/lib/features/tenant/tenantSlice";
import { TenantPayload } from "@/types/tenant.types";
import {
  getAllProperties,
  getPropertyById,
} from "@/lib/features/propertyData/propertyDataSlice";
import Dropdown, { DropdownOption } from "@/common/Dropdown";
import Checkbox from "@/common/Checkbox";
import {
  uploadMultipleFiles,
  uploadSingleFile,
  deleteSingleFile,
  deleteMultipleFiles,
} from "@/lib/features/fileUpload/fileUploadSlice";
import { useFormik } from "formik";
import PersonalDetail from "@/modules/tenant/PersonalDetail";
import Communication from "@/modules/tenant/Communication";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { toast } from "react-toastify";
export interface UploadedFile {
  id: string;
  file: File;
  url: string;
}
const AddTenantPage = () => {
  const formik = useFormik<TenantPayload>({
    initialValues: {
      imageUrl: "",
      name: "",
      email: "",
      phone: "",
      dob: "",
      nationalId: "",
      emergencyContact: "",
      nationality: "",
      socialSecurityNo: "",
      identificationFileUrl: "",
      registeredAddress: "",
      language: "",
      preferredChannel: "",
      escalationLogic: "",
      fileUrl: "",
      filesUrls: [],
      propertyID: "",
      unitID: "",
      leaseType: "",
      contractType: "",
      interest: "",
      serviceChargesType: "",
      contractPaymentMethod: "",
      startDate: "",
      endDate: "",
      duration: "",
      noticePeriod: "",
      monthlySalary: 0,
      monthlyRent: 0,
      utilityPayment: 0,
      depositAmount: 0,
      depositPaid: "",
      bankName: "",
      iban: "",
      paymentMethod: "",
      copartner: {
        fullname: "",
        email: "",
        dob: "",
        relation: "",
        legally: "",
        liability: false,
        Termination: "",
        municipality: "",
        communication: "",
      },
      tenantID: "",
    },
    onSubmit: (values, { setSubmitting }) => {
      try {
        console.log("values", values);
        handleSubmit(values);
      } catch (error) {
        console.error("Add Tenant failed:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });
  const { properties, selectedProperty } = useAppSelector(
    (state) => state.propertyData
  );
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getAllProperties());
  }, [dispatch]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const tenantId = searchParams?.get("id");
  const { currentTenant, loading } = useAppSelector((state) => state.tenant);
  console.log("currentTenant", currentTenant);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [deletedFileUrls, setDeletedFileUrls] = useState<string[]>([]); // Track URLs of deleted files

  const [identicalFile, setIdenticalFile] = useState<UploadedFile | undefined>(
    undefined
  );
  const [tenantFile, setTenantFile] = useState<UploadedFile | undefined>(
    undefined
  );
  const [tenantFileUpdated, setTenantFileUpdated] = useState(false);
  const [identicalFileUpdated, setIdenticalFileUpdated] = useState(false);
  // const handleIdenticaFileChange = (file: File | null) => {
  //   if (file) {
  //     const url = URL.createObjectURL(file);
  //     setIdenticaFile({ id: crypto.randomUUID(), file, url });
  //   } else {
  //     setIdenticaFile(undefined);
  //   }
  // };
  const [isCoTenant, setIsCoTenent] = useState(true);
  const [isJoint, setJoint] = useState(false);
  const [isSeparate, setSeparate] = useState<"yes" | "no" | null>("yes");
  const [isReported, setReported] = useState<"yes" | "no" | null>("yes");
  const [authorizeStatus, setAuthorizeStatus] = useState<"yes" | "no" | null>(
    "yes"
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectProperty, setSelectProperty] = useState<DropdownOption | null>(
    null
  );
  const [selectedUnit, setSelectedUnit] = useState<DropdownOption | null>(null);
  const [selectedNationality, setSelectedNationality] =
    useState<DropdownOption | null>(null);
  const [selectedLanguage, setSelectedLanguage] =
    useState<DropdownOption | null>(null);
  const [unitOptions, setUnitOptions] = useState<DropdownOption<string>[]>([]);

  const [selectedChannel, setSelectedChannel] = useState<DropdownOption | null>(
    null
  );

  const [selectedEscalation, setSelectedEscalation] =
    useState<DropdownOption | null>(null);

  const [selectedLeaseType, setSelectedLeaseType] =
    useState<DropdownOption | null>(null);
  const leaseTypeOptions: DropdownOption<string>[] = [
    { label: "Standard  ", value: "standard" },
    { label: "Long Term", value: "longTerm" },
  ];
  const [selectedContractType, setSelectedContractType] =
    useState<DropdownOption | null>(null);
  const contractTypeOptions: DropdownOption<string>[] = [
    { label: "Standard  ", value: "standard" },
    { label: "Long Term", value: "longTerm" },
  ];
  const [selectedDuration, setSelectedDuration] =
    useState<DropdownOption | null>(null);
  const durationOptions: DropdownOption<string>[] = [
    { label: "1 month  ", value: "1 month" },
    { label: "2 months  ", value: "2 months" },
    { label: "3 months  ", value: "3 months" },
    { label: "4 months  ", value: "4 months" },
    { label: "5 months  ", value: "5 months" },
    { label: "6 months  ", value: "6 months" },
    { label: "7 months  ", value: "7 months" },
    { label: "8 months  ", value: "8 months" },
    { label: "9 months  ", value: "9 months" },
    { label: "10 months  ", value: "10 months" },
    { label: "11 months  ", value: "11 months" },
    { label: "12 months  ", value: "12 months" },
  ];
  const [selectedNoticePeriod, setSelectedNoticePeriod] =
    useState<DropdownOption | null>(null);
  const noticePeriodOptions: DropdownOption<string>[] = [
    { label: "1 month  ", value: "1 month" },
    { label: "2 months  ", value: "2 months" },
    { label: "3 months  ", value: "3 months" },
    { label: "4 months  ", value: "4 months" },
    { label: "5 months  ", value: "5 months" },
    { label: "6 months  ", value: "6 months" },
  ];
  const [selectedServiceCharges, setSelectedServiceCharges] =
    useState<DropdownOption | null>(null);
  const serviceChargesOptions: DropdownOption<string>[] = [
    { label: "standard ", value: "standard" },
  ];
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<DropdownOption | null>(null);
  const paymentMethodOptions: DropdownOption<string>[] = [
    { label: "Manual", value: "manual" },
    { label: "Direct Debit", value: "direct debit" },
    { label: "Online", value: "online" },
  ];
  const handleDropdownChange = (
    name: string,
    value: DropdownOption<string>
  ) => {
    switch (name) {
      case "nationality":
        setSelectedNationality(value);
        // setTenantData((prev) => ({ ...prev, nationality: value.value }));
        break;
      case "language":
        setSelectedLanguage(value);
        // setTenantData((prev) => ({ ...prev, language: value.value }));
        break;
      case "property":
        setSelectProperty(value);
        setSelectedUnit(null);
        dispatch(getPropertyById(value.value));
        break;
      case "unit":
        setSelectedUnit(value);
        break;
      case "channel":
        setSelectedChannel(value);
        break;
      case "escalation":
        setSelectedEscalation(value);
        break;
      case "leaseType":
        setSelectedLeaseType(value);
        break;
      case "duration":
        setSelectedDuration(value);
        break;
      case "noticePeriod":
        setSelectedNoticePeriod(value);
        break;
      case "serviceCharges":
        setSelectedServiceCharges(value);
        break;
      case "paymentMethod":
        setSelectedPaymentMethod(value);
        break;
      case "relationship":
        setSelectedRelationship(value);
        break;
      case "legallyIncludedInContract":
        setSelectedLegallyIncludedInContract(value);
        break;
      case "depositPaid":
        setSelectedDepositPaid(value);
        break;
      case "contractType":
        setSelectedContractType(value);
        break;
      default:
        console.warn(`Unknown dropdown name: ${name}`);
    }
  };
  const [selectedRelationship, setSelectedRelationship] =
    useState<DropdownOption | null>(null);
  const relationshipOptions: DropdownOption<string>[] = [
    { label: "Spouse", value: "Spouse" },
  ];
  const [
    selectedLegallyIncludedInContract,
    setSelectedLegallyIncludedInContract,
  ] = useState<DropdownOption | null>(null);
  const legallyIncludedInContractOptions: DropdownOption<string>[] = [
    { label: "Yes", value: "yes" },
    { label: "No", value: "no" },
  ];
  const [selectedDepositPaid, setSelectedDepositPaid] =
    useState<DropdownOption | null>(null);
  const depositPaidOptions: DropdownOption<string>[] = [
    { label: "Yes", value: "yes" },
    { label: "No", value: "no" },
  ];
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  const handleFileDelete = (url: string) => {
    setFiles(files.filter((file) => file.url !== url));

    // For single files (avatar, tenantFile, identicalFile)
    if (tenantFile?.url === url) {
      setTenantFile(undefined);
      setTenantFileUpdated(true); // Mark for actual deletion on submit
    }
    if (identicalFile?.url === url) {
      setIdenticalFile(undefined);
      setIdenticalFileUpdated(true); // Mark for actual deletion on submit
    }
  };
  const handleUploadSingleFile = async (
    selectedFile: File | undefined | null,
    existingFileUrl?: string
  ) => {
    if (!selectedFile && !existingFileUrl) {
      return null;
    }
    if (!selectedFile && existingFileUrl) {
      try {
        await dispatch(deleteSingleFile(existingFileUrl));
        return null;
      } catch (error) {
        console.error("Error deleting file:", error);
        return null;
      }
    }

    if (selectedFile) {
      if (existingFileUrl) {
        try {
          await dispatch(deleteSingleFile(existingFileUrl));
        } catch (error) {
          console.error("Error deleting existing file:", error);
        }
      }

      // Upload new file
      const formData = new FormData();
      formData.append("file", selectedFile, selectedFile.name);

      try {
        const result = await dispatch(uploadSingleFile(formData));
        if (uploadSingleFile.rejected.match(result)) {
          console.error("Upload failed:", result.payload);
          return null;
        }
        return result.payload;
      } catch (error) {
        console.error("Error uploading file:", error);
        return null;
      }
    }

    return null;
  };
  const handleDetailFileDelete = (url: string) => {
    const isExistingFile = files.some(
      (file) => file.url === url && !(file.file instanceof File)
    );

    if (isExistingFile) {
      setDeletedFileUrls((prev) => [...prev, url]);
    }

    // Remove from UI immediately
    setFiles((prev) => prev.filter((file) => file.url !== url));
  };
  const handleDeleteFiles = async (urls: string[]) => {
    if (urls.length === 0) return;

    try {
      await dispatch(deleteMultipleFiles(urls));
      setDeletedFileUrls([]);
    } catch (error) {
      console.error("Error deleting files:", error);
    }
  };

  const handleUploadNewFiles = async (filesToUpload: UploadedFile[]) => {
    if (filesToUpload.length === 0) return [];

    const formData = new FormData();
    filesToUpload.forEach((fileObj) => {
      formData.append("files", fileObj.file);
    });

    try {
      const result = await dispatch(uploadMultipleFiles(formData));
      if (uploadMultipleFiles.fulfilled.match(result)) {
        return result.payload;
      }
      return [];
    } catch (error) {
      console.error("Error uploading files:", error);
      return [];
    }
  };
  const handleSubmit = async (values: typeof formik.values) => {
    try {
      if (tenantId) {
        const handleSubmitAvatarResponse = selectedFile
          ? await handleUploadSingleFile(selectedFile, formik.values.imageUrl)
          : formik.values.imageUrl;
        console.log("handleSubmitAvatarResponse", handleSubmitAvatarResponse);
        const handleSubmitTenantFileResponse = tenantFileUpdated // If file was marked for deletion
          ? await handleUploadSingleFile(
              tenantFile?.file, // Could be undefined (for deletion only)
              formik.values?.fileUrl || ""
            )
          : formik.values.fileUrl;
        console.log(
          "handleSubmitTenantFileResponse",
          handleSubmitTenantFileResponse
        );
        const handleSubmitIdenticalFileResponse = identicalFileUpdated // If file was marked for deletion
          ? await handleUploadSingleFile(
              identicalFile?.file, // Could be undefined (for deletion only)
              formik.values?.identificationFileUrl || ""
            )
          : formik.values.identificationFileUrl;
        
        if (deletedFileUrls.length > 0) {
          await handleDeleteFiles(deletedFileUrls);
        }

        const filesToUpload = files.filter((file) => file.file instanceof File);
        const uploadedUrls = await handleUploadNewFiles(filesToUpload);

        const existingFilesUrls = files
          .filter(
            (file) =>
              !(file.file instanceof File) &&
              !deletedFileUrls.includes(file.url)
          )
          .map((file) => file.url);

        const allFilesUrls = [...existingFilesUrls, ...uploadedUrls];
        console.log("allFilesUrls", allFilesUrls);
        console.log("formik.values", formik.values);
        const updatedUpdateTenantData = {
          ...values,
          __v: undefined,
          _id: undefined,
          contractStatus: undefined,
          userID: undefined,
          createdAt: undefined,
          updatedAt: undefined,
          unit: undefined,
          property: undefined,
          fileUrl: handleSubmitTenantFileResponse || formik.values.fileUrl,
          identificationFileUrl:
            handleSubmitIdenticalFileResponse ||
            formik.values.identificationFileUrl,
          filesUrls: allFilesUrls,
          imageUrl: handleSubmitAvatarResponse || formik.values.imageUrl,
          unitID: selectedUnit?.value || "",
          propertyID: selectProperty?.value || "",
          nationality: selectedNationality?.value,
          language: selectedLanguage?.value,
          preferredChannel: selectedChannel?.value,
          escalationLogic: selectedEscalation?.value,
          leaseType: selectedLeaseType?.value,
          contractType: selectedContractType?.value,
          serviceChargesType: selectedServiceCharges?.value,
          contractPaymentMethod: selectedPaymentMethod?.value,
          depositPaid: selectedDepositPaid?.value,
          duration: selectedDuration?.value,
          noticePeriod: selectedNoticePeriod?.value,
          tenantID: currentTenant?.tenantID,
          copartner: isCoTenant
            ? {
                fullname: values.copartner.fullname,
                email: values.copartner.email,
                dob: values.copartner.dob,
                relation: selectedRelationship?.value,
                legally: selectedLegallyIncludedInContract?.value,
                liability: isJoint,
                Termination: isSeparate ?? "",
                municipality: isReported ?? "",
                communication: authorizeStatus ?? "",
              }
            : {},
        };
        console.log("updatedUpdateTenantData", updatedUpdateTenantData);
        const updatePromise = dispatch(
          updateTenant(updatedUpdateTenantData)
        ).unwrap();
        await toast.promise(
          updatePromise,
          {
            pending: "Updating tenant...",
            success: "Tenant updated successfully ✅",
            error: "Failed to update tenant ❌",
          },
          {
            position: "top-center",
            autoClose: 3000,
            pauseOnHover: true,
            draggable: true,
          }
        );

        router.push("/get-tenant");
      } else {
        
        // FIX: The `tenantID` is intentionally unused here. We disable the ESLint rule
        // for this line only to prevent the build error.
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { tenantID, ...valuesWithoutTenantID } = values;

        const handleSubmitAvatarResponse = selectedFile
          ? await handleUploadSingleFile(selectedFile, formik.values.imageUrl)
          : formik.values.imageUrl;

        const handleSubmitTenantFileResponse = await handleUploadSingleFile(
          tenantFile?.file,
          formik.values?.fileUrl || ""
        );

        const handleSubmitIdenticalFileResponse = await handleUploadSingleFile(
          identicalFile?.file,
          formik.values?.identificationFileUrl || ""
        );

        if (deletedFileUrls.length > 0) {
          await handleDeleteFiles(deletedFileUrls);
        }

        const filesToUpload = files.filter((file) => file.file instanceof File);
        const uploadedUrls = await handleUploadNewFiles(filesToUpload);

        const existingFilesUrls = files
          .filter(
            (file) =>
              !(file.file instanceof File) &&
              !deletedFileUrls.includes(file.url)
          )
          .map((file) => file.url);

        const allFilesUrls = [...existingFilesUrls, ...uploadedUrls];

        const updatedAddTenantData = {
          ...valuesWithoutTenantID,
          fileUrl:
            handleSubmitTenantFileResponse || formik.values.fileUrl || "",
          identificationFileUrl:
            handleSubmitIdenticalFileResponse ||
            formik.values.identificationFileUrl ||
            "",
          filesUrls: allFilesUrls || [],
          imageUrl: handleSubmitAvatarResponse || "",
          unitID: selectedUnit?.value || "",
          propertyID: selectProperty?.value || "",
          nationality: selectedNationality?.value,
          language: selectedLanguage?.value,
          preferredChannel: selectedChannel?.value,
          escalationLogic: selectedEscalation?.value,
          leaseType: selectedLeaseType?.value,
          contractType: selectedContractType?.value,
          serviceChargesType: selectedServiceCharges?.value,
          contractPaymentMethod: selectedPaymentMethod?.value,
          depositPaid: selectedDepositPaid?.value,
          duration: selectedDuration?.value,
          noticePeriod: selectedNoticePeriod?.value,
          copartner: isCoTenant
            ? {
                fullname: values.copartner.fullname,
                email: values.copartner.email,
                dob: values.copartner.dob,
                relation: selectedRelationship?.value,
                legally: selectedLegallyIncludedInContract?.value,
                liability: isJoint,
                Termination: isSeparate ?? "",
                municipality: isReported ?? "",
                communication: authorizeStatus ?? "",
              }
            : {},
        };
        
        console.log("updatedAddTenantData", updatedAddTenantData);
        const addPromise = dispatch(addTenant(updatedAddTenantData)).unwrap();
        await toast.promise(
          addPromise,
          {
            pending: "Adding tenant...",
            success: "Tenant added successfully ✅",
            error: "Failed to add tenant ❌",
          },
          {
            position: "top-center",
            autoClose: 3000,
            pauseOnHover: true,
            draggable: true,
          }
        );

        router.push("/get-tenant");
      }
    } catch (error) {
      console.error("Operation failed:", error);
    }
  };
  const options: DropdownOption<string>[] = properties
    .filter((property) => property.propertyID !== undefined) // Filter undefined
    .map((property) => ({
      label: property.address,
      value: property.propertyID!, // `!` asserts non-null here
    }));
  useEffect(() => {
    if (selectedProperty && selectedProperty.units) {
      const newUnitOptions = selectedProperty.units.map((unit) => ({
        label: `${unit.dwelling.multipleFloor} ${unit.dwelling.subcategory}`,
        value: `${unit.unitID}`,
      }));
      setUnitOptions(newUnitOptions);
    }
  }, [selectedProperty]);
  useEffect(() => {
    if (tenantId) {
      dispatch(getTenantById(tenantId));
    } else {
      dispatch(clearCurrentTenant());
    }
  }, [tenantId, dispatch]);
  useEffect(() => {
    if (currentTenant && tenantId) {
      formik.setValues({
        ...currentTenant,
        tenantID: currentTenant?.tenantID, // Ensure tenantID is set for update
        propertyID: currentTenant?.propertyID || "",
        unitID: currentTenant?.unitID || "",
      });
      if (currentTenant?.imageUrl) {
        setPreviewUrl(currentTenant?.imageUrl);
      }
      if (currentTenant.filesUrls?.length > 0) {
        const mappedFiles = currentTenant.filesUrls.map((url, index) => ({
          id: `${index}`,
          file: {} as File, // placeholder (not used in update UI)
          url,
        }));
        setFiles(mappedFiles);
      }
      if (currentTenant?.fileUrl) {
        setTenantFile({
          id: "existing",
          file: {} as File, // placeholder, not used
          url: currentTenant?.fileUrl,
        });
        setTenantFileUpdated(false); // explicitly mark as not updated
      }
      if (currentTenant?.identificationFileUrl) {
        setIdenticalFile({
          id: "existing",
          file: {} as File,
          url: currentTenant.identificationFileUrl,
        });
        setIdenticalFileUpdated(false); // explicitly mark as not updated
      }
      if (currentTenant?.nationality) {
        setSelectedNationality({
          label: currentTenant?.nationality,
          value: currentTenant?.nationality,
        });
      }
      if (currentTenant?.language) {
        setSelectedLanguage({
          label: currentTenant?.language,
          value: currentTenant?.language,
        });
      }
      if (currentTenant?.preferredChannel) {
        setSelectedChannel({
          label: currentTenant?.preferredChannel,
          value: currentTenant?.preferredChannel,
        });
      }
      if (currentTenant?.escalationLogic) {
        setSelectedEscalation({
          label: currentTenant?.escalationLogic,
          value: currentTenant?.escalationLogic,
        });
      }
      if (currentTenant?.leaseType) {
        setSelectedLeaseType({
          label: currentTenant?.leaseType,
          value: currentTenant?.leaseType,
        });
      }
      if (currentTenant?.contractType) {
        setSelectedContractType({
          label: currentTenant?.contractType,
          value: currentTenant?.contractType,
        });
      }
      if (currentTenant?.serviceChargesType) {
        setSelectedServiceCharges({
          label: currentTenant?.serviceChargesType,
          value: currentTenant?.serviceChargesType,
        });
      }
      if (currentTenant?.contractPaymentMethod) {
        setSelectedPaymentMethod({
          label: currentTenant?.contractPaymentMethod,
          value: currentTenant?.contractPaymentMethod,
        });
      }
      if (currentTenant?.depositPaid) {
        setSelectedDepositPaid({
          label: currentTenant?.depositPaid,
          value: currentTenant?.depositPaid,
        });
      }
      if (currentTenant?.duration) {
        setSelectedDuration({
          label: currentTenant?.duration,
          value: currentTenant?.duration,
        });
      }
      if (currentTenant?.noticePeriod) {
        setSelectedNoticePeriod({
          label: currentTenant?.noticePeriod,
          value: currentTenant?.noticePeriod,
        });
      }
      if (currentTenant?.copartner) {
        setIsCoTenent(true);
        setSelectedLegallyIncludedInContract({
          label: currentTenant?.copartner?.legally || "",
          value: currentTenant?.copartner?.legally || "",
        });
        setSelectedRelationship({
          label: currentTenant?.copartner?.relation || "",
          value: currentTenant?.copartner?.relation || "",
        });
        setJoint(!!currentTenant?.copartner?.liability);
        setSeparate(
          currentTenant?.copartner?.Termination === "separate" ? "yes" : "no"
        );
        setReported(
          currentTenant?.copartner?.municipality === "yes" ? "yes" : "no"
        );
        setAuthorizeStatus(
          currentTenant?.copartner?.communication === "yes" ? "yes" : "no"
        );
      }
      if (currentTenant?.propertyID) {
        setSelectProperty({
          label: currentTenant?.property?.address,
          value: currentTenant?.propertyID,
        });
      }
      if (currentTenant?.unitID) {
        setSelectedUnit({
          label:
            currentTenant?.unit?.dwelling?.multipleFloor +
            " " +
            currentTenant?.unit?.dwelling?.subcategory,
          value: currentTenant?.unitID,
        });
      }
    }
  }, [currentTenant, tenantId, formik]); // FIX: Added `formik` to dependency array
  return (
    <form
      onSubmit={formik.handleSubmit}
      className="w-full p-4 text-foreground bg-background"
    >
      <Header
        heading={tenantId ? "Update Tenant" : "Add Tenants"}
        subHeading={
          tenantId
            ? "Update the tenant details below."
            : "Fill out the following details to add new tenants."
        }
        backbutton={true}
        navigateTo="/get-tenant"
      />
      <div className="flex flex-col xl:flex-row  gap-4">
        <div className="w-full">
          <PersonalDetail
            fileInputRef={fileInputRef}
            formik={formik}
            handleAvatarClick={handleAvatarClick}
            handleDropdownChange={handleDropdownChange}
            handleFileChange={handleFileChange}
            previewUrl={previewUrl}
            selectedLanguage={selectedLanguage}
            selectedNationality={selectedNationality}
            identicalFile={identicalFile}
            setIdenticalFile={setIdenticalFile}
            onDeleteIdenticalFile={() =>
              handleFileDelete(identicalFile?.url || "")
            }
          />
          <Communication
            handleDropdownChange={handleDropdownChange}
            selectedChannel={selectedChannel}
            selectedEscalation={selectedEscalation}
            tenantFile={tenantFile}
            setTenantFile={setTenantFile}
            onDeleteTenantFile={() => handleFileDelete(tenantFile?.url || "")}
          />
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <Heading
              name="Tenant Details"
              icon={<Upload width="22" height="18" color="#5472FF" />}
              showButton={false}
            />
            <div className="pt-4 pb-4">
              <div className="h-px bg-[#DFE5E8] w-full" />
            </div>
            <DragAndDrop
              files={files}
              setFiles={setFiles}
              showDel={true}
              onDelete={handleDetailFileDelete}
            />
          </div>
        </div>
        <div className="w-full ">
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <Heading
              name="Contract Information"
              icon={<FileIcon width="22" height="18" color="#5472FF" />}
              showButton={false}
            />
            <div className="pt-4 pb-4">
              <div className="h-px bg-[#DFE5E8] w-full" />
            </div>
            <Dropdown
              label="Select Property"
              placeholder="Select property"
              name="property"
              options={options}
              selected={selectProperty}
              onChange={handleDropdownChange}
              className="mb-4"
            />
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full max-w-full">
              <Dropdown
                label="Unit Assignment"
                placeholder="Select unit assign"
                name="unit"
                options={unitOptions}
                selected={selectedUnit}
                onChange={handleDropdownChange}
                className=""
              />
              <Dropdown
                label="Contract Type"
                placeholder="Select contract type"
                name="contractType"
                options={contractTypeOptions}
                selected={selectedContractType}
                onChange={handleDropdownChange}
                className=""
              />
              <Input
                placeholder="Reference Interest Rate at Start"
                label="Reference Interest Rate at Start"
                width="w-full"
                name="interest"
                value={formik.values.interest || ""}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <Dropdown
                label="Lease Type"
                placeholder="Select lease type"
                name="leaseType"
                options={leaseTypeOptions}
                selected={selectedLeaseType}
                onChange={handleDropdownChange}
                className=""
              />
              <DatePicker
                label="Start Date"
                placeholder="Select start date"
                width="w-full"
                value={
                  formik?.values?.startDate
                    ? new Date(formik.values?.startDate)
                    : null
                }
                onChange={(date) => formik.setFieldValue("startDate", date)}
                icon={<Calendar width="22" height="22" color="#121415" />}
              />
              <DatePicker
                label="End Date"
                placeholder="Select end date"
                width="w-full"
                value={
                  formik.values?.endDate
                    ? new Date(formik.values.endDate)
                    : null
                }
                onChange={(date) => formik.setFieldValue("endDate", date)}
                icon={<Calendar width="22" height="22" color="#121415" />}
              />
              <Dropdown
                label="Duration"
                placeholder="Select Duration"
                name="duration"
                options={durationOptions}
                selected={selectedDuration}
                onChange={handleDropdownChange}
                className=""
              />
              <Dropdown
                label="Notice Period"
                placeholder="Select notice period"
                name="noticePeriod"
                options={noticePeriodOptions}
                selected={selectedNoticePeriod}
                onChange={handleDropdownChange}
                className=""
              />
              <Dropdown
                label="Type of Service Charges"
                placeholder="Select type of service charges"
                name="serviceCharges"
                options={serviceChargesOptions}
                selected={selectedServiceCharges}
                onChange={handleDropdownChange}
              />
              <Dropdown
                label="Payment Method"
                placeholder="Select payment method"
                name="paymentMethod"
                options={paymentMethodOptions}
                selected={selectedPaymentMethod}
                onChange={handleDropdownChange}
              />
            </div>
          </div>
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <Heading
              name="Co-Tenant / Partner Details"
              icon={<Wallet width="22" height="18" color="#5472FF" />}
              showButton={false}
              showCheckbox={true}
              ischecked={isCoTenant}
              handlecheck={() => setIsCoTenent(!isCoTenant)}
            />

            {isCoTenant && (
              <>
                <div className="pt-4 pb-4">
                  <div className="h-px bg-[#DFE5E8] w-full" />
                </div>
                <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full max-w-full">
                  <Input
                    placeholder="Enter tenant full name"
                    label="Full Name"
                    width="w-full"
                    name="copartner.fullname"
                    value={formik.values?.copartner?.fullname || ""}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    icon={<Avatar width="22" height="22" color="#121415" />}
                  />
                  <Input
                    placeholder="Enter tenants email address"
                    width="w-full"
                    label="Email Address"
                    name="copartner.email"
                    value={formik.values?.copartner?.email || ""}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    icon={<Mail className="w-5 h-5 text-[#121415]" />}
                  />
                  <DatePicker
                    label="Date of Birth"
                    placeholder="Select tenants date of birth"
                    width="w-full"
                    value={
                      formik.values?.copartner?.dob
                        ? new Date(formik.values.copartner?.dob)
                        : null
                    }
                    onChange={(date) =>
                      formik.setFieldValue("copartner.dob", date)
                    }
                    icon={<Calendar width="22" height="22" color="#121415" />}
                  />
                  <Dropdown
                    label="Relationship"
                    name="relationship"
                    placeholder="Select relationship"
                    options={relationshipOptions}
                    selected={selectedRelationship}
                    onChange={handleDropdownChange}
                    className=""
                  />
                </div>
                <Dropdown
                  label="Legally Included in Contract"
                  name="legallyIncludedInContract"
                  placeholder="Select legally included in contract"
                  options={legallyIncludedInContractOptions}
                  selected={selectedLegallyIncludedInContract}
                  onChange={handleDropdownChange}
                  className="my-4"
                />
                <Checkbox
                  text="Joint Liability"
                  borderColor="#000000"
                  isChecked={isJoint}
                  handleChange={() => setJoint(!isJoint)}
                  className="my-4"
                />
                <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full max-w-full">
                  <div>
                    <h1 className="font-semibold text-sm mt-4 mb-2">
                      Separate Termination Rules
                    </h1>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        className={`flex items-center gap-2.5 w-full h-[36px] p-3 rounded-[50px] justify-center cursor-pointer ${
                          isSeparate === "yes"
                            ? "text-[#ECEFFF] bg-[#5472FF]"
                            : "bg-[#ECEFFF]"
                        }`}
                        onClick={() => setSeparate("yes")}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        className={`flex items-center gap-2.5 w-full h-[36px] p-3 rounded-[50px] justify-center cursor-pointer ${
                          isSeparate === "no"
                            ? "text-[#ECEFFF] bg-[#5472FF]"
                            : "bg-[#ECEFFF]"
                        }`}
                        onClick={() => setSeparate("no")}
                      >
                        No
                      </button>
                    </div>
                  </div>
                  <div>
                    <h1 className="font-semibold text-sm mt-4 mb-2">
                      Reported to Municipality
                    </h1>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        className={`flex items-center gap-2.5 w-full h-[36px] p-3 rounded-[50px] justify-center cursor-pointer ${
                          isReported === "yes"
                            ? "text-[#ECEFFF] bg-[#5472FF]"
                            : "bg-[#ECEFFF]"
                        }`}
                        onClick={() => setReported("yes")}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        className={`flex items-center gap-2.5 w-full h-[36px] p-3 rounded-[50px] justify-center cursor-pointer ${
                          isReported === "no"
                            ? "text-[#ECEFFF] bg-[#5472FF]"
                            : "bg-[#ECEFFF]"
                        }`}
                        onClick={() => setReported("no")}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
                <h1 className="font-semibold text-sm mt-4 mb-2">
                  Authorized for Communication
                </h1>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    className={`flex items-center gap-2.5 w-full h-[36px] p-3 rounded-[50px] justify-center cursor-pointer ${
                      authorizeStatus === "yes"
                        ? "text-[#ECEFFF] bg-[#5472FF]"
                        : "bg-[#ECEFFF]"
                    }`}
                    onClick={() => setAuthorizeStatus("yes")}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    className={`flex items-center gap-2.5 w-full h-[36px] p-3 rounded-[50px] justify-center cursor-pointer ${
                      authorizeStatus === "no"
                        ? "text-[#ECEFFF] bg-[#5472FF]"
                        : "bg-[#ECEFFF]"
                    }`}
                    onClick={() => setAuthorizeStatus("no")}
                  >
                    No
                  </button>
                </div>
              </>
            )}
          </div>
          <div className="w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4">
            <Heading
              name="Rent & Payment Setup"
              icon={<Wallet width="22" height="18" color="#5472FF" />}
              showButton={false}
            />
            <div className="pt-4 pb-4">
              <div className="h-px bg-[#DFE5E8] w-full" />
            </div>
            <Input
              placeholder="Enter monthly Salary"
              label="Monthly Salary"
              width="w-full"
              name="monthlySalary"
              value={formik.values?.monthlySalary}
              onChange={formik.handleChange}
              icon={<MoneyBag width="22" height="22" color="#121415" />}
              leftIcon={<HiCurrencyDollar className="w-6 h-6 text-[#121415]" />}
            />
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full max-w-full">
              <Input
                placeholder="Enter monthly rent"
                label="Monthly Rent"
                width="w-full"
                name="monthlyRent"
                value={formik.values?.monthlyRent}
                onChange={formik.handleChange}
                icon={<MoneyBag width="22" height="22" color="#121415" />}
                leftIcon={
                  <HiCurrencyDollar className="w-6 h-6 text-[#121415]" />
                }
              />
              <Input
                placeholder="Enter utility prepayment"
                width="w-full"
                label="Utility Prepayment"
                name="utilityPayment"
                value={formik.values?.utilityPayment}
                onChange={formik.handleChange}
                leftIcon={
                  <HiCurrencyDollar className="w-6 h-6 text-[#121415]" />
                }
                icon={<MoneyBag width="22" height="22" color="#121415" />}
              />
              <Input
                placeholder="Enter deposit amount"
                width="w-full"
                label="Deposit Amount"
                name="depositAmount"
                value={formik.values?.depositAmount}
                onChange={formik.handleChange}
                leftIcon={
                  <HiCurrencyDollar className="w-6 h-6 text-[#121415]" />
                }
                icon={<MoneyBag width="22" height="22" color="#121415" />}
              />
              <Dropdown
                label="Deposit Paid?"
                placeholder="Select paid or not"
                name="depositPaid"
                options={depositPaidOptions}
                selected={selectedDepositPaid}
                onChange={handleDropdownChange}
                className=""
              />
              <Input
                placeholder="Enter bank name"
                width="w-full"
                label="Bank Name"
                name="bankName"
                value={formik.values?.bankName}
                onChange={formik.handleChange}
                icon={<Bank width="22" height="22" />}
              />
              <Input
                placeholder="Enter iban number"
                width="w-full"
                label="IBAN"
                name="iban"
                value={formik.values?.iban || ""}
                onChange={formik.handleChange}
                icon={<IBAN />}
              />
            </div>
            <h1 className="font-semibold text-sm mt-4 mb-2">Payment Method</h1>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                className={`flex items-center gap-2.5 w-full lg:w-[180px] h-[44px] p-3 rounded-[16px] justify-center bg-[#ECEFFF] cursor-pointer ${
                  formik.values?.paymentMethod === "Manual"
                    ? "text-[#5472FF] border border-[#5472FF]"
                    : "bg-[#ECEFFF]"
                }`}
                onClick={() => formik.setFieldValue("paymentMethod", "Manual")}
              >
                Manual
              </button>
              <button
                type="button"
                className={`flex items-center gap-2.5 w-full lg:w-[180px] h-[44px] p-3 rounded-[16px] justify-center bg-[#ECEFFF] cursor-pointer ${
                  formik.values?.paymentMethod === "Direct Debit"
                    ? "text-[#5472FF] border border-[#5472FF]"
                    : "bg-[#ECEFFF]"
                }`}
                onClick={() =>
                  formik.setFieldValue("paymentMethod", "Direct Debit")
                }
              >
                Direct Debit
              </button>
              <button
                type="button"
                className={`flex items-center gap-2.5 w-full lg:w-[180px] h-[44px] p-3 rounded-[16px] justify-center bg-[#ECEFFF] cursor-pointer ${
                  formik.values?.paymentMethod === "Online"
                    ? "text-[#5472FF] border border-[#5472FF]"
                    : "bg-[#ECEFFF]"
                }`}
                onClick={() => formik.setFieldValue("paymentMethod", "Online")}
              >
                Online
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end gap-4 mt-4">
        <Button
          typeStyle="type2"
          width="w-[180px]"
          onClick={() => router.push("/get-tenant")}
        >
          Cancel
        </Button>
        <Button
          typeStyle="type1"
          width="w-[180px]"
          type="submit"
          disabled={loading}
        >
          {loading ? "Processing..." : tenantId ? "Update" : "Add"}
        </Button>
      </div>
    </form>
  );
};

export default AddTenantPage;