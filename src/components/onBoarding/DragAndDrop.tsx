import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import UploadImage from "@/assests/addimage.svg";
import UploadImages from "@/assests/property/UploadImage";
import Save from "@/assests/save.svg";
import Eye from "@/assests/eye.svg";
import Delete from "@/assests/delete.svg";

interface UploadedFile {
  id: string;
  file: File;
  url: string;
}

interface OnPropertyImage {
  className?: string;
  showDel?: boolean;
  files?: UploadedFile[];
  apifiles?: { fileName: string; url: string }[];
  setFiles?: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
  onDelete?: (fileUrl: string) => void;
  isDropzone?: boolean;
  isImagesUpload?: boolean;
};

const DragAndDrop = ({
  className,
  showDel = true,
  files,
  setFiles,
  apifiles,
  onDelete,
  isDropzone = true,
  isImagesUpload = false,
}: OnPropertyImage) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const newFiles: UploadedFile[] = acceptedFiles.map((file) => ({
        id: crypto.randomUUID(),
        file,
        url: URL.createObjectURL(file),
      }));
      setFiles?.((prev) => [...prev, ...newFiles]);
    },
    [setFiles]
  );

  const handleDelete = (url: string) => {
    if (setFiles) {
      setFiles((prev) => prev.filter((file) => file.url !== url));
    }
    if (onDelete) {
      onDelete(url);
    }
  };

  const downloadFile = (file: File, url: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", file.name);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadFileAPI = (file: string, url: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("target", "_blank");
    link.setAttribute("download", file);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "image/*": [],
      "application/pdf": [],
    },
  });

  return (
    <div className={className}>
      <>
        {apifiles &&
          apifiles.map(({ fileName, url }) => (
            <div
              key={fileName}
              className='h-[52px] rounded-[16px] border border-[#DFE5E8] px-[16px] py-[12px] flex justify-between mt-2'
            >
              <h1>{fileName}</h1>
              <div className='flex items-center'>
                <button
                  onClick={() => downloadFileAPI(fileName, url)}
                  className='text-green-600'
                >
                  <Save className='cursor-pointer' />
                </button>
                <a
                  href={url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mx-2'
                >
                  <Eye className='cursor-pointer' />
                </a>
              </div>
            </div>
          ))}
        {files &&
          files.map(({ id, file, url }) => (
            <div
              key={id}
              className='h-[52px] rounded-[16px] border border-[#DFE5E8] px-[16px] py-[12px] flex justify-between mt-2'
            >
              <h1>
                {file?.name ||
                  decodeURIComponent(
                    (url.split("/").pop() || "").split("_").slice(1).join("_")
                  )}
              </h1>

              <div className='flex items-center'>
                <button
                  onClick={() => downloadFile(file, url)}
                  className='text-green-600'
                >
                  <Save className='cursor-pointer' />
                </button>
                <a
                  href={url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mx-2'
                >
                  <Eye className=' cursor-pointer' />
                </a>
                {showDel && (
                  <button
                    onClick={() => handleDelete(url)}
                    className='text-red-500 hover:underline'
                  >
                    <Delete />
                  </button>
                )}
              </div>
            </div>
          ))}
        {isDropzone && (
          <div {...getRootProps()} className='mt-4'>
            <input {...getInputProps()} />
            <div
              className={`min-h-[150px] rounded-[16px] border ${
                isImagesUpload
                  ? "border-[#5472FF] border-dashed bg-[#ECEFFF]"
                  : "border-[#DFE5E8] bg-[#F8F9FB]"
              }  flex flex-col items-center justify-center text-center px-[24px]`}
            >
              {isImagesUpload ? (
                <span className='w-[48px] h-[48px] rounded-[50px] bg-[#5472FF] flex items-center justify-center'>
                  <UploadImages />
                </span>
              ) : (
                <UploadImage />
              )}
              <h1 className='font-semibold text-sm flex flex-wrap justify-center mt-2'>
                Drag or <span className='text-[#0E2FCC] px-1'>Upload</span>{" "}
                {isImagesUpload ? "property image" : "ownership structure"} here
                if have any
              </h1>
              <p className='text-[#394044] font-semibold text-xs'>
                File must be png or {isImagesUpload ? "jpeg" : "pdf"}
              </p>
            </div>
          </div>
        )}
      </>
    </div>
  );
};

export default DragAndDrop;
