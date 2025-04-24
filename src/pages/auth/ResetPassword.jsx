import React from "react";
import logo from '../../assets/logo1.png';
import cuate from '../../assets/cuate.png';
import { Link } from "react-router-dom"; // Import Link from react-router-dom


export default function ResetPassword() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white">
      <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen">
        {/* Left Side - Illustration and Logo */}
        <div className="w-full lg:w-1/2 bg-white p-10 flex flex-col justify-center items-center relative overflow-hidden">
          <img src={logo} alt="Logo" className="w-30 lg:w-37 mb-10 lg:mb-19 lg:ml-30 lg:mt-33" />
          <img src={cuate} alt="Image" className="w-3/4  size-100 max-w-xs lg:max-w-md object-contain hidden sm:block  lg:mb-30 lg:ml-32" />
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center bg-white text-center">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2 lg:mb-10">Reset Password</h1>
          <h2 className="text-lg lg:text-xl font-semibold mb-2 lg:mb-1">Enter your new password below, </h2>
          <h2 className="text-lg lg:text-xl font-semibold mb-6 lg:mb-8">and you're all set to go! </h2>
          
            <input
              type="password"
              placeholder="Enter Password"
              className="w-[90%] p-3 mb-5  lg:mb-8 border border-rose-400 rounded-full focus:outline-none text-center"
            />
          

          
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-[90%] p-3 mb-5 lg:mb-10 border border-rose-400 rounded-full focus:outline-none text-center"
            />
          

          
         <Link to='/' ><button className="bg-rose-400 text-white p-3 rounded-xl w-32 shadow-md hover:bg-pink-600 focus:outline-none focus:ring-0 border-1">
            Continue
          </button></Link>
        </div>
      </div>
    </div>

   
  );
}
