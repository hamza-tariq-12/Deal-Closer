import Input from "@/common/Input";
import { useEffect, useRef, useState } from "react";
import Dropdown from "@/assests/dropdown.svg";
interface DropdownInputProps {
  label: string;
  value: string;
  onChange: (newValue: string) => void;
}

const DropdownInput: React.FC<DropdownInputProps> = ({
  label,
  value,
  onChange,
}) => {
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className='relative mb-4'>
      {/* <label className="block text-sm font-medium">{label}</label> */}
      <div
        className='mt-2 relative cursor-pointer'
        onClick={() => setShowDropdown(!showDropdown)} // Toggle dropdown visibility
        ref={inputRef}
      >
        <Input
          label={label}
          type='text'
          icon={<Dropdown />}
          placeholder=''
          width='w-full lg:max-w-[750px]'
          required
          className=''
          value={value} // Always this value
          readOnly
        />

        {/* <Input
          type="text"
          icon={<Dropdown/>}
          value={value}
          readOnly
          placeholder="Select an option"
          className="w-full lg:max-w-[220px] p-2 border border-[#DFE5E8] rounded-md"
        />
         */}
      </div>

      {showDropdown && (
        <div
          ref={dropdownRef}
          className='z-1 absolute left-0 right-0 bg-white border border-[#DFE5E8] rounded-md shadow '
        >
          <div
            className='p-2 cursor-pointer hover:bg-gray-100'
            onClick={() => {
              onChange(value); // Trigger value change when item is clicked
              setShowDropdown(false);
            }}
          >
            <span>{value}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DropdownInput;
