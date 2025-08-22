"use client";
import Button from "@/common/Button";
import Header from "@/components/Dashboard/Header";
import LocationProperty from "@/components/PropertyUnits/LocationProperty";
import React, { Suspense, useEffect } from "react";
import BasicProperty from "@/assests/proptyunits/basicProperty.svg";
// import Service from "@/assests/proptyunits/service.svg";
// import Structual from "@/assests/proptyunits/structual.svg";
// import Legal from "@/assests/proptyunits/legal.svg";
import Financial from "@/assests/proptyunits/financial.svg";
// import Units from "@/assests/proptyunits/units.svg";
import Archieve from "@/assests/proptyunits/archieve2.svg";
import { GoPencil } from "react-icons/go";
import PropertyGroup from "@/components/PropertyUnits/PropertyGroup";
import StackedBarChart from "@/components/PropertyUnits/StackedBarChart";
import Heading from "@/components/PropertyUnits/Heading";
// import DataTable from "@/components/PropertyUnits/DataTable";
// import { getPropertyById } from "@/lib/features/propertyData/propertyDataSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { useRouter, useSearchParams } from "next/navigation";
// import { UnitData } from "@/types/tenants";
import AssignedPropertyImages from "@/components/PropertyUnits/AssignedPropertyImages";
import Avatar from "@/assests/tenants/Avatar";
import Upload from "@/assests/tenants/Upload";
import File from "@/assests/tenants/File";
import Wallet from "@/assests/tenants/Wallet";
import { getTenantById } from "@/lib/features/tenant/tenantSlice";
import { formatDate, getFloorLabel } from "@/utils";
import Loader from "@/common/Loader";

