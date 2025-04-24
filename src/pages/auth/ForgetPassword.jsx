import React from "react";
import logo from "../../assets/logo1.png";
import pana2 from "../../assets/pana2.png";
import { Link } from "react-router-dom"; // Import Link from react-router-dom

export default function ForgetPassword() { 
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white">
      <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen">
        {/* Left Side - Illustration and Logo */}
        <div className="w-full lg:w-1/2 bg-white p-10 flex flex-col justify-center items-center relative overflow-hidden">
          <img src={logo} alt="Logo" className="w-40 lg:w-38 mb-10 lg:mb-26" />
          <img src={pana2} alt="Image" className="w-3/4 max-w-xs lg:max-w-md object-contain hidden sm:block  lg:mb-35" />
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center bg-white text-center">
          <h1 className="text-3xl lg:text-4xl font-bold mb-10 lg:mb-10">
            Forget Password
          </h1>
          <p className="text-lg lg:text-xl text-gray-700 mb-2 font-semibold  lg:mb-1">
            {" "}
            No worries! Enter your email address and
          </p>
          <p className="text-lg lg:text-xl font-semibold   text-gray-700 mb-5 lg:mb-8">
            we will send you a code to reset password
          </p>

          <label className="block text-sm text-gray-500 mb-7 font-semibold" htmlFor="email">
            Please enter the registered email address
          </label>

          <input
            type="email"
            id="email"
            placeholder="Email"
            className="w-[90%] p-3 mb-5  lg:mb-8 border border-rose-400 rounded-full focus:outline-none text-center"
          />

        <Link to='/otpverification'>  <button className="bg-rose-400 text-white p-3 rounded-xl w-32 shadow-md hover:bg-pink-600 focus:outline-none focus:ring-0 border-1 lg:mb-15 mb-26">
            Continue
          </button> </Link>
        </div>
      </div>
    </div>
  );
}
