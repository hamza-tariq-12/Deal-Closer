"use client";
import Button from "@/common/Button";
import Link from "next/link";
import React, { ReactNode, MouseEvent } from "react";
import GoogleIcon from "@/assests/google.svg";
import Logo from "@/assests/Logo.png";

interface AuthFormProps {
  onClickGetStarted: () => void;
  onClickGoogle: (event: MouseEvent<HTMLButtonElement>) => void;
  onClickSkip?: (event: MouseEvent<HTMLButtonElement>) => void;
  onClickNext?: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
  isDisabled?: boolean;
  buttonText1?: string;
  isLogin?: boolean;
  isCommonUse?: boolean;
  title1?: string;
  title2?: ReactNode;
  description?: string;
  buttontext?: string;
  width?: string;
  margin?:string ,
}

const AuthForm = ({
  children,
  isDisabled = false,
  onClickGetStarted,
  onClickGoogle,
  onClickSkip,
  onClickNext,
  buttonText1,
  isLogin,
  isCommonUse,
  title1,
  title2,
  description,
  buttontext,
  width = "w-full md:w-[500px] lg:w-[582px] max-w-full",
  margin="mx-auto"
}: AuthFormProps) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onClickGetStarted();
      }}
      className={`${width} ${margin}  gap-8 rounded-[32px] border text-black border-[#DFE5E8] p-6 md:p-8 bg-[#FDFDFE]`}
    >
      <div className='flex items-center mb-6'>
        <span>
          <img src={Logo.src} alt="ImmoPilot Logo" />
        </span>
        {/* <h1 className='font-extrabold text-3xl ml-1'>ImmoPilot</h1> */}
      </div>

      <h1 className='font-extrabold text-3xl'>{title1}</h1>
      <h1 className='font-extrabold text-3xl'>{title2}</h1>
      <p className='font-mediun text-base mb-6'>{description}</p>

      {children}

      {isCommonUse ? (
        <>
          <Button
            typeStyle='type1'
            disabled={isDisabled}
            // onClick={onClickGetStarted}
            type='submit'
          >
            {buttonText1}
          </Button>

          {/* <div className='relative my-4'>
            <div className='absolute inset-0 flex items-center'>
              <div className='w-full border-t border-gray-300'></div>
            </div>
            <div className='relative flex justify-center text-sm'>
              <span className='px-2 bg-white font-semibold text-base'>
                Or continue with
              </span>
            </div>
          </div>

          <Button
            typeStyle='type2'
            icon={<GoogleIcon />}
            onClick={onClickGoogle}
          >
            Continue with Google
          </Button> */}

          <p className='mt-8 text-center text-sm font-medium'>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <Link
              href={isLogin ? "/signup" : "/"}
              className='font-medium text-blue-600 hover:text-blue-500'
            >
              {isLogin ? "Sign up" : "Sign In"}
            </Link>
          </p>

          <p className='mt-8 text-center text-sm font-medium'>
            By continuing, you agree to our{" "}
            <Link
              href='#'
              className='font-medium text-blue-600 hover:text-blue-500'
            >
              Terms of Use
            </Link>{" "}
            and{" "}
            <Link
              href='#'
              className='font-medium text-blue-600 hover:text-blue-500'
            >
              Privacy Policy.
            </Link>
          </p>
        </>
      ) : buttontext === "Go to dashboard" ? (
        <Button typeStyle='type3' onClick={onClickGetStarted}>
          {buttontext}
        </Button>
      ) : (
        <div className='flex gap-4 justify-center mt-4'>
          <Button
            typeStyle='type3'
            width="w-full"
            onClick={(e) => {
              e.preventDefault();
              onClickSkip?.(e);
            }}
          >
            Skip Setup
          </Button>
          <Button
            typeStyle='type1'
            width="w-full"
            onClick={(e) => {
              e.preventDefault();
              onClickNext?.(e);
            }}
          >
            {buttontext}
          </Button>
        </div>
      )}
    </form>
  );
};

export default AuthForm;
