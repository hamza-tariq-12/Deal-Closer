import React from "react";
import DragAndDrop from "../onBoarding/DragAndDrop";
import Image from "next/image";
// import { UploadedFile } from "../Tenants/AddTenant";

type PropertyItem = {
  propertyName?: string;
  propertyValue?: string;
  files?:  { fileName: string; url: string }[];
  profilePhoto?: string; // Optional for profile photo
};

interface PropertyGroupProps {
  title: string;
  icon?: React.ReactNode;
  items: PropertyItem[];
  chunkSize?: number;
  files?: { fileName: string; url: string }[];
}

// Split into chunks (only for rows with propertyName)
const chunkArray = (array: PropertyItem[], size: number): PropertyItem[][] => {
  const filtered = array.filter(
    (item) => item.propertyName && item.propertyValue
  );
  return Array.from({ length: Math.ceil(filtered.length / size) }, (_, i) =>
    filtered.slice(i * size, i * size + size)
  );
};

const PropertyGroup: React.FC<PropertyGroupProps> = ({
  title,
  icon,
  items,
  chunkSize = 3,
  files = [],
}) => {
  const chunks = chunkArray(items, chunkSize);
  const fileItem = items.find((item) => item.files);
  return (
    <div className='w-full rounded-[16px] border border-[#DFE5E8] p-[24px] mt-4'>
      {/* Title with Icon */}
      <div className='flex items-center gap-2'>
        {icon}
        <h2 className='text-base font-bold'>{title}</h2>
      </div>

      {/* Top Divider */}
      {chunks.length > 0 && (
        <div className='pt-4'>
          <div className='h-px bg-[#DFE5E8] w-full' />
        </div>
      )}
      {items[0].profilePhoto && (
        <>
          <div className='flex items-center justify-center mt-4'>
            <div className='w-[50px] h-[50px] overflow-hidden cursor-pointer hover:opacity-90 transition rounded-md'>
              <Image
                src={items[0].profilePhoto}
                alt='image'
                width={50}
                height={50}
                className='object-cover w-full h-full rounded-md'
              />
            </div>
          </div>

          <div className='pt-4'>
            <div className='h-px bg-[#DFE5E8] w-full' />
          </div>
        </>
      )}
      {/* Property Value Rows */}
      {chunks.map((row, rowIndex) => (
        <div key={rowIndex}>
          <div className='flex w-full mt-4'>
            {row.map((item, index) => (
              <div
                key={index}
                className={`flex-1 px-4 ${
                  index !== 0 ? "border-l border-[#DFE5E8]" : ""
                }`}
              >
                <p className='font-medium text-xs'>{item.propertyName}</p>
                <h1 className='font-bold text-base'>{item.propertyValue}</h1>
              </div>
            ))}
          </div>

          {/* Divider between rows */}
          {rowIndex !== chunks.length - 1 && (
            <div className='pt-4'>
              <div className='h-px bg-[#DFE5E8] w-full' />
            </div>
          )}
        </div>
      ))}

      {/* Optional File Section */}
      {fileItem?.files && fileItem.files.length > 0 && (
        <>
          <div className='pt-4'>
            <div className='h-px bg-[#DFE5E8] w-full' />
          </div>
          <div className='mt-4'>
            <ul className=''>
                <DragAndDrop apifiles={items[0].files ?? []} isDropzone={false}  />

              {/* {fileItem.files.map((file, idx) => (
                // <li key={idx}>{file.fileName}</li>
                <DragAndDrop key={idx} files={files} setFiles={setFiles} showDel={false} />
                //   key={idx}
                //   className='mb-4'
                //   showDel={false}
                // />
              ))} */}
            </ul>
          </div>
        </>
      )}
       {files && files.length > 0 && (
        <>
          <div className='pt-4'>
            <div className='h-px bg-[#DFE5E8] w-full' />
          </div>
          <div className='mt-4'>
            <ul className=''>
                <DragAndDrop apifiles={files ?? []} isDropzone={false}  />

              {/* {fileItem.files.map((file, idx) => (
                // <li key={idx}>{file.fileName}</li>
                <DragAndDrop key={idx} files={files} setFiles={setFiles} showDel={false} />
                //   key={idx}
                //   className='mb-4'
                //   showDel={false}
                // />
              ))} */}
            </ul>
          </div>
        </>
      )}
      
    </div>
  );
};

export default PropertyGroup;
