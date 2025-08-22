"use client";
import React, { useState } from "react";
import DocumentPreviewModal from "@/components/Documents/DocumentPreviewModal";
import { Eye, Trash2 } from "lucide-react";
import DocumentDownload from "@/assests/Combo shape.svg";
import FileText from "@/assests/document-text.svg";

// Reusable component for displaying a label and its corresponding value.
const DetailItem = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div>
    <p className="text-sm text-gray-500 mb-1">{label}</p>
    <div className="text-base font-bold text-gray-900">{children}</div>
  </div>
);

// Reusable component for the tag pills.
const Tag = ({ text }: { text: string }) => (
  <span className="px-3 py-1 text-sm bg-gray-100 rounded-full font-medium text-gray-700">
    {text}
  </span>
);

const DocumentDetailsPage = () => {
  // Mock data to populate the fields, matching the image.
  const documentData = {
    title: "Lease Agreement Document",
    type: "Rental Agreement",
    linkedProperty: "Greenview Apartments / Unit 3A",
    uploadDate: "24/04/2025",
    uploadedBy: "John Doe",
    tags: ["Heating", "Legal", "Legal"],
    fileName: "Lease_Agreement.pdf",
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  // Optional delete/download handlers
  const handleDelete = () => {
    console.log("Delete action");
  };

  const handleDownload = () => {
    console.log("Download action");
  };

  return (
    <div className="w-full max-w-full bg-white p-6 sm:p-8 rounded-xl border border-gray-200 ">
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-[#ECEFFF] p-2 rounded-lg">
          <FileText size={30} />
        </div>
        <h2 className="text-xl font-bold text-gray-800">Document Details</h2>
      </div>

      {/* Divider Line */}
      <hr className="border-gray-200" />

      {/* Metadata Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
        <DetailItem label="Document Title">{documentData.title}</DetailItem>
        <DetailItem label="Document Type">{documentData.type}</DetailItem>
        <DetailItem label="Linked Property">
          {documentData.linkedProperty}
        </DetailItem>
      </div>
      <hr className="border-gray-200" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
        <DetailItem label="Upload Date">{documentData.uploadDate}</DetailItem>
        <DetailItem label="Uploaded By">{documentData.uploadedBy}</DetailItem>
        <DetailItem label="Tags">
          <div className="flex flex-wrap items-center gap-2">
            {documentData.tags.map((tag, index) => (
              <Tag key={index} text={tag} />
            ))}
          </div>
        </DetailItem>
      </div>

      <hr className="border-gray-200" />

      {/* File Attachment Row */}
      <div className="mt-8 mb-8">
        <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl">
          <span className="text-sm font-medium text-gray-800">
            {documentData.fileName}
          </span>
          <div className="flex items-center gap-4">
            <button
              aria-label="View file"
              className="text-gray-500 hover:text-gray-800"
              onClick={handleOpenModal}
            >
              <Eye size={22} className="mt-1" />
            </button>
            <button
              aria-label="Download file"
              className="text-indigo-600 hover:text-indigo-800"
            >
              <DocumentDownload size={20} />
            </button>
            <button
              aria-label="Delete file"
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons Section */}
      <div className="flex flex-wrap justify-end gap-4">
        <button
          className="px-5 py-2.5 text-sm font-semibold text-indigo-700 bg-indigo-100 rounded-lg hover:bg-indigo-200 transition-colors"
          onClick={handleOpenModal}
        >
          View Linked Item
        </button>
        <button className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-[#121415] rounded-lg hover:bg-gray-50 transition-colors">
          Download Zip
        </button>
        <button className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm transition-colors">
          Download PDF
        </button>
      </div>

      <DocumentPreviewModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        imageUrl={null} 
        onDelete={handleDelete}
        onDownload={handleDownload}
        // HI this is commit
      />
    </div>
  );
};

export default DocumentDetailsPage;
