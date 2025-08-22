"use client";
// import Checkbox from "@/common/Checkbox";
import { Trash, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  updateProperty,
  deleteProperty,
  updateSubcategory,
} from "@/lib/features/building/buildingSlice";
import { RentalPropertyForm } from "@/types/propertyTypes";

interface RentalFormProps {
  buildingId: string;
  properties: RentalPropertyForm[];
}

const RentalForm = ({  properties }: RentalFormProps) => {
  const dispatch = useAppDispatch();
  const { formState } = useAppSelector((state) => state.building);
  const [dropdownOpenIndex, setDropdownOpenIndex] = useState<number | null>(
    null
  );

  const subcategoryOptions = [
    {
      section: "Reside",
      options: ["Apartment", "Maisonette", "Attic/Roof Apartment"],
    },
    {
      section: "Parking",
      options: ["Uncovered Parking Space", "Covered Parking Space"],
    },
    { section: "Business", options: ["Office", "Retail Space", "Studio"] },
    { section: "Warehouse", options: ["Warehouse"] },
    { section: "Other", options: ["Other"] },
  ];

  const getFloorLabel = (floor: string) => {
    const floorNum = parseInt(floor, 10);
    const suffix = (n: number) => {
      const abs = Math.abs(n);
      if (abs % 100 >= 11 && abs % 100 <= 13) return `${abs}th`;
      switch (abs % 10) {
        case 1:
          return `${abs}st`;
        case 2:
          return `${abs}nd`;
        case 3:
          return `${abs}rd`;
        default:
          return `${abs}th`;
      }
    };
    if (floorNum === 0) return "Ground Floor";
    if (floorNum > 0) return `${suffix(floorNum)} Floor`;
    return `${suffix(floorNum)} Basement`;
  };

  const handleInputChange = <K extends keyof RentalPropertyForm["dwelling"]>(
    index: number,
    field: K,
    value: RentalPropertyForm["dwelling"][K]
  ) => {
    const property = properties[index];
    if (property) {
      const updated = {
        ...property,
        dwelling: {
          ...property.dwelling,
          [field]: value,
        },
      };
      dispatch(updateProperty(updated));

      // Update global subcategory state if this is the subcategory field
      if (field === "subcategory") {
        dispatch(
          updateSubcategory({
            propertyId: property.id,
            subcategory: value as string,
          })
        );
      }
    }
  };

  const handleEWIDChange = (index: number, value: string) => {
    const property = properties[index];
    if (property) {
      const updated = {
        ...property,
        EWID: value,
      };
      dispatch(updateProperty(updated));
    }
  };

  const handleDeleteUnit = (index: number) => {
    if (confirm("Are you sure you want to delete this property?")) {
      dispatch(
        deleteProperty(
           properties[index].id,
        )
      );
    }
  };

  return (
    <div>
      {properties.map((property, index) => (
        <div
          key={property.id}
          className='rounded-[16px] m-8 border-2 border-[#DFE5E8] bg-[#FDFDFE]'
        >
          <div className='flex justify-between items-center h-[64px] font-bold text-lg text-blue-500 px-[24px] bg-gradient-to-r from-[#F2F2F2] to-[#D1CCCC] rounded-tl-lg rounded-tr-lg'>
            <div>
              {/* <Checkbox/>   */}
              {property.dwelling.noOfHabitableRooms}-room{" "}
              {formState.subcategories[property.id]}{" "}
              {getFloorLabel(property.dwelling.multipleFloor)}
            </div>
            <button
              type='button'
              onClick={() => handleDeleteUnit(index)}
              className='flex items-center gap-1 text-red-500 font-bold text-sm'
            >
              <Trash size={18} />
              Delete
            </button>
          </div>

          <div className='flex m-8 gap-2'>
            {/* Subcategory Dropdown */}
            <div className='w-full max-w-[150px] min-w-[100px] mb-4 relative'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Subcategory
              </label>
              <button
                type='button'
                onClick={() =>
                  setDropdownOpenIndex(
                    dropdownOpenIndex === index ? null : index
                  )
                }
                className='w-full h-[44px] px-3 py-2 border border-gray-300 rounded-md text-left bg-white'
              >
                {formState.subcategories[property.id] || "Select a subcategory"}
              </button>

              {dropdownOpenIndex === index && (
                <div className='absolute z-10 bg-white border border-gray-300 rounded-md w-full max-h-[300px] overflow-auto shadow-lg mt-1'>
                  {subcategoryOptions.map((section, i) => (
                    <div key={i}>
                      <div className='px-4 py-2 font-semibold text-gray-700 bg-gray-100'>
                        {section.section}
                      </div>
                      {section.options.map((option, j) => (
                        <div
                          key={j}
                          className='px-4 py-2 hover:bg-blue-100 cursor-pointer text-sm'
                          onClick={() => {
                            handleInputChange(index, "subcategory", option);
                            setDropdownOpenIndex(null);
                          }}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Number of Rooms */}
            <div>
              <label htmlFor='noOfHabitableRooms'>Number of Rooms</label>
              <div className='relative w-[150px] mb-4'>
                <button
                  type='button'
                  className='h-[44px] absolute left-0 top-1/2 -translate-y-1/2 px-3 py-2 text-white bg-blue-500 rounded-l-md'
                  onClick={() =>
                    handleInputChange(
                      index,
                      "noOfHabitableRooms",
                      Math.max(
                        0,
                        parseFloat(property.dwelling.noOfHabitableRooms) - 0.5
                      ).toString()
                    )
                  }
                >
                  <Minus size={18} />
                </button>
                <input
                  type='number'
                  step='0.5'
                  className='w-full h-[44px] text-center px-10 py-2 border border-gray-300 rounded-md'
                  value={property.dwelling.noOfHabitableRooms}
                  onChange={(e) =>
                    handleInputChange(
                      index,
                      "noOfHabitableRooms",
                      e.target.value
                    )
                  }
                />
                <button
                  type='button'
                  className='absolute h-[44px] right-0 top-1/2 -translate-y-1/2 px-3 py-2 text-white bg-blue-500 rounded-r-md'
                  onClick={() =>
                    handleInputChange(
                      index,
                      "noOfHabitableRooms",
                      (
                        parseFloat(property.dwelling.noOfHabitableRooms) + 0.5
                      ).toString()
                    )
                  }
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Floor */}
            <div>
              <label htmlFor='floor'>Floor</label>
              <div className='relative w-[150px] mb-4'>
                <button
                  type='button'
                  className='h-[44px] absolute left-0 top-1/2 -translate-y-1/2 px-3 py-2 text-white bg-blue-500 rounded-l-md'
                  onClick={() =>
                    handleInputChange(
                      index,
                      "multipleFloor",
                      (
                        parseInt(property.dwelling.multipleFloor, 10) - 1
                      ).toString()
                    )
                  }
                >
                  <Minus size={18} />
                </button>
                <input
                  type='number'
                  className='w-full h-[44px] text-center px-10 py-2 border border-gray-300 rounded-md'
                  value={property.dwelling.multipleFloor}
                  onChange={(e) =>
                    handleInputChange(index, "multipleFloor", e.target.value)
                  }
                />
                <button
                  type='button'
                  className='absolute h-[44px] right-0 top-1/2 -translate-y-1/2 px-3 py-2 text-white bg-blue-500 rounded-r-md'
                  onClick={() =>
                    handleInputChange(
                      index,
                      "multipleFloor",
                      (
                        parseInt(property.dwelling.multipleFloor, 10) + 1
                      ).toString()
                    )
                  }
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
            {/* Administrative Dwelling No */}
            <div className='w-full max-w-[150px] min-w-[100px] mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Designation
              </label>
              <input
                type='text'
                className='w-full h-[44px] px-3 py-2 border border-gray-300 rounded-md'
                value={`${formState.subcategories[property.id]} ${
                  property.dwelling.multipleFloor
                }`}
                onChange={(e) =>
                  handleInputChange(index, "designation", e.target.value)
                }
              />
            </div>
            {/* Surface Area */}
            <div className='w-full max-w-[150px] min-w-[80px] mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Area
              </label>
              <input
                type='text'
                className='w-full h-[44px] px-3 py-2 border border-gray-300 rounded-md'
                value={property.dwelling.surfaceAreaOfDwelling}
                onChange={(e) =>
                  handleInputChange(
                    index,
                    "surfaceAreaOfDwelling",
                    e.target.value
                  )
                }
              />
            </div>

            {/* EWID */}
            <div className='w-full max-w-[150px] min-w-[80px] mb-4'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                EWID
              </label>
              <input
                type='text'
                className='w-full h-[44px] px-3 py-2 border border-gray-300 rounded-md'
                value={property.EWID}
                onChange={(e) => handleEWIDChange(index, e.target.value)}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RentalForm;
