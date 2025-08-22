interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  text?: string;
  isChecked?: boolean;
  handleChange?: () => void;
  borderColor?:string;
  className?:string
}
const Checkbox = (props: InputProps) => {
  const { isChecked, text,handleChange,borderColor="#5472FF" ,className} = props;
  return (
    <label className={`inline-flex items-center cursor-pointer ${className}`}>
      <input
        type='checkbox'
        checked={isChecked}
        onChange={handleChange}
        className='hidden' // hides the native checkbox
      />
      <div
        className={`w-[20px] h-[20px] rounded-[6px] border bg-[#FBFCFD] border-[${borderColor}] transition-colors duration-200 flex items-center justify-center`}
      >
        {isChecked && (
          <svg
            className='w-4 h-4 text-[#5472FF] '
            fill='none'
            stroke='currentColor'
            strokeWidth={2}
            viewBox='0 0 24 24'
          >
            <path d='M5 13l4 4L19 7' />
          </svg>
        )}
      
      </div>
      {text && <p className='font-semibold text-sm ml-2'>{text}</p>}
    </label>
  );
};

export default Checkbox;
