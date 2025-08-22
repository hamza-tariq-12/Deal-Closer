import React from "react";
interface CrossProps {
  width?: string;
  height?: string;
  fill?: string;
  color?: string;
}
const Cross = ({
  fill = "none",
  height = "10",
  width = "10",
  color = "#0E2FCC",
}: CrossProps) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 10 10'
      fill={fill}
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M10 5C10 7.76142 7.76142 10 5 10C2.23858 10 0 7.76142 0 5C0 2.23858 2.23858 0 5 0C7.76142 0 10 2.23858 10 5ZM6.67938 6.67935C6.53294 6.8258 6.2955 6.8258 6.14905 6.67935L5 5.5303L3.85095 6.67935C3.7045 6.8258 3.46707 6.8258 3.32062 6.67935C3.17417 6.53291 3.17417 6.29547 3.32062 6.14902L4.46967 4.99997L3.32063 3.85092C3.17418 3.70448 3.17418 3.46704 3.32063 3.32059C3.46707 3.17415 3.70451 3.17415 3.85096 3.32059L5 4.46964L6.14905 3.3206C6.29549 3.17415 6.53293 3.17415 6.67938 3.3206C6.82582 3.46704 6.82582 3.70448 6.67938 3.85093L5.53033 4.99997L6.67938 6.14902C6.82583 6.29547 6.82583 6.5329 6.67938 6.67935Z'
        fill={color}
      />
    </svg>
  );
};

export default Cross;
