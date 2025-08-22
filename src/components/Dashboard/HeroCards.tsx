import dynamic from "next/dynamic";

// Dynamically import RingChart with SSR disabled
const RingChart = dynamic(() => import("./RingChart"), { ssr: false });
// ringColor = '#5472FF',
// trackColor = '#D9E0FF',
const heroCardData = [
  {
    title: "Total Rent Received",
    value: "$14,562",
    badgeText: "+$4,562",
    subText: "more to break last month record",
    ringValue: 80,
    valueColor: "#5472FF",
    badgeColor: "#D9E0FF",
    badgeTextColor: "#5472FF",
  },
  {
    title: "Total Rent Received",
    value: "$14,562",
    badgeText: "+$4,562",
    subText: "more to break last month record",
    ringValue: 70,
    valueColor: "#C02017",
    badgeColor: "#FFD0CD",
    badgeTextColor: "#C02017",
  },
];

const HeroCards = () => {
  return (
    <div className='grid sm:grid-cols-2 xl:flex gap-4 '>
      {heroCardData.map((card, index) => (
        <div
          key={index}
          className=' h-[174px] justify-between rounded-[16px] border border-[#DFE5E8] p-6 bg-[#FDFDFE] flex'
        >
          <div className='flex-1 relative'>
            <h1 className='font-bold text-base md:text-lg'>{card.title}</h1>

            <p
              className='font-bold text-3xl md:text-4xl mt-5'
              style={{ color: card.valueColor }}
            >
              {card.value}
            </p>
            <div className='absolute top-0 right-0'>
              <RingChart
                value={card.ringValue}
                ringColor={card.valueColor}
                trackColor={card.badgeColor}
              />
            </div>
            <div className='inline-flex items-center gap-2 max-w-full'>
              <span
                className='pt-[2px] pr-[10px] pb-[2px] pl-[10px] rounded-[16px] text-xs font-medium whitespace-nowrap'
                style={{
                  backgroundColor: card.badgeColor,
                  color: card.badgeTextColor,
                }}
              >
                {card.badgeText}
              </span>
              <p className='font-medium text-xs md:text-sm whitespace-nowrap'>
                {card.subText}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroCards;
