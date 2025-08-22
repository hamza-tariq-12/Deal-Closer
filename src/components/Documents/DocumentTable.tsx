"use client";
import React, { useState, useMemo, useRef, useEffect } from "react";
import { ChevronsUpDownIcon } from "lucide-react";
import Pagination from "@/components/PropertyUnits/Pagination";
import DocumentEye from "@/assests/documenteye.svg";
import DocumentDownload from "@/assests/documentDownload.svg";
import { useRouter } from "next/navigation";

interface Document {
  id: number;
  title: string;
  type: string;
  linkedTo: string;
  uploadDate: string;
  uploadedBy: string;
}

const dummyDocuments: Document[] = [
  {
    id: 1,
    title: "Rental Agreement - Unit 3A",
    type: "Rental Agreement",
    linkedTo: "Greenview Apartments / Unit 3A",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 2,
    title: "Maintenance Invoice #1234",
    type: "Rental Agreement",
    linkedTo: "Maintenance Ticket: #MNT-123",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 3,
    title: "Annual Property Report 2023",
    type: "Rental Agreement",
    linkedTo: "Parkside Villas",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 4,
    title: "Tenant ID - John Do",
    type: "Rental Agreement",
    linkedTo: "John Doe / Unit B-12",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 5,
    title: "Lease Termination Letter - Unit 6B",
    type: "Rental Agreement",
    linkedTo: "Lisa Chen / Unit 6B",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 6,
    title: "Contractor Agreement - Plumbing Co.",
    type: "Rental Agreement",
    linkedTo: "Maintenance Ticket: #MNT-1187",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 7,
    title: "Fire Safety Certificate - Block A",
    type: "Invoice",
    linkedTo: "Property: Riverside Heights / Block A",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 8,
    title: "Listing Photos - Unit 2C",
    type: "Report",
    linkedTo: "Listing: Unit 2C",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 9,
    title: "Tenant ID - John Doe",
    type: "ID Document",
    linkedTo: "Maintenance Ticket: #MNT-123",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 10,
    title: "Property Document",
    type: "Letter",
    linkedTo: "Maintenance Ticket: #MNT-123",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
  {
    id: 11,
    title: "Property Document",
    type: "Contract",
    linkedTo: "Maintenance Ticket: #MNT-123",
    uploadDate: "04/14/2012",
    uploadedBy: "Sarah Johnson",
  },
];

type SortableKeys = keyof Document;

const DocumentTable: React.FC = () => {
  const [sortKey, setSortKey] = useState<SortableKeys>("title");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const headerCheckboxRef = useRef<HTMLInputElement>(null);
  const router = useRouter()
  const handleDetailNavigation = () => {
    router.push("/document-details")
  }

  useEffect(() => {
    // This effect handles the indeterminate state of the header checkbox
    if (headerCheckboxRef.current) {
      const numSelected = selectedRows.length;
      const totalRows = dummyDocuments.length;
      headerCheckboxRef.current.indeterminate =
        numSelected > 0 && numSelected < totalRows;
    }
  }, [selectedRows]);

  const handleSort = (key: SortableKeys) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedData = useMemo(() => {
    return [...dummyDocuments].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (sortKey === "uploadDate") {
        return sortOrder === "asc"
          ? new Date(aVal).getTime() - new Date(bVal).getTime()
          : new Date(bVal).getTime() - new Date(aVal).getTime();
      }
      return sortOrder === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [sortKey, sortOrder]);

  const paginatedData = useMemo(() => {
    return sortedData.slice(
      (currentPage - 1) * entriesPerPage,
      currentPage * entriesPerPage
    );
  }, [sortedData, currentPage, entriesPerPage]);

  const handleSelectRow = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRows(dummyDocuments.map((doc) => doc.id));
    } else {
      setSelectedRows([]);
    }
  };

  const headers: { key: SortableKeys; label: string }[] = [
    { key: "title", label: "Document Title" },
    { key: "type", label: "Type" },
    { key: "linkedTo", label: "Linked To" },
    { key: "uploadDate", label: "Upload Date" },
    { key: "uploadedBy", label: "Uploaded By" },
  ];

  return (
    <div className="overflow-x-auto bg-white p-4 rounded-lg">
      <table className="min-w-full table-auto text-left">
        <thead className="bg-[#F7F8FA]">
          <tr>
            <th className="p-4 w-4">
              <input
                ref={headerCheckboxRef}
                type="checkbox"
                className="form-checkbox h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                onChange={handleSelectAll}
                checked={
                  dummyDocuments.length > 0 &&
                  selectedRows.length === dummyDocuments.length
                }
              />
            </th>
            {headers.map((header) => (
              <th
                key={header.key}
                className="p-4 font-semibold text-sm text-gray-600 cursor-pointer"
                onClick={() => handleSort(header.key)}
              >
                <span className="flex items-center gap-2">
                  {header.label} <ChevronsUpDownIcon size={16} />
                </span>
              </th>
            ))}
            <th className="p-4 font-semibold text-sm text-gray-600">Action</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((doc, index) => (
            // Corrected alternating row color logic
            <tr
              key={doc.id}
              className={`${index % 2 === 0 ? "bg-white" : "bg-[#F7F8FA]"}`}
            >
              <td className="p-4">
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  checked={selectedRows.includes(doc.id)}
                  onChange={() => handleSelectRow(doc.id)}
                />
              </td>
              <td className="p-4 font-medium text-sm text-gray-900">
                {doc.title}
              </td>
              <td className="p-4 text-sm text-gray-700">{doc.type}</td>
              <td className="p-4 text-sm text-gray-700">{doc.linkedTo}</td>
              <td className="p-4 text-sm text-gray-700">{doc.uploadDate}</td>
              <td className="p-4 text-sm text-gray-700">{doc.uploadedBy}</td>
              <td className="p-4">
                <div className="flex items-center gap-2">
                  {/* Corrected button styles to match image */}
                  <button onClick={handleDetailNavigation} className="w-9 h-9 rounded-md bg-[#E9F0FF] flex items-center justify-center cursor-pointer">
                    <DocumentEye />
                  </button>
                  <button className="w-9 h-9 rounded-md bg-[#EBFDF4] flex items-center justify-center cursor-pointer">
                    <DocumentDownload />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(dummyDocuments.length / entriesPerPage)}
        entriesPerPage={entriesPerPage}
        setEntriesPerPage={setEntriesPerPage}
        setCurrentPage={setCurrentPage}
        totalItems={dummyDocuments.length}
      />
    </div>
  );
};

export default DocumentTable;
