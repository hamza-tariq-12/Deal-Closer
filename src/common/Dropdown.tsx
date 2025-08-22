/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useRef, useEffect } from "react";

export interface DropdownOption<T = any> {
  label: string;
  value: T;
}

interface DropdownProps<T = any> {
  label?: string;
  name: string;
  options: DropdownOption<T>[];
  selected: DropdownOption<T> | null;
  onChange: (name: string, value: DropdownOption<T>) => void;
  className?: string;
  placeholder?: string;
}

const Dropdown = <T,>({
  label,
  name,
  options,
  selected,
  onChange,
  className = "",
  placeholder,
}: DropdownProps<T>) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSelect = (option: DropdownOption<T>) => {
    onChange(name, option);
    setOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative w-full  ${className}`} ref={dropdownRef}>
      {label && (
        <label className='block text-sm font-medium mb-1'>{label}</label>
      )}
      <div
        className='w-full h-[44px] rounded-[12px] border-[1.5px] border-[#DFE5E8] px-4 flex items-center justify-between cursor-pointer'
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className='text-sm text-gray-700'>
          {selected?.label || placeholder || "Select..."}
        </span>
        <svg
          className={`w-4 h-4 transform transition-transform ${
            open ? "rotate-180" : ""
          }`}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M19 9l-7 7-7-7'
          />
        </svg>
      </div>

      {open && (
        <ul className='absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-md max-h-60 overflow-y-auto'>
          {options.map((opt, i) => (
            <li
              key={i}
              onClick={() => handleSelect(opt)}
              className={`px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer ${
                selected?.value === opt.value ? "bg-gray-100 font-medium" : ""
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
