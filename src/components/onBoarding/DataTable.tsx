import React, { ReactNode } from "react";
interface DataTable {
  children: ReactNode;
}
const DataTable = (props: DataTable) => {
  const { children } = props;
  return (
    <div className=' shadow border border-gray-200 rounded-lg'>
      <div className='w-max text-sm text-left bg-white'>
        {children}
      </div>
    </div>
  );
};

export default DataTable;
