// /* eslint-disable @typescript-eslint/no-unused-vars */
// import React, { useState } from "react";
// import Stepper from "@/components/onBoarding/Stepper";
// import Button from "@/common/Button";
// import Input from "@/common/Input";
// import OnPropertyImage from "@/components/onBoarding/OnPropertyImage";
// import Dropdown from "@/assests/dropdown.svg";
// import Address from "@/assests/location.svg";
// import Dollar from "@/assests/dollar.svg";
// import DataTable from "./DataTable";
// import { useAppSelector } from "@/lib/hooks";
// type StepStatus = "completed" | "current" | "next";
// interface Step {
//   status: StepStatus;
// }
// //2nd step
// const propertyImages = [
//   {
//     image: "/property1.png",
//   },
//   {
//     image: "/property2.png",
//   },
// ];

// const AddUnits = () => {
//   const [stepsStepper, setStepsStepper] = useState<Step[]>([
//     { status: "completed" },
//     { status: "completed" },
//     { status: "current" },
//     { status: "next" },
//   ]);
//   const { data, loading, error } = useAppSelector((state) => state.building);
//   //console.log("data", data.maddResponse.buildingList.buildingItem);
//   const root =data.maddResponse.buildingList.buildingItem;
//   return (
//     <>
//       <div className='mb-6'>
//         <Stepper steps={stepsStepper} />
//       </div>

//       <DataTable>
//         <div className='min-w-full flex h-[64px] gap-[12px] p-[24px] bg-gradient-to-r from-[#5472FF] to-[#324499] rounded-tl-lg rounded-tr-lg'>
//           {root.buildingEntranceList.buildingEntranceItem?.[0].buildingEntrance.street.streetNameList.streetNameItem.descriptionLong} {root.buildingEntranceList.buildingEntranceItem?.[0].buildingEntrance.buildingEntranceNo}
//         </div>
//         <div className='flex m-4 gap-2'>
//           <Input
//             label='EGID'
//             type='text'
//             width='w-full  lg:min-w-[220px]'
//             className='mb-4'
//             value={root.EGID}
//           />
//           <Input
//             label='Street'
//             type='text'
//             width='w-full  lg:min-w-[220px]'
//             className='mb-4'
//             required
//             value={root.buildingEntranceList.buildingEntranceItem?.[0].buildingEntrance.street.streetNameList.streetNameItem.descriptionLong}
//           />
//           <Input
//             label='House number'
//             width='w-full  lg:min-w-[220px]'
//             className='mb-4'
//             required
//             value={root.buildingEntranceList.buildingEntranceItem?.[0].buildingEntrance.buildingEntranceNo}
//           />
//           <Input
//             label='Designation'
//             type='text'
//             width='w-full  lg:min-w-[220px]'
//             required
//             className='mb-4'
//             value={`${root.buildingEntranceList.buildingEntranceItem?.[0].buildingEntrance.street.streetNameList.streetNameItem.descriptionLong} ${root.buildingEntranceList.buildingEntranceItem?.[0].buildingEntrance.buildingEntranceNo}`}
//           />
//           {/* <Input
//             label='Year of construction'
//             type='text'
//             width='w-full  lg:min-w-[220px]'
//             required
//             className='mb-4'

//           />
//           <Input
//             label='First rental'
//             type='text'
//             width='w-full  lg:min-w-[220px]'
//             required
//             className='mb-4'
//           /> */}
//           <Input
//             label='Number of floors'
//             type='text'
//             width='w-full  lg:min-w-[220px]'
//             className='mb-4'
//             required
//             value={root.building.numberOfFloors}
//           />
//         </div>
//         <div className='rounded-[16px] m-8 border-2 border-[#DFE5E8] bg-[#FDFDFE] shadow-[0px_2px_48px_5px_rgba(84,114,255,0.18)]'>
//           <div className='flex  h-[64px] gap-[12px] p-[24px] bg-gradient-to-r from-[#5472FF] to-[#324499] rounded-tl-lg rounded-tr-lg'>
//            {root.buildingEntranceList.buildingEntranceItem?.[0].dwellingList.dwellingItem.dwelling.noOfHabitableRooms}-room apartment {root.buildingEntranceList.buildingEntranceItem?.[0].EDID} floor
//           </div>
//           <div className='flex m-8  gap-2 '>
//             {/* <Input
//               label='Subcategory'
//               type='text'
//               width='w-full  lg:min-w-[220px]'
//               className='mb-4'
//               required
//             /> */}
//             <Input
//               label='Number of Rooms'
//               type='text'
//               width='w-full  lg:min-w-[220px]'
//               className='mb-4'
//               required
//               value={root.buildingEntranceList.buildingEntranceItem?.[0].dwellingList.dwellingItem.dwelling.noOfHabitableRooms}
//             />
//             <Input
//               label='floor'
//               width='w-full  lg:min-w-[220px]'
//               className='mb-4'
//               required
//               value={root.buildingEntranceList.buildingEntranceItem?.[0].EDID}
//             />
//             <Input
//               label='Designation'
//               type='text'
//               width='w-full  lg:min-w-[220px]'
//               required
//               className='mb-4'
//               value={`${root.buildingEntranceList.buildingEntranceItem?.[0].dwellingList.dwellingItem.dwelling.noOfHabitableRooms}-Zi-Wohnung EG`}
//             />
//             <Input
//               label='Area'
//               type='text'
//               width='w-full  lg:min-w-[220px]'
//               required
//               className='mb-4'
//               value={root.buildingEntranceList.buildingEntranceItem?.[0].dwellingList.dwellingItem.dwelling.surfaceAreaOfDwelling}
//             />
//             <Input
//               label='EWID'
//               type='text'
//               width='w-full  lg:min-w-[220px]'
//               className='mb-4'
//               value={root.buildingEntranceList.buildingEntranceItem?.[0].dwellingList.dwellingItem.EWID}
//             />
//           </div>
//         </div>
//       </DataTable>
//       {/* <div className="mb-6">
//       <Button typeStyle='type3' onClick={() => {}} >
//         Import From Template
//       </Button>
//       </div> */}
//       {/* <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full md:w-[500px] lg:w-[582px] max-w-full'>
//         <Input
//           label='Type'
//           icon={<Dropdown />}
//           type='text'
//           placeholder='Select property type'
//           width='w-full  lg:max-w-[220px]'
//           className='mb-4'
//         />
//         <Input
//           label='Size'
//           icon={<Dropdown />}
//           type='text'
//           placeholder='sq ft: Add unit size'
//           className='mb-4'
//           width='w-full  lg:max-w-[220px]'
//         />
//       </div>
//       <Input
//         label='Rent Price'
//         icon={<Dollar />}
//         type='text'
//         placeholder='Add rent price'
//         className='my-4'
//       />
//       <label className='block mb-1 font-medium text-sm my-4'>Unit Images</label>
//       <OnPropertyImage
//         className={"mb-8"}
//         propertyImages={propertyImages}
//         // isUploaded={true}
//       />{" "} */}
//     </>
//   );
// };

// export default AddUnits;
import React from "react";

const AddUnits = () => {
  return <div>AddUnits</div>;
};

export default AddUnits;
