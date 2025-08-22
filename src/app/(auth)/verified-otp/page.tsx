/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Input from "@/common/Input";
import AuthForm from "@/components/Auth/AuthForm";
import React, { Suspense, useState } from "react";
import Tick from "@/assests/tick.svg";
import Remove from "@/assests/remove.svg";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/lib/hooks";
import { verifyOTPUser } from "@/lib/features/auth/authSlice";
import { useSearchParams } from "next/navigation";
import Loader from "@/common/Loader";
import { toast } from "react-toastify";

const VerifiedOTP = () => {
  const searchParams = useSearchParams();
  const email = searchParams && searchParams.get("email");
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [show, setShow] = useState(false);
  const [otpError, setOtpError] = useState("");

  const validationSchema = Yup.object({
    code: Yup.string().length(7, "Please enter correct code."),
  });

  const formik = useFormik({
    initialValues: {
      code: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const verifyPromise = dispatch(
          verifyOTPUser({ email: email, otp: parseInt(values.code, 10) })
        ).unwrap();

        await toast.promise(
          verifyPromise,
          {
            pending: "Verifying code...",
            success: "OTP verified successfully! 🎉",
            // error: "Invalid code or expired. Please try again.",
          },
          {
            position: "top-center",
            autoClose: 3000,
            pauseOnHover: true,
            draggable: true,
          }
        );

        resetForm();
        router.push("/onboarding");
      } catch (error: any) {
        setOtpError("Please enter correct code");
        toast.error(error, {
          position: "top-center",
          // icon: () => <span>❌</span>,
          autoClose: 4000,
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const onChange = (value: string) => {
    formik.setFieldValue("code", value);
  };

  const sharedProps = {
    onChange,
    value: formik.values.code,
  };

  return (
    <>
      <AuthForm
        onClickGetStarted={formik.handleSubmit}
        onClickGoogle={() => { }}
        buttonText1='Verify'
        isDisabled={!(formik.isValid && formik.dirty)}
        isCommonUse={true}
        title1='Welcome'
        title2={
          <>
            to{" "}
            <span style={{ color: "#0051FF" }}>
              Deal Closer Pro
            </span>{" "}
            👋
          </>
        }
        description="Let's get your properties up and running in minutes."
      >
        <Input
          label='Code'
          required
          className='mb-4'
          sharedProps={sharedProps}
          length={7}
          otp={true}
          errorMessage={
            formik.touched.code && formik.errors.code ? formik.errors.code : ""
          }
        />
        <div className="relative bottom-9">
          {otpError && (
          <p className="text-red-500 text-sm">{otpError}</p>
        )}
        </div>
        {show && (
          <div className='w-full md:w-[434px] lg:w-[450px] h-[54px] md:h-[48px] rounded-[12px] bg-[#20975E] flex items-center text-white px-4 mb-8'>
            <div>
              <Tick />
            </div>
            <span className='ml-2 sm:ml-6'>
              Verification Code resend successfully!
            </span>
            <button
              className='ml-auto cursor-pointer'
              onClick={() => setShow(!show)}
            >
              <Remove />
            </button>
          </div>
        )}
      </AuthForm>
    </>
  );
};

const VerificationPage = () => {
  return (
    <Suspense
      fallback={
        <Loader className='absolute top-0 left-0 w-full h-screen flex items-center justify-center z-50' />
      }
    >
      <VerifiedOTP />
    </Suspense>
  );
};

export default VerificationPage;
