import React from "react";
interface AvatarProps {
  width?: string;
  height?: string;
  fill?: string;
  color?: string;
}
const Avatar = ({ fill = "none", height, width, color }: AvatarProps) => {
  return (
    <div>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width={width}
        height={height}
        viewBox='0 0 18 18'
        fill={fill}
      >
        <ellipse
          cx='9'
          cy='13.125'
          rx='5.25'
          ry='2.625'
          stroke={color}
          strokeWidth='1.125'
          strokeLinejoin='round'
        />
        <circle
          cx='9'
          cy='5.25'
          r='3'
          stroke={color}
          strokeWidth='1.125'
          strokeLinejoin='round'
        />
      </svg>
    </div>
  );
};

export default Avatar;
