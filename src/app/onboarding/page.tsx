"use client";
import { Suspense, useState } from "react";
import AuthForm from "@/components/Auth/AuthForm";
import Welcome from "@/components/onBoarding/Welcome";
// import ListNewProperty from "@/components/onBoarding/ListNewProperty";
// import AddUnits from "@/components/onBoarding/AddUnits";
// import AssignTenants from "@/components/onBoarding/AssignTenants";
// import SmartSetupSuggestion from "@/components/onBoarding/SmartSetup";
// import ConnectWithChannelCard from "@/components/onBoarding/ConnectWithChannelCard";
// import Whatsapp from "@/assests/whatsapp.svg";
// import Gmail from "@/assests/mail.svg";
// import Google from "@/assests/connectgoole.svg";
// import FinishSetup from "@/components/onBoarding/FinishSetup";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { createProperty } from "@/lib/features/propertyData/propertyDataSlice";
import { useRouter } from "next/navigation";

const steps = [
  {
    title1: "Welcome!",
    title2: (
      <>
        to <span style={{ color: "#0051FF" }}>Deal Closer Pro</span> 👋
      </>
    ),
    description: "Let’s get your properties up and running in minutes.",
    buttontext: "Add property",
  },
  {
    title2: "List New Property",
    description: "Fill out the following details to list new property.",
    buttontext: "Next",
  },
  {
    title2: "Add Units",
    description: "Fill out the following details to list new units.",
    buttontext: "Next",
  },
  {
    title2: "Assign Tenants",
    description: "Fill out the following details to assign tenants.",
    buttontext: "Next",
  },
  {
    title2: "Smart Setup Suggestions",
    description:
      "The master agent has detected some additional steps that will optimize your setup.",
    buttontext: "Next",
  },
  {
    title1: "Connect",
    title2: "Communication Channels",
    description:
      "Enable the Master Agent to manage communication, classify documents, and trigger actions automatically",
    buttontext: "Finish",
  },
  {
    title2: "Smart Setup Suggestions",
    description:
      "The master agent has detected some additional steps that will optimize your setup.",
    buttontext: "Go to dashboard",
  },
];

