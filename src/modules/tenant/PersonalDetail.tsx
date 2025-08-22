import Avatar from "@/assests/tenants/Avatar";
import IdCard from "@/assests/tenants/IdCard";
import Info from "@/assests/tenants/Info";
import DatePicker from "@/common/DatePicker";
import Dropdown, { DropdownOption } from "@/common/Dropdown";
import Input from "@/common/Input";
import Heading from "@/components/PropertyUnits/Heading";
import { Calendar, Mail } from "lucide-react";
import Image from "next/image";
import React from "react";
import { FiPhone } from "react-icons/fi";
import { TenantPayload } from "@/types/tenant.types";
import { FormikProps } from "formik";
import UploadFileComponent from "@/components/Tenants/uploadFIle";
import { UploadedFile } from "@/components/Tenants/AddTenant";
const nationalityOption: DropdownOption<string> = {
  label: "Swiss",
  value: "Swiss",
};
const languageOptions: DropdownOption<string>[] = [
  { label: "English", value: "en" },
  { label: "German", value: "de" },
  { label: "French", value: "fr" },
  { label: "Spanish", value: "es" },
  { label: "Italian", value: "it" },
];
interface PersonalDetailProps {
  formik: FormikProps<TenantPayload>;
  previewUrl: string | null;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAvatarClick: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  handleDropdownChange: (name: string, value: DropdownOption<string>) => void;
  selectedLanguage: DropdownOption | null;
  selectedNationality: DropdownOption | null;
  identicalFile?: UploadedFile;
  setIdenticalFile?: React.Dispatch<React.SetStateAction<UploadedFile | undefined>>;
  onDeleteIdenticalFile?: (fileUrl: string) => void;
}

const PersonalDetail = ({
  formik,
  previewUrl,
  handleFileChange,
  handleAvatarClick,
  fileInputRef,
  handleDropdownChange,
  selectedLanguage,
  selectedNationality,
  identicalFile,
  setIdenticalFile,
  onDeleteIdenticalFile
}: PersonalDetailProps) => {

  return (
    <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
      <Heading
        name='Personal Details'
        icon={<Avatar width='18' height='18' color='#5472FF' />}
        showButton={false}
      />
      <div className='pt-4 pb-4'>
        <div className='h-px bg-[#DFE5E8] w-full' />
      </div>
      <div className='flex items-center justify-center mb-4'>
        <div className='w-[82px] h-[82px] rounded-[16px] bg-[#ECEFFF] flex items-center justify-center'>
          <div
            className='w-[82px] h-[82px] rounded-[16px] overflow-hidden border-2 border-gray-300 cursor-pointer hover:opacity-90 transition flex items-center justify-center text-4xl bg-gray-100'
            onClick={handleAvatarClick}
          >
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt='Avatar'
                width={82}
                height={82}
                className='object-cover rounded-[16px]'
              />
            ) : (
              <Avatar width='24' height='24' color='#5472FF' />
            )}
          </div>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type='file'
            accept='image/*'
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>
      </div>
      <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full max-w-full'>
        <Input
          placeholder='Enter tenant full name'
          label='Full Name'
          width='w-full'
          name='name'
          value={formik.values?.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          icon={<Avatar width='22' height='22' color='#121415' />}
        />
        <Input
          placeholder='Enter tenants email address'
          width='w-full'
          label='Email Address'
          name='email'
          value={formik.values?.email}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          icon={<Mail className='w-5 h-5 text-[#121415]' />}
        />
        <Input
          placeholder='Enter tenant phone number'
          width='w-full'
          label='Phone Number'
          name='phone'
          value={formik.values?.phone}
          onChange={formik.handleChange}
          icon={<FiPhone width='22' height='22' color='#121415' />}
        />
        <DatePicker
          label='Date of Birth'
          placeholder='Select tenants date of birth'
          width='w-full'
          value={formik.values?.dob ? new Date(formik.values?.dob) : null}
          onChange={(date) => formik.setFieldValue("dob", date)}
          icon={<Calendar width='22' height='22' color='#121415' />}
        />
        <Input
          placeholder='Enter tenant national ID'
          width='w-full'
          label='National ID'
          name='nationalId'
          value={formik.values?.nationalId}
          onChange={formik.handleChange}
          icon={<IdCard width='22' height='22' color='#121415' />}
        />
        <Input
          placeholder='Enter emergency contact'
          width='w-full'
          label='Emergency Contact'
          name='emergencyContact'
          value={formik.values?.emergencyContact}
          onChange={formik.handleChange}
          icon={<Info width='22' height='22' color='#121415' />}
        />
        <Dropdown
          label='Nationality'
          placeholder='Select nationality'
          name='nationality'
          options={[nationalityOption]}
          selected={selectedNationality}
          onChange={handleDropdownChange}
        />
        <Input
          placeholder='Enter social security number'
          width='w-full'
          label='Social Security Number'
          name='socialSecurityNo'
          value={formik.values?.socialSecurityNo}
          onChange={formik.handleChange}
          // icon={<Info width='22' height='22' color='#121415' />}
        />
        <UploadFileComponent
          placeholder='Add identification on file'
          files={identicalFile}
          setFiles={setIdenticalFile}
          label='Identification on File'
          onDelete={onDeleteIdenticalFile}
        />
        <Input
          placeholder='Add registered address'
          width='w-full'
          label='Registered Address'
          name='registeredAddress'
          value={formik.values?.registeredAddress}
          onChange={formik.handleChange}
          // icon={<Info width='22' height='22' color='#121415' />}
        />
      </div>
      <Dropdown
        label='Preferred Communication Language'
        placeholder='Select communication language'
        name='language'
        options={languageOptions}
        selected={selectedLanguage}
        onChange={handleDropdownChange}
        className='mt-4'
      />
    </div>
  );
};

export default PersonalDetail;
