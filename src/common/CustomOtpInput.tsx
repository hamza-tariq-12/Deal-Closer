import React, { useState, useRef, useEffect, useCallback } from 'react';

interface CustomOtpInputProps {
  length: number;
  value: string;
  onChange: (value: string) => void;
  onInput?: (value: string) => void;
  className?: string;
  inputClassName?: string;
}

const CustomOtpInput: React.FC<CustomOtpInputProps> = ({
  length = 6,
  value,
  onChange,
  onInput,
  className = '',
  inputClassName = '',
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (value) {
      const newOtp = value.split('').slice(0, length);
      setOtp([...newOtp, ...Array(length - newOtp.length).fill('')]);
    } else {
      setOtp(Array(length).fill(''));
    }
  }, [value, length]);

  const handleChange = useCallback((index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value.replace(/[^0-9]/g, '');

    if (newValue.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = newValue;
      setOtp(newOtp);

      const combinedOtp = newOtp.join('');
      onChange(combinedOtp);
      onInput?.(combinedOtp);

      // Move to next input if current input is filled
      if (newValue && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  }, [otp, onChange, onInput, length]);

  const handleKeyDown = useCallback((index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }, [otp]);

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text/plain').replace(/[^0-9]/g, '');
    if (pasteData) {
      const newOtp = pasteData.split('').slice(0, length);
      const combinedOtp = [...newOtp, ...Array(length - newOtp.length).fill('')].join('');
      onChange(combinedOtp);
      onInput?.(combinedOtp);
    }
  }, [length, onChange, onInput]);

  // Properly type the ref callback
  const setInputRef = useCallback((element: HTMLInputElement | null, index: number) => {
    inputRefs.current[index] = element;
  }, []);

  return (
    <div className={`flex items-center justify-between ${className}`}>
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => setInputRef(el, index)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={otp[index] || ''}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className={`w-10 h-12 text-center border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputClassName}`}
        />
      ))}
    </div>
  );
};

export default CustomOtpInput;