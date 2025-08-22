import React from "react";
interface AvatarProps {
  width?: string;
  height?: string;
  fill?: string;
  color?: string;
}
const Avatar = ({
  fill = "none",
  height = "22",
  width = "22",
  color = "#FDFDFE",
}: AvatarProps) => {
  return (
    <div>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width={width}
        height={height}
        viewBox='0 0 22 22'
        fill={fill}
      >
        <path
          d='M20.8247 12.8738C20.9398 12.2668 21 11.6404 21 11C21 5.47715 16.5228 1 11 1C5.47715 1 1 5.47715 1 11C1 11.7452 1.08151 12.4713 1.23609 13.17M20.8247 12.8738C19.9476 17.501 15.8824 21 11 21C6.22233 21 2.2272 17.6495 1.23609 13.17M20.8247 12.8738L18.061 10.8839C16.5338 9.78434 14.4467 9.89798 13.0479 11.1569L8.95209 14.8431C7.55331 16.102 5.4662 16.2157 3.93901 15.1161L1.23609 13.17M10 8C10 9.10457 9.10457 10 8 10C6.89543 10 6 9.10457 6 8C6 6.89543 6.89543 6 8 6C9.10457 6 10 6.89543 10 8Z'
          stroke={color}
          strokeWidth='1.5'
        />
      </svg>
    </div>
  );
};

export default Avatar;
