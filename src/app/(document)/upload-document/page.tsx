"use client";
import React, { useState } from "react";
import Header from "@/components/Dashboard/Header";
import FolderUp from "@/assests/document-text.svg";
import Input from "@/common/Input";
import Dropdown, { DropdownOption } from "@/common/Dropdown";
import DragAndDrop from "@/components/onBoarding/DragAndDrop"; 
import UploadButton from "@/assests/uploadButton.svg"
import Button from "@/common/Button";

interface UploadedFile {
  id: string;
  file: File;
  url: string;
}

const UploadDocumentPage = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const [documentType, setDocumentType] = useState<DropdownOption | null>(null);
  const [linkedTo, setLinkedTo] = useState<DropdownOption | null>(null);
  const [tags, setTags] = useState<DropdownOption | null>(null);

  const documentTypeOptions: DropdownOption[] = [
    { label: "Lease", value: "lease" },
    { label: "Utility", value: "utility" },
    { label: "Other", value: "other" },
  ];

  const linkedToOptions: DropdownOption[] = [
    { label: "Property", value: "property" },
    { label: "Tenant", value: "tenant" },
  ];

  const tagOptions: DropdownOption[] = [
    { label: "Legal", value: "legal" },
    { label: "Financial", value: "financial" },
  ];

  // Optional if you want delete logic
  const handleDelete = (url: string) => {
    setFiles((prev) => prev.filter((file) => file.url !== url));
  };

  return (
    <div className="w-full pt-4 pr-4 pb-4 text-foreground bg-background">
      <div>
      <Header
        heading="Upload Documents"
        subHeading="Here you can see details on all Documents & Files."
      />
      <div className="min-h-screen">
        <div className="w-full mx-auto  mt-16">
          <div className="bg-white p-6 rounded-2xl border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#ECEFFF] p-3 rounded-lg">
                <UploadButton className="text-blue-600" />
              </div>
              <h2 className="text-lg font-bold text-[#111827]">
                Upload Document & Files
              </h2>
            </div>

            <div className="h-px bg-[#DFE5E8] w-full mb-5"></div>

            <DragAndDrop
              files={files}
              setFiles={setFiles}
              showDel={true}
              isDropzone={true}
              isImagesUpload={false}
              onDelete={handleDelete}
            />
          </div>

          {/* Document Form */}
          <div className="bg-white p-6 mt-14 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#ECEFFF] p-3 rounded-lg">
                <FolderUp className="text-blue-600" />
              </div>
              <h2 className="text-lg font-bold text-[#111827]">
                Document Upload Form
              </h2>
            </div>

            <div className="h-px bg-[#DFE5E8] w-full mb-5"></div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-end gap-6">
                <Input
                  label="Document Title"
                  placeholder="Name of the Document"
                  required
                />
                <Dropdown
                  label="Document Type"
                  name="documentType"
                  options={documentTypeOptions}
                  selected={documentType}
                  onChange={(name, value) => setDocumentType(value)}
                  placeholder="Select Document Type"
                />
                <Dropdown
                  label="Link to"
                  name="linkedTo"
                  options={linkedToOptions}
                  selected={linkedTo}
                  onChange={(name, value) => setLinkedTo(value)}
                  placeholder="Select linked entity"
                />
              </div>
              <div>
                <Dropdown
                  label="Add Tags"
                  name="tags"
                  options={tagOptions}
                  selected={tags}
                  onChange={(name, value) => setTags(value)}
                  placeholder="Select Tags"
                />
              </div>
            </div>
          </div>

         
          <div className="flex justify-end gap-4 mt-18 right-12">
            <Button typeStyle='type2' width="w-40">
              Cancel
            </Button>
            <Button typeStyle='type1' width="w-60" >
              Upload Document
            </Button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default UploadDocumentPage;
