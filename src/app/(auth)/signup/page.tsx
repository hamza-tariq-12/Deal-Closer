/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Input from "@/common/Input";
import AuthForm from "@/components/Auth/AuthForm";
import React, { useState } from "react";
import Mail from "@/assests/gmail.svg";
import OpenEye from "@/assests/eye.svg";
import CloseEye from "@/assests/closeEye.svg";
import { useRouter } from "next/navigation";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useAppDispatch } from "@/lib/hooks";
import { signupUser } from "@/lib/features/auth/authSlice";
import { toast } from "react-toastify";

interface SignUp {
  email: string;
  password: string;
}
const SignUp = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const validationSchema = Yup.object({
    email: Yup.string()
      .required("Email is required.")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Please enter a valid email address."
      ),
    password: Yup.string().matches(
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).+$/,
      "Use 01 Uppercase, 01 Special Character & 01 Number."
    ),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,

    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const signupPromise = dispatch(
          signupUser({
            email: values.email.toLowerCase(),
            password: values.password,
          })
        ).unwrap();

        await toast.promise(
          signupPromise,
          {
            pending: "Signing up...",
            success: "Signup successful! 👌",
            // error: "Signup failed. Please try again. 🤯",
          },
          {
            position: "top-center",
            autoClose: 3000,
            pauseOnHover: true,
            draggable: true,
          }
        );

        resetForm();
        router.push(
          `/verified-otp?email=${encodeURIComponent(
            values.email.toLowerCase()
          )}`
        );
      } catch (error: any) {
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

  const [showPassword, setShowPassword] = useState(false); // 👈 Password toggle state

  
  return (
    <>
      <AuthForm
        onClickGoogle={() => {}}
        onClickGetStarted={() => formik.handleSubmit()}
        isDisabled={!(formik.isValid && formik.dirty)}
        buttonText1='Get Started'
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
        description='Let’s get your properties up and running in minutes.'
      >
        <Input
          label='Email'
          required
          icon={<Mail />}
          type='email'
          placeholder='Enter your email'
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errorMessage={formik.errors.email}
          className='mb-4'
          name='email'
        />

        <Input
          label='Password'
          required
          icon={
        <span
          onClick={(e) => {
            e.preventDefault(); // 🚫 Prevent form submission
            setShowPassword(!showPassword);
          }}
          className='cursor-pointer'
        >
          {showPassword ? <CloseEye /> : <OpenEye />}
        </span>
          }
          type={showPassword ? "text" : "password"}
          placeholder='Enter your password'
          value={formik.values.password}
          onChange={formik.handleChange}
          errorMessage={formik.errors.password}
          className='mb-8'
          name='password'
        />
      </AuthForm>
    </>
  );
};

export default SignUp;
