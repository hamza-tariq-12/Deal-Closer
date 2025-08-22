import CommunicationIcon from "@/assests/tenants/communication";
import Dropdown, { DropdownOption } from "@/common/Dropdown";
import Heading from "@/components/PropertyUnits/Heading";
import React from "react";
import UploadFileComponent from "@/components/Tenants/uploadFIle";
import { UploadedFile } from "@/components/Tenants/AddTenant";

const escalationOptions: DropdownOption<string>[] = [
  { label: "Part", value: "part" },
];
const channelOptions: DropdownOption<string>[] = [
  { label: "Email", value: "email" },
  { label: "Whatsapp", value: "Whatsapp" },
];
interface CommunicationProps {
  selectedChannel: DropdownOption | null;
  selectedEscalation: DropdownOption | null;
  handleDropdownChange: (name: string, value: DropdownOption) => void;
  tenantFile?: UploadedFile;
  setTenantFile?: React.Dispatch<
    React.SetStateAction<UploadedFile | undefined>
  >;
  onDeleteTenantFile?: (fileUrl: string) => void;
}

const Communication = ({
  selectedChannel,
  selectedEscalation,
  handleDropdownChange,
  tenantFile,
  setTenantFile,
  onDeleteTenantFile
}: CommunicationProps) => {
  return (
    <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
      <Heading
        name='Communication & Request History'
        icon={
          <div className='w-8 h-8 rounded-[8px] bg-[#ECEFFF] flex items-center justify-center'>
            <CommunicationIcon width='22' height='18' color='#5472FF' />
          </div>
        }
        showButton={false}
      />
      <div className='pt-4 pb-4'>
        <div className='h-px bg-[#DFE5E8] w-full' />
      </div>
      <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full max-w-full mb-4'>
        <Dropdown
          label='Preferred Channels'
          placeholder='Select preferred channels'
          name='channel'
          options={channelOptions}
          selected={selectedChannel}
          onChange={handleDropdownChange}
        />
        <Dropdown
          label='Escalation Logic'
          placeholder='Select escalation logic'
          name='escalation'
          options={escalationOptions}
          selected={selectedEscalation}
          onChange={handleDropdownChange}
        />
      </div>
      <UploadFileComponent
        placeholder='Add tenant file'
        files={tenantFile}
        setFiles={setTenantFile}
        label='Tenant File'
        onDelete={onDeleteTenantFile}
        
      />
    </div>
  );
};

export default Communication;
