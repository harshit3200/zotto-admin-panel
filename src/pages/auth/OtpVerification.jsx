import React from "react";
import logo from '../../assets/logo1.png';
import pana2 from '../../assets/pana2.png';
import { Link } from "react-router-dom"; // Import Link from react-router-dom
export default function OtpVerification() {
  return (
     
     <div className="min-h-screen w-full flex items-center justify-center bg-white">
          <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen">
            {/* Left Side - Illustration and Logo */}
            <div className="w-full lg:w-1/2 bg-white p-10 flex flex-col justify-center items-center relative overflow-hidden">
              <img src={logo} alt="Logo" className="w-40 lg:w-38 mb-10 lg:mb-26 lg:ml-30" />
              <img src={pana2} alt="Image" className="w-3/4 max-w-xs lg:max-w-md object-contain hidden sm:block  lg:mb-30 lg:ml-35" />
            </div>
    
            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center bg-white text-center lg:mr-20">
              <h1 className="text-3xl lg:text-4xl font-bold mb-10 lg:mb-10">
                Enter Verification Code
              </h1>
              <p className="text-lg lg:text-xl text-black-600 mb-2 font-semibold  lg:mb-6">
              Your 6-digit code has been sent to <strong>pi****@gmail.com</strong>. <br />
              Check your email to continue
                
              </p>
              <p className="text-lg lg:text-xl font-semibold   text-black-600 mb-5 lg:mb-8">
              Please enter the code you received
              </p>
    
              <div className="flex justify-center md:justify-start gap-2 mb-6">
          {Array(6)
            .fill("")
            .map((_, i) => (
              <input
                key={i}
                type="text"
                maxLength="1"
                className="w-10 h-12 border border-gray-300 rounded text-center text-lg font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-rose-400 lg:mb-9"
              />
            ))}
        </div>
    
              
             <Link to='/resetpassword'><button className="bg-rose-400 text-white p-3 rounded-xl w-32 shadow-md hover:bg-pink-600 focus:outline-none focus:ring-0 border-1 lg:mb-15 mb-26">
                Continue
              </button></Link> 
            </div>
          </div>
        </div>
          
            
);}

    
  