const rentalData = [
  {
    label: "Rental Income Generated",
    value: "$1,25,000 USD",
    borderColor: "#121415",
  },
  {
    label: "Monthly Rental Income",
    value: "$1,25,000 USD",
    borderColor: "#5472FF",
  },
];
const data = {
  "PRODUCT A": [48000, 50000, 52000, 54000, 56000],
  "PRODUCT B": [2000, 3000, 3000, 4000, 4000],
  // "PRODUCT C": [2000, 2000, 2000, 3000, 3000],
  // Add more products if needed
};
const TenantDetail = () => {
  const searchParams = useSearchParams();
  const tenantID = searchParams?.get("id");
  //console.log("tenantID", tenantID);
  const router = useRouter();

  const dispatch = useAppDispatch();
  const { currentTenant } = useAppSelector((state) => state.tenant);
  //console.log("currentTenant", currentTenant);
  const property = {
    title: currentTenant?.property.address || "",
    location: `${currentTenant?.property.address}, ${currentTenant?.property.postalCode}, ${currentTenant?.property.location}`,
    beds: 2,
    baths: 3,
    area: "24m",
  };
  const personalDetails = [
    { profilePhoto: currentTenant?.imageUrl || "/tenantProfile.png" },
    {
      propertyName: "Full Name:",
      propertyValue: currentTenant?.name || "",
    },
    {
      propertyName: "Email Address:",
      propertyValue: currentTenant?.email || "",
    },
    {
      propertyName: "Phone Number:",
      propertyValue: currentTenant?.phone || "",
    },
    {
      propertyName: "Date of Birth:",
      propertyValue:
        (currentTenant?.dob && formatDate(currentTenant?.dob)) ||
        "",
    },
    {
      propertyName: "National ID:",
      propertyValue: currentTenant?.nationalId || "",
    },
    {
      propertyName: "Emergency Contact:",
      propertyValue: currentTenant?.emergencyContact || "",
    },
  ];
  const structualInfo = [
    {
      propertyName: "Monthly Rent:",
      propertyValue: `$ ${currentTenant?.monthlyRent}` || "",
    },
    {
      propertyName: "Utility Prepayment:",
      propertyValue: `$ ${currentTenant?.utilityPayment}` || "",
    },
    {
      propertyName: "Deposit Amount:",
      propertyValue: `$ ${currentTenant?.depositAmount}` || "",
    },
    // { propertyName: "Heating System:", propertyValue: "Yes" },
    {
      propertyName: "Deposit Paid:",
      propertyValue: ` ${currentTenant?.depositPaid}` || "",
    },
    {
      propertyName: "Bank Name:",
      propertyValue: ` ${currentTenant?.bankName}` || "",
    },
    {
      propertyName: "IBAN:",
      propertyValue: ` ${currentTenant?.iban}` || "",
    },
    {
      propertyName: "Payment Method:",
      propertyValue: ` ${currentTenant?.paymentMethod}` || "",
    },
  ];
  const contractInformation = [
    {
      propertyName: "Unit Assignment:",
      propertyValue:
        `${getFloorLabel(currentTenant?.unit.dwelling.multipleFloor)} ${
          currentTenant?.unit.subcategory
        }` || "",
    },
    {
      propertyName: "Lease Type:",
      propertyValue: currentTenant?.leaseType || "",
    },
    {
      propertyName: "Duration:",
      propertyValue: currentTenant?.duration || "",
    },
    {
      propertyName: "Start Date:",
      propertyValue:
        (currentTenant?.startDate &&
          formatDate(currentTenant?.startDate)) ||
        "",
    },
    {
      propertyName: "End Date:",
      propertyValue:
        (currentTenant?.startDate &&
          formatDate(currentTenant?.endDate)) ||
        "",
    },
    {
      propertyName: "Notice Period:",
      propertyValue: currentTenant?.noticePeriod || "",
    },
  ];
  const filesUrls = currentTenant?.filesUrls;

  const legalContract = [
    {
      files: filesUrls?.map((url) => {
        const fileName = decodeURIComponent(
          url.split("/").pop()?.split("_").slice(1).join("_") || ""
        );
        return { fileName, url };
      }),
    },
  ];

  useEffect(() => {
    if (tenantID) {
      dispatch(getTenantById(tenantID));
    }
  }, [tenantID, dispatch]);

  return (
    <div className='w-full h-full p-4'>
      <Header
        heading='Tenant Details'
        subHeading='Here you can see details of your selected tenant.'
        backbutton={true}
      />
      <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] my-4'>
        <Heading
          name='Property Units'
          icon={<BasicProperty />}
          showButton={false}
        />
        <div className='pt-4 pb-4'>
          <div className='h-px bg-[#DFE5E8] w-full' />
        </div>
        <AssignedPropertyImages
          images={[
            "/propertyUnits2.png",
            "/propertyUnits3.png",
            "/propertyUnits3.png",
            "/propertyUnits3.png",
            "/propertyUnits3.png",
            "/propertyUnits3.png",
            "/propertyUnits3.png",
            "/propertyUnits3.png",
            "/propertyUnits3.png",
          ]}
        />
      </div>

      <div className='flex flex-wrap gap-4'>
        <Button
          typeStyle='type3'
          width='w-full md:w-[calc(50%-0.5rem)]'
          onClick={() => {
            router.push(`/update-tenant?id=${tenantID}`);
          }}
        >
          <GoPencil size={28} color='#0016B2' /> Edit Tenant
        </Button>
        <Button typeStyle='type6' width='w-full md:w-[calc(50%-0.5rem)]'>
          <Archieve /> Mark Tenant As Archived
        </Button>
      </div>

      <div className='flex flex-wrap gap-4'>
        <div className='w-full md:w-[calc(50%-0.5rem)]'>
          <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
            <Heading
              name='Unit Assignment'
              icon={<BasicProperty />}
              showButton={false}
            />
            <div className='pt-4 pb-4'>
              <div className='h-px bg-[#DFE5E8] w-full' />
            </div>

            <LocationProperty
              area={property.area}
              baths={property.baths}
              beds={property.beds}
              location={property.location}
              title={property?.title}
            />
          </div>
          <PropertyGroup
            title='Personal Details'
            icon={
              <div className='w-8 h-8 rounded-[8px] bg-[#ECEFFF] flex items-center justify-center'>
                <Avatar width='18' height='18' color='#5472FF' />
              </div>
            }
            items={personalDetails}
            chunkSize={2}
          />
          <PropertyGroup
            title='Legal & Contract Info'
            icon={
              <div className='w-8 h-8 rounded-[8px] bg-[#ECEFFF] flex items-center justify-center'>
                <Upload width='22' height='18' color='#5472FF' />
              </div>
            }
            items={legalContract}
          />
        </div>
        <div className='w-full md:w-[calc(50%-0.5rem)]'>
          <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
            <Heading name='Financial Record of Tenant' icon={<Financial />} />
            <div className='pt-4'>
              <div className='h-px bg-[#DFE5E8] w-full' />
            </div>
            <div className='flex mt-4 pt-3 pr-4 pb-3 pl-4 gap-[10px] rounded-[12px] bg-[#FBFCFD] border border-[#DFE5E8]'>
              {rentalData.map((item, index) => (
                <div key={index} className='flex-1 flex gap-2 items-start mt-4'>
                  <div
                    className='w-[5px] h-[50px] rounded-full mt-[2px]'
                    style={{ backgroundColor: item.borderColor }}
                  ></div>
                  <div>
                    <p className='font-medium text-xs'>{item.label}</p>
                    <h1 className='font-bold text-base'>{item.value}</h1>
                  </div>
                </div>
              ))}
            </div>

            <StackedBarChart rawSeries={data} baseValue={40000} />
          </div>
          {/* <div className='w-full rounded-[16px] gap-[12px] border border-[#DFE5E8] p-[24px] mt-4'>
            <Heading
              name='Property Units'
              icon={<Units />}
              showButton={false}
            />
            <div className='pt-4 pb-4'>
              <div className='h-px bg-[#DFE5E8] w-full' />
            </div>
            <DataTable data={mappedUnitData} />
          </div> */}
          <PropertyGroup
            title='Contract Information'
            icon={
              <div className='w-8 h-8 rounded-[8px] bg-[#ECEFFF] flex items-center justify-center'>
                <File width='22' height='18' color='#5472FF' />
              </div>
            }
            items={contractInformation}
          />{" "}
          <PropertyGroup
            title='Rent & Payment Setup'
            icon={
              <div className='w-8 h-8 rounded-[8px] bg-[#ECEFFF] flex items-center justify-center'>
                <Wallet width='22' height='18' color='#5472FF' />
              </div>
            }
            items={structualInfo}
          />
        </div>
      </div>
    </div>
  );
};

const TenantDetailPage = () => {
  return (
    <Suspense
      fallback={
        <Loader className='absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50' />
      }
    >
      <TenantDetail />
    </Suspense>
  );
};

export default TenantDetailPage;
