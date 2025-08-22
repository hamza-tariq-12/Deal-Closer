import React from 'react';

interface CardItem {
  card: React.ReactNode;
  title: string;
}

interface Props {
  cardArray: CardItem[];
  className?:string
}

const OnBoardingCards: React.FC<Props> = ({ cardArray,className }) => {
  return (
    <div className={`${className} grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4`}>
      {cardArray.map((item, index) => (
        <div
          key={index}
          className="flex items-center w-full h-[60px] rounded-[8px] border border-[#DFE5E8] p-[12px] gap-[8px] bg-[#FDFDFE]"
        >
          <div className="shrink-0">{item.card}</div>
          <p className="text-sm font-medium text-[#1F1F1F]">{item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default OnBoardingCards;