// const channelCards = [
//   {
//     icon: <Whatsapp />,
//     text: "Connect WhatsApp Business",
//   },
//   {
//     icon: <Gmail />,
//     text: "Connect Email Inbox",
//   },
//   {
//     icon: <Google />,
//     text: "Connect Google Drive",
//   },
// ];
const OnBoarding = () => {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const dispatch = useAppDispatch();
  const { property } = useAppSelector((state) => state.basicInfo);
  const { building, formState } = useAppSelector((state) => state.building);
  // const { selectedProperty } = useAppSelector((state) => state.propertyData);
  // //console.log("selectedProperty", selectedProperty);

  // //console.log("property", property);
  // //console.log("updatedBuildingData", data);
  // //console.log("formData", formData);
  // //console.log("formState:", formState);

  const handleSkipStep = () => {
    setStep(steps.length - 1); // go to last step

  };

  // const handleNextStep = () => {
  //   if (step < steps.length - 1) {
  //     setStep(step + 1); // go to next step
  //   }
  // };
  const handleGetStarted = () => {
    //console.log("OnboardingPage complete. Redirecting...");
    // start the app or route to dashboard
    // alert("Onboarding complete. Redirecting...");
    router.push("/dashboard");
  };
  // const basicInfo = {
  //   address: property?.street || "",
  //   lat: property.lat,
  //   long: property.long,
  //   wkid: property.wkid,
  //   egrid: property.egrid || "",
  //   street: property.street || "",
  //   postalCode: property.postalCode?.split("/")[0] || "",
  //   location: property.location || "",
  //   country: property.country,
  //   mendate: property.mendate,
  //   administrator: property?.administrator,
  // };

  // const buildings = formData.map((building) => {
  //   const {
  //     EGID,
  //     street,
  //     houseNumber,
  //     designation,
  //     yearOfConstruction,
  //     numberOfFloors,
  //     properties,
  //     id: buildingId,
  //   } = building;

  //   const firstRental = formState.firstRentalDates[buildingId] || null;

  //   const floorData =
  //     properties?.map((property) => {
  //       const {
  //         EWID,
  //         dwelling: {
  //           dwellingStatus,
  //           floor,
  //           kitchen,
  //           multipleFloor,
  //           noOfHabitableRooms,
  //           surfaceAreaOfDwelling,
  //           yearOfConstruction: dwellingYearOfConstruction,
  //           designation: dwellingDesignation,
  //           subcategory,
  //         },
  //       } = property;

  //       return {
  //         EWID,
  //         subcategory,
  //         dwelling: {
  //           yearOfConstruction: dwellingYearOfConstruction,
  //           noOfHabitableRooms,
  //           floor,
  //           multipleFloor,
  //           kitchen,
  //           surfaceAreaOfDwelling,
  //           dwellingStatus,
  //           designation: dwellingDesignation,
  //           subcategory, // Ensure subcategory is included
  //           recordModification: {
  //             createDate: "2003-05-03",
  //             updateDate: "2023-11-21",
  //           },
  //         },
  //       };
  //     }) || [];

  //   return {
  //     EGID,
  //     street,
  //     houseNumber,
  //     designation,
  //     yearOfConstruction,
  //     firstRental,
  //     numberOfFloors: numberOfFloors.toString(),
  //     floorData,
  //   };
  // });

  // //console.log("buildings", buildings);
  // //console.log("basicInfo", basicInfo);
  // const propertyData = {
  //   basicInfo: basicInfo,
  //   buildings: buildings,
  // };
  const handleAddProperty = async () => {
    if (!building || !property) return; // Ensure both are defined

    const {
      EGID,
      houseNumber,
      designation,
      yearOfConstruction,
      numberOfFloors,
      properties,
    } = building;

    const firstRental = formState.firstRentalDate || "";

    const floorData = properties.map((property) => {
      const {
        EWID,
        dwelling: {
          dwellingStatus,
          floor,
          kitchen,
          multipleFloor,
          noOfHabitableRooms,
          surfaceAreaOfDwelling,
          yearOfConstruction: dwellingYearOfConstruction,
          designation: dwellingDesignation,
          subcategory,
        },
      } = property;

      return {
        EWID,
        subcategory,
        dwelling: {
          yearOfConstruction: dwellingYearOfConstruction,
          noOfHabitableRooms,
          floor,
          multipleFloor,
          kitchen,
          surfaceAreaOfDwelling,
          dwellingStatus,
          designation: dwellingDesignation,
          subcategory,
          recordModification: {
            createDate: "2003-05-03",
            updateDate: "2023-11-21",
          },
        },
      };
    });

    const propertyDataCreate = {
      address: property.street || "",
      lat: property.lat,
      long: property.long,
      wkid: property.wkid,
      egrid: property.egrid || "",
      street: property.street || "",
      postalCode: property.postalCode?.split("/")[0] || "",
      location: property.location || "",
      country: property.country || "", // Ensure it's always a string
      mendate: property.mendate || "", // Ensure it's always a string
      administrator: property.administrator || "",
      EGID,
      houseNumber,
      designation,
      yearOfConstruction: yearOfConstruction === "" ? null : yearOfConstruction,
      firstRental,
      numberOfFloors: numberOfFloors.toString(),
      units: floorData,
    };

    try {
      await dispatch(createProperty(propertyDataCreate)).unwrap();
      router.push("/property-units");
    } catch (error) {
      console.error("Failed to add property:", error);
      // Optionally display an error message to the user here
    }
  };

  // const handleUpdateProperty = async () => {
  //   try {
  //     if (propertyID) {
  //       await dispatch(
  //         updateProperty({ id: propertyID, data: propertyData })
  //       ).unwrap(); // Waits and throws if rejected
  //     }

  //     router.push("/property-units"); // Navigate only on success
  //   } catch (error) {
  //     console.error("Failed to add property:", error);
  //     // Optionally show error message to the user here
  //   }
  // };
  return (
    <>
      {/* {loading && (
               <Loader className='absolute top-0 left-0 w-full h-full flex items-center justify-center z-50' />
             )} */}
      <AuthForm
        title1={steps[step].title1}
        title2={steps[step].title2}
        description={steps[step].description}
        isCommonUse={step === steps.length}
        buttonText1='Get Started'
        buttontext={steps[step].buttontext}
        onClickGetStarted={handleGetStarted}
        onClickGoogle={() => {}}
        onClickSkip={handleSkipStep}
        onClickNext={handleAddProperty}
        width=''
        margin=' m-8'
      >
        {/* first Stepper */}
        {step === 0 && <Welcome />}
        {/* second Stepper */}
        {/* {step == 1 && <ListNewProperty />} */}
        {/* 3rd stepper */}
        {/* {step == 2 && <AddUnits />} */}
        {/* 4th stepper */}
        {/* {step == 3 && <AssignTenants />} */}
        {/* 5th stepper */}
        {/* {step == 4 && <SmartSetupSuggestion />} */}
        {/* 6th stepper */}
        {/* {step == 5 && <ConnectWithChannelCard cards={channelCards} />} */}
        {/* 7th stepper */}
        {/* {step == 6 && <FinishSetup />} */}
      </AuthForm>
    </>
  );
};

// import React from "react";
// import Loader from "@/common/Loader";

const OnBoardingPage = () => {
  return (
    <Suspense fallback={<div className='loading'>Loading onboarding...</div>}>
      <OnBoarding />
    </Suspense>
  );
};

export default OnBoardingPage;
