// "use client";
// import Button from "@/common/Button";
// import Header from "@/components/Dashboard/Header";
// // import Heading from "@/components/PropertyUnits/Heading";
// import LocationProperty from "@/components/PropertyUnits/LocationProperty";
// import React, { useEffect } from "react";
// import BasicProperty from "@/assests/proptyunits/basicProperty.svg";
// // import Service from "@/assests/proptyunits/service.svg";
// import Structual from "@/assests/proptyunits/structual.svg";
// // import Legal from "@/assests/proptyunits/legal.svg";
// // import Financial from "@/assests/proptyunits/financial.svg";
// import Units from "@/assests/proptyunits/units.svg";
// import Archieve from "@/assests/proptyunits/archieve2.svg";
// import { GoPencil } from "react-icons/go";
// import PropertyGroup from "@/components/PropertyUnits/PropertyGroup";
// // import StackedBarChart from "@/components/PropertyUnits/StackedBarChart";
// import Heading from "@/components/PropertyUnits/Heading";
// import DataTable from "@/components/PropertyUnits/DataTable";
// import Image from "next/image";
// import { getPropertyById } from "@/lib/features/propertyData/propertyDataSlice";
// import { useAppDispatch, useAppSelector } from "@/lib/hooks";
// import { useSearchParams } from "next/navigation";

// // const serviceMaintenance = [
// //   { propertyName: "Service Contracts:", propertyValue: "Caretaker" },
// //   { propertyName: "Maintenance Frequency:", propertyValue: "The Soth" },
// //   { propertyName: "Service Provider:", propertyValue: "Jame Welson" },
// // ];

// // const legalContract = [
// //   { propertyName: "Contract Start Date:", propertyValue: "Apr 14, 2025" },
// //   { propertyName: "Contract End Date:", propertyValue: "Apr 14, 2025" },
// //   // {
// //   //   files: [
// //   //     { fileName: "Ownership_Stucture.pdf" },
// //   //     { fileName: "Ownership_Stucture.pdf" },
// //   //   ],
// //   // },
// // ];
// interface UnitData {
//   unitType: string;
//   Floor: string;
//   Area: string;
//   Rooms: string;
// }
// // const unitData: UnitData[] = [
// //   { unitType: "Studio", Floor: "1", Area: "450", Rooms: "1" },
// //   { unitType: "AHK", Floor: "3", Area: "950", Rooms: "3" },
// //   { unitType: "BHK", Floor: "2", Area: "620", Rooms: "2" },
// //   { unitType: "Penthouse", Floor: "10", Area: "1500", Rooms: "5" },
// //   { unitType: "CBHK", Floor: "5", Area: "1200", Rooms: "10" },
// //   { unitType: "2BHK", Floor: "4", Area: "800", Rooms: "2" },
// //   { unitType: "3BHK", Floor: "6", Area: "1100", Rooms: "3" },
// //   { unitType: "1RK", Floor: "7", Area: "500", Rooms: "1" },
// //   { unitType: "4BHK", Floor: "8", Area: "1350", Rooms: "4" },
// //   { unitType: "Duplex", Floor: "9", Area: "1600", Rooms: "6" },
// //   { unitType: "Studio", Floor: "11", Area: "400", Rooms: "1" },
// //   { unitType: "1BHK", Floor: "2", Area: "550", Rooms: "1" },
// //   { unitType: "2.5BHK", Floor: "3", Area: "900", Rooms: "2" },
// //   { unitType: "Garden Suite", Floor: "1", Area: "1400", Rooms: "4" },
// //   { unitType: "Loft", Floor: "12", Area: "700", Rooms: "2" },
// //   { unitType: "Studio XL", Floor: "6", Area: "600", Rooms: "1" },
// //   { unitType: "Penthouse", Floor: "14", Area: "1700", Rooms: "6" },
// //   { unitType: "Compact 2BHK", Floor: "4", Area: "750", Rooms: "2" },
// //   { unitType: "Luxury Suite", Floor: "15", Area: "1800", Rooms: "5" },
// //   { unitType: "1.5BHK", Floor: "5", Area: "680", Rooms: "2" },
// //   { unitType: "Sky Villa", Floor: "20", Area: "2200", Rooms: "7" },
// //   { unitType: "Mini Studio", Floor: "1", Area: "390", Rooms: "1" },
// //   { unitType: "Family Flat", Floor: "8", Area: "1250", Rooms: "4" },
// //   { unitType: "Shared Unit", Floor: "3", Area: "650", Rooms: "3" },
// //   { unitType: "Townhouse", Floor: "2", Area: "1450", Rooms: "5" },
// //   { unitType: "4.5BHK", Floor: "17", Area: "1550", Rooms: "5" },
// //   { unitType: "Smart Unit", Floor: "6", Area: "480", Rooms: "1" },
// //   { unitType: "Executive Suite", Floor: "13", Area: "1650", Rooms: "5" },
// //   { unitType: "Convertible", Floor: "7", Area: "720", Rooms: "2" },
// //   { unitType: "Green Flat", Floor: "9", Area: "1000", Rooms: "3" },
// // ];
// // const rentalData = [
// //   {
// //     label: "Current Actual Rental Income",
// //     value: "$85,000 USD",
// //     borderColor: "#121415",
// //   },
// //   {
// //     label: "Target Monthly Rental Income",
// //     value: "$1,25,000 USD",
// //     borderColor: "#5472FF",
// //   },
// //   {
// //     label: "Annual Maintenance Cost",
// //     value: "$25,000 USD",
// //     borderColor: "#FF453A",
// //   },
// // ];

