"use client";
import React, { useState } from "react";
import { ChevronsUpDownIcon } from "lucide-react";
import Pagination from "./Pagination";
import { UnitData, Tenant } from "@/types/tenants";
import Image from "next/image";
import Navigation from "@/assests/tenants/Navigation";
import { FiEye } from "react-icons/fi";
import { LuPencil } from "react-icons/lu";
import Info from "@/assests/tenants/Info";
import { useRouter } from "next/navigation";
import Link from "next/link";
type DataTableProps = {
  data: UnitData[] | Tenant[];
  isTenant?: boolean;
};

type SortOrder = "asc" | "desc";

const DataTable: React.FC<DataTableProps> = ({ data, isTenant }) => {
  const [sortKey, setSortKey] = useState<string>(
    isTenant ? "fullName" : "unitType"
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(15);
  const router = useRouter();
  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const aVal = a[sortKey as keyof typeof a];
    const bVal = b[sortKey as keyof typeof b];

    const parseArea = (val: string) => parseInt(val.replace(/\D/g, ""));
    const getComparableValue = (val: string) => {
      if (sortKey === "startDate" || sortKey === "endDate") {
        return new Date(val).getTime(); // Convert date to timestamp for comparison
      }
      if (typeof val === "string" && sortKey.toLowerCase().includes("area"))
        return parseArea(val);
      if (typeof val === "string" && !isNaN(parseInt(val)))
        return parseInt(val);
      return val;
    };

    const aComp = getComparableValue(aVal);
    const bComp = getComparableValue(bVal);

    if (typeof aComp === "number" && typeof bComp === "number") {
      return sortOrder === "asc" ? aComp - bComp : bComp - aComp;
    }

    return sortOrder === "asc"
      ? String(aComp).localeCompare(String(bComp))
      : String(bComp).localeCompare(String(aComp));
  });

  const totalPages = Math.ceil(sortedData.length / entriesPerPage);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  return (
    <div className='overflow-x-auto'>
      <table className='min-w-full table-auto text-left'>
        <thead className='bg-gray-100 dark:bg-gray-800'>
          <tr>
            {isTenant ? (
              <>
                <th
                  className='p-4 rounded-l-xl cursor-pointer'
                  onClick={() => handleSort("fullName")}
                >
                  <span className='flex items-center gap-2'>
                    Name <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
                <th
                  className='p-2 cursor-pointer'
                  onClick={() => handleSort("property")}
                >
                  <span className='flex items-center'>
                    Assigned Property <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
                <th
                  className='p-2 cursor-pointer'
                  onClick={() => handleSort("startDate")}
                >
                  <span className='flex items-center'>
                    Lease Start–End Date <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
                <th
                  className='p-2 cursor-pointer'
                  onClick={() => handleSort("status")}
                >
                  <span className='flex items-center'>
                    Contract Status <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
              </>
            ) : (
              <>
                <th
                  className='p-4 rounded-l-xl cursor-pointer'
                  onClick={() => handleSort("unitType")}
                >
                  <span className='flex items-center gap-2'>
                    Unit Type <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
                <th
                  className='p-2 cursor-pointer'
                  onClick={() => handleSort("Floor")}
                >
                  <span className='flex items-center'>
                    Floor <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
                <th
                  className='p-2 cursor-pointer'
                  onClick={() => handleSort("Area")}
                >
                  <span className='flex items-center'>
                    Area <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
                <th
                  className='p-2 cursor-pointer'
                  onClick={() => handleSort("Rooms")}
                >
                  <span className='flex items-center'>
                    Rooms <ChevronsUpDownIcon size={18} />
                  </span>
                </th>
              </>
            )}
            <th className='p-2 rounded-r-xl'>
              <span className='flex items-center'>Action</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((item, index) => {
            return (
              <tr
                key={index}
                className={`border-gray-200 dark:border-gray-700 ${
                  index % 2 === 0
                    ? "bg-white dark:bg-gray-900"
                    : "bg-gray-50 dark:bg-gray-800"
                }`}
              >
                {isTenant ? (
                  <>
                    <td className='p-4 rounded-l-xl font-bold text-sm whitespace-nowrap flex items-center gap-2'>
                      <div className='w-10 h-10 relative rounded-full overflow-hidden'>
                        <Image
                          src={(item as Tenant).profile}
                          alt='profile picture'
                          fill
                          className='object-cover'
                        />
                      </div>

                      <div>
                        <p>{(item as Tenant).fullName}</p>
                        <p className='font-medium  text-[#2E3336]'>
                          {(item as Tenant).email}
                        </p>
                      </div>
                    </td>
                    <td className='p-2 font-medium text-sm'>
                      <p className='flex items-center gap-2'>
                        <Navigation /> {(item as Tenant).property}
                      </p>
                    </td>
                    <td className='p-2 font-medium text-sm'>
                      {(item as Tenant).startDate} – {(item as Tenant).endDate}
                    </td>
                    <td className='p-2 font-medium text-xs'>
                      <span
                        className={`${
                          (item as Tenant).status === "Active"
                            ? "bg-[#BBF1D7] text-[#115434]"
                            : (item as Tenant).status === "Expiring"
                            ? "text-[#4F27C6] bg-[#EAE3FD]"
                            : "text-[#C02017] bg-[#FFDFDD]"
                        } px-2 py-1 rounded-4xl`}
                      >
                        {(item as Tenant).status}
                      </span>
                    </td>
                    <td className='p-2 rounded-r-xl'>
                      <div className='flex items-center gap-2'>
                        <button
                          onClick={() =>
                            router.push(
                              `/tenant-detail?id=${(item as Tenant).tenantID}`
                            )
                          }
                        >
                          <div className='w-8 h-8 rounded-[8px] bg-[#ECEFFF] flex items-center justify-center mr-2 cursor-pointer'>
                            <FiEye color='#0E2FCC' />
                          </div>
                        </button>
                        <button
                          onClick={() =>
                            router.push(
                              `/update-tenant?id=${(item as Tenant).tenantID}`
                            )
                          }
                        >
                          <div className='w-8 h-8 rounded-[8px] bg-[#FCEED9] flex items-center justify-center mr-2 cursor-pointer'>
                            <LuPencil color='#8D5E16' />
                          </div>
                        </button>
                        {/* <button onClick={()=>router.push("/get-tenant")}> */}

                        <div className='w-8 h-8 rounded-[8px] bg-[#FFDFDD] flex items-center justify-center mr-2 cursor-pointer'>
                          <Info width='22' height='22' color='#C02017' />
                        </div>
                        {/* </button> */}
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className='p-4 rounded-l-xl text-gray-900 dark:text-white font-semibold text-sm'>
                      {(item as UnitData).unitType}
                    </td>
                    <td className='p-2'>{(item as UnitData).Floor}</td>
                    <td className='p-2'>{(item as UnitData).Area}</td>
                    <td className='p-2'>{(item as UnitData).Rooms}</td>
                    <td className='p-2 rounded-r-xl'>
                      <Link
                        href={`/unit-details?id=${(item as UnitData).unitId}`}
                      >
                        <p className='bg-[#ECEFFF] cursor-pointer text-[#0E2FCC] rounded-[16px] flex items-center justify-center font-medium text-xs py-1 '>
                          View Details
                        </p>
                      </Link>
                    </td>
                  </>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        entriesPerPage={entriesPerPage}
        setEntriesPerPage={setEntriesPerPage}
        setCurrentPage={setCurrentPage}
        totalItems={data.length}
      />
    </div>
  );
};

export default DataTable;
