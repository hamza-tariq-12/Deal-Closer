"use client";
import { X } from "lucide-react";
import FileText from "@/assests/bill.svg"

const DocumentPreviewModal = ({
  isOpen,
  onClose,
  onDelete,
  onDownload,
}: {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  onDownload: () => void;
  imageUrl: string | null; // <-- Add this line
}) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0  flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-[#5472FF] p-2 rounded-2xl">
              <FileText className="text-white" size={20} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Document Preview
              </h3>
              <p className="text-sm text-gray-500">
                Document Preview & details
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute bg-white right-[-10px] z-10 top-[-15px] p-1 rounded-sm text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors shadow-xl"
          >
            <X size={20} className="text-black" />
          </button>
        </div>

        {/* Modal Content - The scrollable document preview */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="border-2 border-red-300 rounded-lg p-6 bg-white">
            <div className="text-center space-y-6">
              <h1 className="text-2xl font-bold text-gray-900">
                Affidavit of Ownership and Indemnification Agreement
              </h1>

              <div className="space-y-4 text-left">
                <h2 className="text-lg font-semibold text-center">
                  AFFIDAVIT OF OWNERSHIP AND INDEMNIFICATION AGREEMENT
                </h2>

                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">STATE OF MONTANA</span>
                    <span className="ml-8">)</span>
                  </p>
                  <p className="text-sm">County of ________________)</p>
                </div>

                <div className="mt-8">
                  <p className="text-sm">
                    _________________________________ (Cabin Site Lessee) of
                    State of Montana Cabin Site No.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end items-center gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onDelete}
            className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Delete
          </button>
          <button
            onClick={onDownload}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentPreviewModal;
