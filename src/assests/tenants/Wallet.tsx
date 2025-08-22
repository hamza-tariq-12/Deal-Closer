import React from "react";
interface WalletProps {
  width?: string;
  height?: string;
  fill?: string;
  color?: string;
}
const Wallet = ({ fill = "none", height, width, color }: WalletProps) => {
  return (
    <div>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width={width}
        height={height}
        viewBox='0 0 18 18'
        fill={fill}
      >
        <g clipPath='url(#clip0_6378_8636)'>
          <path
            d='M1.5 4.5L13.5 4.5C15.1569 4.5 16.5 5.84315 16.5 7.5V13.5C16.5 15.1569 15.1569 16.5 13.5 16.5H4.5C2.84315 16.5 1.5 15.1569 1.5 13.5L1.5 4.5Z'
            stroke={color}
            strokeWidth='1.125'
            strokeLinejoin='round'
          />
          <path
            d='M1.5 4.5C1.5 2.84315 2.84315 1.5 4.5 1.5L9 1.5C10.6569 1.5 12 2.84315 12 4.5L1.5 4.5Z'
            stroke={color}
            strokeWidth='1.125'
            strokeLinejoin='round'
          />
          <path
            d='M16.5 9L16.5 12H13.5C12.6716 12 12 11.3284 12 10.5C12 9.67157 12.6716 9 13.5 9L16.5 9Z'
            stroke={color}
            strokeWidth='1.125'
            strokeLinejoin='round'
          />
        </g>
        <defs>
          <clipPath id='clip0_6378_8636'>
            <rect width='18' height='18' fill='white' />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
};

export default Wallet;