// const PropertyDetailPage = () => {
//   const searchParams = useSearchParams();
//   const propertyID = searchParams?.get("id");
//   //console.log("propertyID", propertyID);
//   const dispatch = useAppDispatch();
//   const {
//     selectedProperty,
//     // isDataFound,
//     // loading: propertyLoading,
//   } = useAppSelector((state) => state.propertyData);
//   //console.log("selectedProperty", selectedProperty);
//   const property = {
//     title: selectedProperty?.basicInfo?.street || "",
//     location: `${selectedProperty?.basicInfo?.street || ""}, ${
//       selectedProperty?.basicInfo?.postalCode || ""
//     }, ${selectedProperty?.basicInfo?.location || ""}`,
//     beds: 2,
//     baths: 3,
//     area: "24m",
//   };
//   const basicProperty = [
//   { propertyName: "Property Name:", propertyValue: `${selectedProperty?.basicInfo?.street}`|| "" },
//   // { propertyName: "Owner Name:", propertyValue: "The Soth" },
//   // { propertyName: "Property Type:", propertyValue: "Residential" },
//   { propertyName: "Street:", propertyValue: `${selectedProperty?.buildings[0]?.street}`|| "" },
//   { propertyName: "City:", propertyValue: `${selectedProperty?.basicInfo?.location}`|| "" },
//   { propertyName: "Zip:", propertyValue: `${selectedProperty?.basicInfo?.postalCode}`|| ""  },
//   {
//     propertyName: "Property Address:",
//     propertyValue:
//       `${selectedProperty?.basicInfo?.address}`|| "" ,
//   },
// ];
// const structualInfo = [
//   { propertyName: "Property Year Built:", propertyValue: `${selectedProperty?.buildings[0]?.yearOfConstruction}`  },
//   { propertyName: "Number of Floors:", propertyValue: `${selectedProperty?.buildings[0]?.numberOfFloors}` },
//   { propertyName: "Building Type:", propertyValue: `${selectedProperty?.buildings[0]?.floorData[0]?.subcategory}` },
//   // { propertyName: "Heating System:", propertyValue: "Yes" },
//   { propertyName: "Year of Last Renovation:", propertyValue: "None" },
// ];
// const mappedUnitData: UnitData[] = selectedProperty?.buildings
//   ?.flatMap(building =>
//     building.floorData?.map(floor => ({
//       unitType: floor.subcategory || "",
//       Floor: floor.dwelling.floor || "",
//       Area: floor.dwelling.surfaceAreaOfDwelling || "",
//       Rooms: floor.dwelling.noOfHabitableRooms || "",
//     })) || []
//   ) ?? [];

// //console.log("Mapped Unit Data:", mappedUnitData);

