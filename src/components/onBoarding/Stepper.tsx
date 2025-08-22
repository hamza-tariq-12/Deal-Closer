import React from "react";

type StepStatus = "completed" | "current" | "next";

interface Step {
  status: StepStatus;
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <div className='flex items-center w-full'>
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <div className='flex items-center'>
            {/* Step Circle */}
            <div
              className={`w-7 h-7 shrink-0 mx-[-1px] flex items-center justify-center rounded-full border-[2px] ${
                step.status === "current"
                  ? "border-[#5472FF]"
                  : step.status === "completed"
                  ? "bg-[#5472FF] border-[#5472FF]"
                  : "border-[#7D8A92]"
              }`}
            >
              {step.status === "current" && (
                <span className='w-2 h-2 bg-[#5472FF] rounded-full'></span>
              )}

              {step.status === "completed" && (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='w-4 h-4 fill-white'
                  viewBox='0 0 24 24'
                >
                  <path d='M9.707 19.121a.997.997 0 0 1-1.414 0l-5.646-5.647a1.5 1.5 0 0 1 0-2.121l.707-.707a1.5 1.5 0 0 1 2.121 0L9 14.171l9.525-9.525a1.5 1.5 0 0 1 2.121 0l.707.707a1.5 1.5 0 0 1 0 2.121z' />
                </svg>
              )}
            </div>
          </div>

          {/* Line between steps */}
          {index < steps.length - 1 && (
            <div className='w-full h-[2px] bg-[#7D8A92]'></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Stepper;
