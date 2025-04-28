import React, { useState } from "react";
import * as Yup from "yup";
import logo from "../../assets/logo1.png"; // Adjust the path as necessary
import pana from "../../assets/pana.png"; // Adjust the path as necessary
import { Link, useNavigate } from "react-router-dom"; // Import Link from react-router-dom
import { useFormik } from "formik";
import validator from "validator";
import useLogin from "../../hooks/auth/useLogin";

const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});
export default function Login() {
  const { adminLogin, loading } = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [frogetPassword, setForgetPassword] = useState(false);

  const handleAdminSubmit = async (values) => {
    try {
      // console.log("Submitting with values:", values);
      const sanitizedEmail = validator.trim(values.email);
      const sanitizedPassword = validator.trim(values.password);
      // console.log("Email:" + sanitizedEmail + "Password:" + sanitizedPassword);
      const isSuccess = await adminLogin(sanitizedEmail, sanitizedPassword);
      console.log("isSuccess", isSuccess);
      if (isSuccess) {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const adminLoginFormik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginValidationSchema,
    onSubmit: handleAdminSubmit,
  });
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white">
      <form onSubmit={adminLoginFormik.handleSubmit}>
        <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen">
          {/* Left Side - Illustration and Logo */}
          <div className="w-full lg:w-1/2 bg-gray-50 p-10 flex flex-col justify-center items-center relative overflow-hidden">
            <img
              src={logo}
              alt="Logo"
              className="w-25 lg:w-30 lg:mb-10 lg:ml-32"
            />
            <img
              src={pana}
              alt="Illustration"
              className="lg:block md:block hidden size-100 lg:ml-20 "
            />
          </div>

          {/* Right Side - Form */}
          <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center bg-white text-center">
            <h1 className="text-3xl lg:text-4xl font-bold mb-8  ">Welcome</h1>
            <h2 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">
              Super Admin Login
            </h2>
            <p className="mb-6 text-gray-600 text-sm lg:text-base lg:mb-7">
              Log in to your account to continue
            </p>

            <div className="w-full">
              <div className="w-full">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email Address"
                  className="w-[90%] p-3 mb-4 border border-rose-400 rounded-full focus:outline-none lg:mb-7"
                  value={adminLoginFormik.values.email}
                  onChange={adminLoginFormik.handleChange}
                  onBlur={adminLoginFormik.handleBlur}
                />
                {adminLoginFormik.touched.email &&
                adminLoginFormik.errors.email ? (
                  <div
                    className="text-red-500"
                    style={{
                      color: "red",
                      fontSize: "14px",
                      marginTop: "5px",
                    }}
                  >
                    {adminLoginFormik.errors.email}
                  </div>
                ) : null}
              </div>
              <div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-[90%] p-3 mb-7  border border-rose-400 rounded-full focus:outline-none"
                  name="password"
                  value={adminLoginFormik.values.password}
                  onChange={adminLoginFormik.handleChange}
                  onBlur={adminLoginFormik.handleBlur}
                />
                <button
                  type="button"
                  className="absolute right-3 top-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  )}
                </button>
                {adminLoginFormik.touched.password &&
                adminLoginFormik.errors.password ? (
                  <div
                    className="text-red-500"
                    style={{
                      color: "red",
                      fontSize: "14px",
                      marginTop: "5px",
                    }}
                  >
                    {adminLoginFormik.errors.password}
                  </div>
                ) : null}
              </div>
              <div className="w-[90%] flex justify-end mb-6">
                <Link to="/forgetpassword">
                  {" "}
                  <button className="text-sm text-rose-400 lg:mb-7">
                    Forget your password ?
                  </button>
                </Link>
              </div>{" "}
              <button
                type="submit"
                className="bg-rose-400 text-white p-3 rounded-xl w-32 shadow-md hover:bg-pink-600 focus:outline-none focus:ring-0 border-0"
                disabled={loading}
              >
                {loading ? "Loading..." : "Login"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
