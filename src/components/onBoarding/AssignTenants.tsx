/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import Stepper from "@/components/onBoarding/Stepper";
import Input from "@/common/Input";
// import DragAndDrop from "@/components/onBoarding/DragAndDrop";
import Dropdown from "@/assests/dropdown.svg";

type StepStatus = "completed" | "current" | "next";
interface Step {
  status: StepStatus;
}
const AssignTenants = () => {
  const [stepsStepper, setStepsStepper] = useState<Step[]>([
    { status: "completed" },
    { status: "completed" },
    { status: "current" },
    { status: "next" },
  ]);
  return (
    <>
      <Stepper steps={stepsStepper} />
      <Input
        label='Rent Price'
        icon={<Dropdown />}
        type='text'
        placeholder='Add rent price'
        className='my-4'
      />
      {/* <DragAndDrop isUploaded={true} className='mb-8' /> */}
    </>
  );
};

export default AssignTenants;
