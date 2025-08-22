import React from "react";
interface NavigationProps {
  width?: string;
  height?: string;
  fill?: string;
  color?: string;
}
const Navigation = ({
  fill = "none",
  height = "18",
  width = "18",
  color = "#5472FF",
}: NavigationProps) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 18 18'
      fill={fill}
    >
      <g clipPath='url(#clip0_6243_9850)'>
        <path
          d='M4.5 9H6C7.65685 9 9 10.3431 9 12V13.5M4.5 9C2.84315 9 1.5 10.3431 1.5 12V13.5C1.5 15.1569 2.84315 16.5 4.5 16.5H6C7.65685 16.5 9 15.1569 9 13.5M4.5 9V4.5C4.5 2.84315 5.84315 1.5 7.5 1.5H13.5C15.1569 1.5 16.5 2.84315 16.5 4.5V10.5C16.5 12.1569 15.1569 13.5 13.5 13.5H9'
          stroke={color}
          strokeWidth='1.125'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M9 5.25H12.75M12.75 5.25V9M12.75 5.25L8.25 9.75'
          stroke={color}
          strokeWidth='1.125'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <clipPath id='clip0_6243_9850'>
          <rect width='18' height='18' fill='white' />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Navigation;
