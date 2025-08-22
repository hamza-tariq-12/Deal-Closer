"use client";
import { resendVerifyOTPUser } from "@/lib/features/auth/authSlice";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch } from "@/lib/hooks";
import { toast } from "react-toastify";
import Tick from "@/assests/tick.svg";
import Remove from "@/assests/remove.svg";
interface OtpTimerProps {
  error?: string;
}

const OtpTimer: React.FC<OtpTimerProps> = ({ error }) => {
  const dispatch = useAppDispatch();
  const [secondsLeft, setSecondsLeft] = useState<number>(60);
  const [isResendAvailable, setIsResendAvailable] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const email = searchParams && searchParams.get("email");
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (secondsLeft > 0) {
      setIsResendAvailable(false);
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendAvailable(true);
    }

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTime = (s: number): string => {
    const minutes = String(Math.floor(s / 60)).padStart(2, "0");
    const seconds = String(s % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  // const handleResend = async () => {
  //   if (!isResendAvailable) return;

  //   const resendPromise = dispatch(resendVerifyOTPUser({ email })).unwrap();

  //   try {
  //     await toast.promise(
  //       resendPromise,
  //       {
  //         pending: "Sending code...",
  //         success: "OTP sent successfully! 📩",
  //         error: "Failed to resend OTP. Please try again.",
  //       },
  //       {
  //         position: "top-center",
  //         autoClose: 3000,
  //         pauseOnHover: true,
  //         draggable: true,
  //       }
  //     );
  //     setSecondsLeft(60); // Restart timer
  //   } catch (error) {
  //     console.error("Resend OTP error:", error);
  //     toast.error(error as string, {
  //       position: "top-center",
  //       icon: () => <span>❌</span>,
  //       autoClose: 4000,
  //     });
  //   }
  // };

  const handleResend = async () => {
    if (!isResendAvailable || !email) return;

    try {
      await dispatch(resendVerifyOTPUser({ email })).unwrap();
      setSecondsLeft(60);
      setShowSuccess(true);
      // setTimeout(() => setShowSuccess(false), 4000);
    } catch (error) {
      console.error("Resend OTP error:", error);
    }
  };

  return (
    <div className="w-full mt-2">
      <div className='flex justify-between items-center'>
        {error ? (
          <>
            <p className='text-sm text-red-500 font-medium'>{error}</p>
            <p className='text-sm text-[#374151] h-[18px] font-medium'>
              {isResendAvailable ? (
                <span
                  className='text-[#5472FF] cursor-pointer hover:underline'
                  onClick={handleResend}
                >
                  Resend Code
                </span>
              ) : (
                <>
                  Resend OTP in{" "}
                  <span className='text-[#5472FF]'>
                    {formatTime(secondsLeft)}
                  </span>
                </>
              )}
            </p>
          </>
        ) : (
          <div className='flex-1 text-right'>
            <p className='text-sm text-[#374151] h-[18px] font-medium'>
              {isResendAvailable ? (
                <span
                  className='text-[#5472FF] cursor-pointer hover:underline'
                  onClick={handleResend}
                >
                  Resend Code
                </span>
              ) : (
                <>
                  Resend OTP in{" "}
                  <span className='text-[#5472FF]'>
                    {formatTime(secondsLeft)}
                  </span>
                </>
              )}
            </p>
          </div>
        )}
      </div>
      {showSuccess && (
        <div className="mt-3 w-full md:w-[434px] lg:w-[450px] h-[48px] rounded-[12px] bg-[#20975E] flex items-center text-white px-4">
          <Tick />
          <span className="ml-2 sm:ml-6 text-sm font-medium">
            Verification Code sent successfully!
          </span>
          <button
            className="ml-auto cursor-pointer"
            onClick={() => setShowSuccess(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              stroke="#20975E"
              strokeWidth="2"
              style={{
              background: "#fff",
              borderRadius: "50%",
              padding: "4px"
              }}
            >
              <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            {/* <Remove className="w-5 h-5 fill-white" /> */}
          </button>
        </div>
      )}
    </div>

  );
};

export default OtpTimer;
