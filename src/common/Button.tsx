import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  typeStyle?: "type1" | "type2" | "type3" | "type4" | "type5" | "type6";
  icon?: React.ReactNode;
  width?: string;
  height?: string;
}

const Button: React.FC<ButtonProps> = ({
  typeStyle = "type1",
  icon,
  children,
  width,
  height,
  disabled,
  ...props
}) => {
  const baseStyles = `rounded-[12px] font-medium flex items-center justify-center gap-2 mt-3 text-lg`;

  const typeStyles = {
    type1: "bg-[#5472FF] text-white",
    type2: "bg-white text-black border border-gray-300",
    type3: "bg-[#ECEFFF] text-[#0E2FCC]",
    type4:
      "border-dotted border border-[#5472FF] text-[#5472FF] bg-white w-[91px] h-[36px]",
    type5: "bg-[#F1F3F5]",
    type6: "bg-[#FFDFDD] text-[#C02017]",
  };

  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed"
    : "cursor-pointer";

  return (
    <button
      disabled={disabled}
      className={`${baseStyles} ${typeStyles[typeStyle]} ${disabledStyles} ${
        typeStyle !== "type4"
          ? `${width ?? "w-full md:w-[434px] lg:w-[450px]"} ${
              height ?? "h-[54px]"
            }`
          : ""
      }`}
      {...props}
    >
      {icon && <span className='mr-2 w-8'>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
