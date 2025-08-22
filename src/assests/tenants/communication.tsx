import React from "react";
interface WalletProps {
  width?: string;
  height?: string;
  fill?: string;
  color?: string;
}
const Communication = ({
  fill = "none",
  height = "16",
  width = "18",
  color = "#5472FF",
}: WalletProps) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 18 16'
      fill={fill}
    >
      <path
        d='M6.75 8L8.06462 9.05169C8.37802 9.30242 8.83327 9.26197 9.09757 8.95992L11.25 6.5M8.25 1.25L9.75 1.25C13.4779 1.25 16.5 4.27208 16.5 8C16.5 11.7279 13.4779 14.75 9.75 14.75L4.5 14.75C2.84315 14.75 1.5 13.4069 1.5 11.75L1.5 8C1.5 4.27208 4.52208 1.25 8.25 1.25Z'
        stroke={color}
        strokeWidth='1.125'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export default Communication;
