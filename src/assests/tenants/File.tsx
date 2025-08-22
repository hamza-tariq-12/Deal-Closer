import React from "react";
interface FileProps {
  width?: string;
  height?: string;
  fill?: string;
  color?: string;
}
const File = ({ fill = "none", height, width, color }: FileProps) => {
  return (
    <div>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width={width}
        height={height}
        viewBox='0 0 18 18'
        fill={fill}
      >
        <path
          d='M3 4.5C3 2.84315 4.34315 1.5 6 1.5L11.5074 1.5C12.303 1.5 13.0661 1.81607 13.6287 2.37868L15.6213 4.37132C16.1839 4.93393 16.5 5.69699 16.5 6.49264V13.5C16.5 15.1569 15.1569 16.5 13.5 16.5H6C4.34315 16.5 3 15.1569 3 13.5L3 4.5Z'
          stroke={color}
          strokeWidth='1.125'
          strokeLinejoin='round'
        />
        <path
          d='M6.75 5.25L12.75 5.25'
          stroke={color}
          strokeWidth='1.125'
          strokeLinecap='round'
        />
        <path
          d='M6.75 9L12.75 9'
          stroke={color}
          strokeWidth='1.125'
          strokeLinecap='round'
        />
        <path
          d='M6.75 12.75H9.75'
          stroke={color}
          strokeWidth='1.125'
          strokeLinecap='round'
        />
      </svg>
    </div>
  );
};

export default File;
