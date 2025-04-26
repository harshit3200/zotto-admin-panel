import React, { useRef, useState } from "react";
import logo from "../../assets/logo1.png";
import pana2 from "../../assets/pana2.png";
import { Link, useLocation, useNavigate } from "react-router-dom"; // Import Link from react-router-dom
import useLogin from "../../hooks/auth/useLogin";
export default function OtpVerification() {
  const { verifyOtp, loading } = useLogin();
  const location = useLocation();
  const navigate = useNavigate();
  const inputRefs = useRef([]);
  const email = location?.state?.email;
  // console.log("email:", email);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleInputChange = (e, index) => {
    if (/^[a-zA-Z0-9]$/.test(e.target.value) || e.target.value === "") {
      const newOtp = [...otp];
      newOtp[index] = e.target.value;
      setOtp(newOtp);
    }
    if (e.target.value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpString = otp.join("").trim();
    // const data = {
    //   otp: otpString,
    //   email: email,
    // };
    const isValid = await verifyOtp(email, otpString);
    if (isValid) {
      navigate("/resetpassword", { state: { email: email } });
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white">
      <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen">
        {/* Left Side - Illustration and Logo */}
        <div className="w-full lg:w-1/2 bg-white p-10 flex flex-col justify-center items-center relative overflow-hidden">
          <img
            src={logo}
            alt="Logo"
            className="w-40 lg:w-38 mb-10 lg:mb-26 lg:ml-30"
          />
          <img
            src={pana2}
            alt="Image"
            className="w-3/4 max-w-xs lg:max-w-md object-contain hidden sm:block  lg:mb-30 lg:ml-35"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center bg-white text-center lg:mr-20">
          <h1 className="text-3xl lg:text-4xl font-bold mb-10 lg:mb-10">
            Enter Verification Code
          </h1>
          <p className="text-lg lg:text-xl text-black-600 mb-2 font-semibold  lg:mb-6">
            Your 6-digit code has been sent to <strong>{email}</strong>
            . <br />
            Check your email to continue
          </p>
          <p className="text-lg lg:text-xl font-semibold   text-black-600 mb-5 lg:mb-8">
            Please enter the code you received
          </p>
          <form onSubmit={handleSubmit}>
            <div className="flex justify-center md:justify-start gap-2 mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleInputChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-12 h-12 text-center text-xl border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ))}
            </div>

            <button
              type="submit"
              className="bg-rose-400 text-white p-3 rounded-xl w-32 shadow-md hover:bg-pink-600 focus:outline-none focus:ring-0 border-1 lg:mb-15 mb-26"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
