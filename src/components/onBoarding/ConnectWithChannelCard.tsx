import Button from "@/common/Button";
import React, { ReactNode, useState } from "react";

interface Cards {
  icon?: ReactNode;
  text?: string;
}

interface ConnectWithChannelCardProps {
  cards?: Cards[];
}

const ConnectWithChannelCard = ({ cards }: ConnectWithChannelCardProps) => {
  const [connectedStates, setConnectedStates] = useState<boolean[]>(
    cards?.map(() => false) || []
  );

  const handleToggle = (index: number, event: React.MouseEvent) => {
    event.preventDefault(); // Prevents page reload
    const updated = [...connectedStates];
    updated[index] = !updated[index];
    setConnectedStates(updated);
  };

  return (
    <>
      {cards?.map((card, index) => (
        <div
          key={index}
          className="w-full h-[60px] rounded-[8px] gap-[8px] border border-[#DFE5E8] bg-[#FDFDFE] p-[12px] flex items-center justify-between mb-4"
        >
          <div className="flex items-center gap-2">
            {card.icon && <div className="mr-2">{card.icon}</div>}
            <p className="text-[14px] font-semibold text-[#1E1E1E]">{card.text}</p>
          </div>
          <Button
            typeStyle={connectedStates[index] ? "type3" : "type4"}
            onClick={(event) => handleToggle(index, event)} // Pass event to the handler
            width="w-[109px]"  // Pass width from parent
            height="h-[36px]"  // Pass height from parent
          >
            {connectedStates[index] ? "Disconnect" : "Connect"}
          </Button>
        </div>
      ))}
    </>
  );
};

export default ConnectWithChannelCard;
