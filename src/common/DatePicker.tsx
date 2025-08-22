"use client";
import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface DatePickerProps {
  label?: string;
  required?: boolean;
  errorMessage?: string;
  width?: string;
  height?: string;
  className?: string;
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  rounded?: string;
  icon?: React.ReactNode;
}

const DatePickerComponent: React.FC<DatePickerProps> = ({
  label,
  required,
  errorMessage,
  width = "w-full",
  height = "h-[44px]",
  className,
  value,
  onChange,
  placeholder,
  rounded = "12px",
  icon,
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
      <div className={`relative ${width}`}>
        <div className={`relative ${width}`}>
          <DatePicker
            selected={value}
            onChange={(date) => onChange?.(date)}
            className={`w-full ${height} rounded-[${rounded}] border-[1.5px] pl-4 pr-12 border-[#DFE5E8] outline-none focus:ring-1 focus:ring-[#DFE5E8] ${
              className || ""
            }`}
            placeholderText={placeholder}
            dateFormat='dd/MM/yyyy'
            customInput={<input className='w-full' />}
            wrapperClassName='w-full'
            {...props}
          />
          {icon && (
            <div className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400'>
              <button onClick={(e) => e.preventDefault()}>{icon}</button>
            </div>
          )}
        </div>
      </div>
      <p className='text-sm text-red-500 font-medium'>{errorMessage}</p>
    </div>
  );
};

export default DatePickerComponent;
