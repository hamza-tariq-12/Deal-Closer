"use client"
import React, { ReactNode, useEffect } from "react";
import { HiOutlineXMark } from "react-icons/hi2";
type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  heading?: string;
  subHeading?: string;
  icon?: ReactNode;
};

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  heading,
  subHeading,
  icon,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center '
      onClick={onClose}
    >
      {/* ✅ Light dimmed background like ShadCN */}
      <div className='absolute inset-0 bg-[#b1b4b9]/60 transition-opacity' />

      {/* Modal content */}
      <div
        className='relative bg-white rounded-lg w-full max-w-[900px] max-h-[700px] shadow-2xl z-10 flex flex-col'
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className='absolute -top-4 -right-4 text-black transition-colors text-lg bg-[#ffff] p-2 rounded-[8px] shadow-lg cursor-pointer'
          onClick={onClose}
        >
          <HiOutlineXMark />
        </button>

        <div className='p-6'>
          <div className='flex items-center gap-2'>
            <div className='w-[48px] h-[48px] rounded-[16px] bg-[#5472FF] flex items-center justify-center'>
              {icon}
            </div>
            <div>
              <h1 className='font-extrabold text-xl md:text-2xl'>{heading}</h1>
              <p className='font-medium text-sm md:text-base'>{subHeading}</p>
            </div>
          </div>
          <div className='pt-4'>
            <div className='h-px bg-[#DFE5E8] w-full' />
          </div>
        </div>

        {/* 👇 Scrollable content */}
        <div className='px-6 pb-6 overflow-y-auto'>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
