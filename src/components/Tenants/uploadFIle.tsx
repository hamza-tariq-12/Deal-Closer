import React, { useCallback } from "react";
// import { useDispatch } from "react-redux";
// import { addPendingDeletion } from "@/lib/features/fileUpload/fileDeleteSlice";
import { useDropzone } from "react-dropzone";
import UploadIcon from "@/assests/tenants/UploadFile";
import Cross from "@/assests/tenants/cross";

interface UploadedFile {
  id: string;
  file: File;
  url: string;
}

interface OnPropertyImage {
  className?: string;
  showDel?: boolean;
  files?: UploadedFile;
  apifiles?: { fileName: string; url: string }[];
  setFiles?: React.Dispatch<React.SetStateAction<UploadedFile | undefined>>;
  onDelete?: (fileUrl: string) => void;
  isDropzone?: boolean;
  isImagesUpload?: boolean;
  placeholder?: string;
  label?: string;
}

const UploadFile = ({
  className,
  files,
  setFiles,
  onDelete,
  isDropzone = true,
  placeholder,
  label = "",
}: OnPropertyImage) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0]; // Only take the first file
      const newFile: UploadedFile = {
        id: crypto.randomUUID(),
        file,
        url: URL.createObjectURL(file),
      };
      // Replace existing file
      setFiles?.(newFile);
    },
    [setFiles]
  );

  // const dispatch = useDispatch();


    const handleDelete = (url: string) => {
    if (files?.url) {
      URL.revokeObjectURL(files.url);
    }
    setFiles?.(undefined);
    onDelete?.(url); // Call parent's delete handler
  };
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple: false, // Allow only one file
    accept: {
      "image/*": [],
      "application/pdf": [],
    },
  });

  return (
    <div className={className}>
      <>
        <label className='block mb-1 font-medium text-sm'>{label}</label>
        {isDropzone && (
          <div {...getRootProps()}>
            <input {...getInputProps()} />
            <div className='relative w-full h-[44px] rounded-[16px] border-[1.5px] border-[#DFE5E8] flex items-center px-4 cursor-pointer hover:bg-gray-50 transition'>
              {files ? (
                <div className='text-[12px] leading-[18px] font-normal text-center text-[#4162FF] bg-[#ECEFFF] flex justify-center items-center px-2 py-1 gap-2 rounded-[15px]'>
                  {files.file.name ||
                    decodeURIComponent(
                      (files.url.split("/").pop() || "")
                        .split("_")
                        .slice(1)
                        .join("_")
                    )}
                  <button onClick={() => handleDelete(files.url)}>
                    <Cross />
                  </button>
                </div>
              ) : (
                <p className='text-gray-400'>{placeholder}</p>
              )}
              <div className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400'>
                <UploadIcon />
              </div>
            </div>
          </div>
        )}
      </>
    </div>
  );
};

export default UploadFile;
