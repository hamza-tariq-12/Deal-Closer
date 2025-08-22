"use client";
import React from "react";
import OtpTimer from "@/components/Auth/OtpTimer";
import CustomOtpInput from "./CustomOtpInput";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  errorMessage?: string;
  icon?: React.ReactNode; //right icon
  leftIcon?: React.ReactNode; //left icon
  width?: string;
  height?: string;
  className?: string;
  otp?: boolean;
  sharedProps?: {
    onChange?: (value: string) => void;
    onInput?: (value: string) => void;
    value?: string;
  };
  length?: number;
  rounded?: string;
  onClick?: () => void;
}

const Input: React.FC<InputProps> = ({
  label,
  required,
  errorMessage,
  icon,
  leftIcon,
  width = "w-full md:w-[434px] lg:w-[450px]",
  height = "h-[44px]",
  otp,
  className,
  sharedProps,
  length = 6,
  rounded = "12px",
  onClick,
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className='block mb-1 font-medium text-sm'>
          {label}
          {required && <span className='text-red-500 ml-1'>*</span>}
        </label>
      )}
      {otp ? (
        <div className={`${width}`}>
          <CustomOtpInput
            length={length}
            value={sharedProps?.value || ""}
            onChange={sharedProps?.onChange || (() => {})}
            onInput={sharedProps?.onInput}
            className='gap-2'
            inputClassName={`border-[1.5px] border-[#DFE5E8] rounded-[${rounded}]`}
          />
        </div>
      ) : (
        <div className={`relative ${width}`}>
          <input
            className={`w-full ${height} rounded-[${rounded}] border-[1.5px] px-4 ${
              icon ? "pr-12" : ""
            } ${leftIcon ? "pl-12" : ""}
             border-[#DFE5E8] outline-none focus:ring-1 focus:ring-[#DFE5E8]`}
            {...props}
          />
          {icon && (
            <div className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400'>
              <button
                type='button'
                onClick={(e) => {
                  e.stopPropagation(); // Prevent bubbling
                  e.preventDefault(); // Prevent form submission
                  onClick?.();
                }}
              >
                {icon}
              </button>
            </div>
          )}

          {leftIcon && (
            <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'>
              <button
                type='button'
                onClick={(e) => {
                  e.stopPropagation(); // Prevent bubbling
                  e.preventDefault(); // Prevent form submission
                  onClick?.();
                }}
              >
                {leftIcon}
              </button>
            </div>
          )}
        </div>
      )}
      {otp ? (
        <OtpTimer />
      ) : (
        <p className='text-sm text-red-500 font-medium'>{errorMessage}</p>
      )}
    </div>
  );
};

export default Input;
