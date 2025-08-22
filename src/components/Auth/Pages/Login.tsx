/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Input from "@/common/Input";
import AuthForm from "@/components/Auth/AuthForm";
import React, { useState } from "react";
import Mail from "@/assests/gmail.svg";
import OpenEye from "@/assests/eye.svg";
import CloseEye from "@/assests/closeEye.svg";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SimpleSlider from "@/components/SlickSlider";
import Image from "next/image";
import { useFormik } from "formik";
import * as Yup from "yup";
import SmallDot from "@/assests/SmallDot.svg";
import BigDot from "@/assests/BigDot.svg";
import { loginUser } from "@/lib/features/auth/authSlice";
import {
  useAppDispatch,
  //  useAppSelector
} from "@/lib/hooks";
// import Loader from "@/common/Loader";
// import { RootState } from "@/lib/store";
import { toast } from "react-toastify";
import { Fullscreen } from "lucide-react";

const LoginPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  // const { loading } = useAppSelector((state: RootState) => state.auth);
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
        const loginPromise = dispatch(loginUser(values)).unwrap();

        await toast.promise(
          loginPromise,
          {
            pending: "Logging in...",
            success: "Login successful 👌",
            // error: "Login failed. Please check your credentials 🤯",
          },
          {
            position: "top-center",
            autoClose: 3000,
            pauseOnHover: true,
            draggable: true,
          }
        );

        resetForm();
        router.push("/dashboard");
      } catch (error: any) {
        toast.error(error, {
          position: "top-center",
          // icon: () => <span>❌</span>,
          autoClose: 4000,
        });
        console.error("Login error:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const [showPassword, setShowPassword] = useState(false); // 👈 Password toggle state

  return (
    <div className="min-h-screen bg-[url('/bg.png')] bg-cover bg-center bg-no-repeat bg-[#F8FCFF] flex justify-center items-center sm:px-6 ">
      {/* {loading && (
        <Loader className='absolute top-0 left-0 w-full h-full flex items-center justify-center z-50' />
      )} */}
      <div className='flex flex-col lg:flex-row w-full max-w-screen-xl min-h-screen'>
        {/* Left Image Section */}
        <div className='hidden lg:flex items-center justify-center lg:w-[911px] p-4 '>
          <div className='relative w-full  aspect-[9/16] max-h-[90vh]'>
            {/* <SimpleSlider /> */}
             <div className="absolute left-20 top-20">
                      <Image
                        src='/smallSquare.png'
                        alt="image"
                        width={24}
                        height={24}
                        sizes='auto'
                        style={{ width: "50px", height: "50px" }}
                      />
                    </div>
          </div>
          {/* <div className="grid grid-cols-2 gap-4 w-full h-[90vh] max-w-3xl mx-auto">
      
      
      <div className="relative w-full h-full overflow-hidden rounded-tl-[50%] rounded-br-[50%]">
        <Image
          src="/Rectangle.png"
          alt="Building"
          fill
          style={{ objectFit: "cover" }}
          sizes="100vw"
        />
      </div>

      
      <div className="relative w-full h-full overflow-hidden rounded-full">
        <Image
          src="/Rectangle.png"
          alt="Building"
          fill
          style={{ objectFit: "cover" }}
          sizes="100vw"
        />
      </div>

      
      <div className="relative w-full h-full overflow-hidden rounded-full">
        <Image
          src="/Rectangle.png"
          alt="Building"
          fill
          style={{ objectFit: "cover" }}
          sizes="100vw"
        />
      </div>

      
      <div className="relative w-full h-full overflow-hidden rounded-br-[50%]">
        <Image
          src="/Rectangle.png"
          alt="Building"
          fill
          style={{ objectFit: "cover" }}
          sizes="100vw"
        />
      </div>
    </div> */}




          {/* <div className='relative w-full aspect-[9/16] max-h-[90vh]'>
            <div className='absolute left-10 -top-10 z-1 '>
              <Image
                src='/smallSquare.png'
                alt='image'
                width={24}
                height={24}
                sizes='auto'
                style={{ width: "50px", height: "50px" }}
              />
            </div>
            <div className='absolute -bottom-8 right-[8%] z-1 '>
              <Image
                src='/bigSquare.png'
                alt='image'
                width={0}
                height={0}
                sizes='auto'
                style={{ width: "100px", height: "95px" }}
              />
            </div>
            <div className='absolute top-0 right-[8%] z-1 '>
              <BigDot />
            </div>
            <div className='absolute top-50  z-1 '>
              <BigDot />
            </div>
            <div className='absolute top-30 left-40  z-1 '>
              <BigDot />
            </div>
            <div className='absolute top-50 left-50  z-1 '>
              <SmallDot />
            </div>
            <div className='absolute bottom-2 left-40  z-1 '>
              <SmallDot />
            </div>
            <div className='absolute top-70 right-30  z-1 '>
              <SmallDot />
            </div>
            <SimpleSlider />
          </div> */}
        </div>

        {/* Right Content Section */}
        <div className='lg:max-w-[516px] flex-1 flex items-center justify-center'>
          <AuthForm
            onClickGoogle={() => { }}
            onClickGetStarted={() => formik.handleSubmit()}
            isDisabled={!(formik.isValid && formik.dirty)}
            buttonText1='Sign In'
            isLogin={true}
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
              // error={formik.touched.email && !!formik.errors.email}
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
              // error={passwordError}
              errorMessage={formik.errors.password}
              name='password'
            />

            <div className='text-right h-[18px] mb-8'>
              <Link
                href='/forgot-password'
                className='text-blue-600 text-sm font-medium '
              >
                Forget Password?
              </Link>
            </div>
          </AuthForm>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
