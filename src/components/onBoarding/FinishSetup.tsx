"use client";
import OnBoardingCards from "@/components/onBoarding/OnBoardingCards";
import Image from "next/image";
import Card1 from "@/assests/card1.svg";
import Card2 from "@/assests/card2.svg";
import Card3 from "@/assests/card3.svg";
import Card4 from "@/assests/card4.svg";
const cardArray = [
  {
    card: <Card1 />,
    title: "Automate tenant communication",
  },
  {
    card: <Card2 />,
    title: "Track rent and finances effortlessly",
  },
  {
    card: <Card3 />,
    title: "Manage maintenance without the stress",
  },
  {
    card: <Card4 />,
    title: "Store and organize all your documents",
  },
];
const FinishSetup = () => {
  return (
    <>
      <div className='w-full max-w-[500px] mx-auto'>
        <Image
          src='/finsihsetup.png'
          alt='finishsetup.png'
          width={500} // or whatever size fits your layout
          height={300} // adjust height accordingly
          className='object-contain' // Keeps the aspect ratio intact
        />
      </div>
      <OnBoardingCards cardArray={cardArray} className='mb-8' />
    </>
  );
};

export default FinishSetup;