//   useEffect(() => {
//     if (propertyID) {
//       dispatch(getPropertyById(propertyID));
//     }
//   }, [propertyID, dispatch]);
//   return (
//     <div>
//       <Header
//         heading='Property Details'
//         subHeading='Here you can see details of your selected property.'
//         backbutton={true}
//       />
//       <div className='flex gap-2 mb-4'>
//         <Image
//           src='/propertyUnits2.png'
//           alt='profile picture'
//           width={420}
//           height={380}
//           sizes='auto'
//           className='rounded-[16px]'
//         />
//         <Image
//           src='/propertyUnits3.png'
//           alt='profile picture'
//           width={420}
//           height={380}
//           sizes='auto'
//           className='rounded-[16px]'
//         />
//         <div className='flex gap-2 flex-col'>
//           <Image
//             src='/propertyUnits3.png'
//             alt='profile picture'
//             width={200}
//             height={200}
//             sizes='auto'
//             className='rounded-[16px] '
//           />
//           <Image
//             src='/propertyUnits3.png'
//             alt='profile picture'
//             width={200}
//             height={200}
//             sizes='auto'
//             className='rounded-[16px] '
//           />
//         </div>
//         <div className='flex gap-2 flex-col'>
//           <Image
//             src='/propertyUnits3.png'
//             alt='profile picture'
//             width={200}
//             height={200}
//             sizes='auto'
//             className='rounded-[16px] '
//           />
//           <Image
//             src='/propertyUnits3.png'
//             alt='profile picture'
//             width={200}
//             height={200}
//             sizes='auto'
//             className='rounded-[16px] '
//           />
//         </div>
//       </div>
//       <div className='flex flex-wrap gap-4'>
//         <Button typeStyle='type3' width='w-full md:w-[calc(50%-0.5rem)]'>
//           <GoPencil size={28} color='#0016B2' /> Edit Property
//         </Button>
//         <Button typeStyle='type6' width='w-full md:w-[calc(50%-0.5rem)]'>
//           <Archieve /> Mark Property As Archived
//         </Button>
//       </div>

//       <div className='flex flex-wrap gap-4'>
//         <div className='w-full md:w-[calc(50%-0.5rem)]'>
//           <div className='w-full h-[136px] rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
//             <LocationProperty
//               area={property.area}
//               baths={property.baths}
//               beds={property.beds}
//               location={property.location}
//               title={property.title}
//             />
//           </div>
//           <PropertyGroup
//             title='Basic Property Details'
//             icon={<BasicProperty />}
//             items={basicProperty}
//           />
//           {/* <PropertyGroup
//             title='Service & Maintenance'
//             icon={<Service />}
//             items={serviceMaintenance}
//           />{" "} */}
//           <PropertyGroup
//             title='Structural Information'
//             icon={<Structual />}
//             items={structualInfo}
//           />
//           {/* <PropertyGroup
//             title='Legal & Contract Info'
//             icon={<Legal />}
//             items={legalContract}
//           /> */}
//         </div>
//         <div className='w-full md:w-[calc(50%-0.5rem)]'>
//           {/* <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
//             <Heading name='Financial Data' icon={<Financial />} />
//             <div className='pt-4'>
//               <div className='h-px bg-[#DFE5E8] w-full' />
//             </div>
//             <div className='flex mt-4 pt-3 pr-4 pb-3 pl-4 gap-[10px] rounded-[12px] bg-[#FBFCFD] border border-[#DFE5E8]'>
//               {rentalData.map((item, index) => (
//                 <div key={index} className='flex-1 flex gap-2 items-start mt-4'>
//                   <div
//                     className='w-[5px] h-[50px] rounded-full mt-[2px]'
//                     style={{ backgroundColor: item.borderColor }}
//                   ></div>
//                   <div>
//                     <p className='font-medium text-xs'>{item.label}</p>
//                     <h1 className='font-bold text-base'>{item.value}</h1>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <StackedBarChart />
//           </div> */}
//           <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
//             <Heading name='Property Units' icon={<Units />} showButton={false} />
//             <div className='pt-4 pb-4'>
//               <div className='h-px bg-[#DFE5E8] w-full' />
//             </div>
//             <DataTable data={mappedUnitData} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PropertyDetailPage;
import React from "react";

const PropertyDetailPage = () => {
  return <div>PropertyDetailPage</div>;
};

export default PropertyDetailPage;
