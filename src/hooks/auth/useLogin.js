import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRecoilState, useSetRecoilState } from "recoil";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";
import {
  adminAuthState,
  confirmPasswordAtom,
  otpVerifyAtom,
  adminResponseAtom,
  adminForgotPasswordAtom,
} from "../../state/authenticatedState/authenticatedState";

const useLogin = () => {
  const [fetchData] = useFetch();
  const navigate = useNavigate();
  const setUserInfo = useSetRecoilState(adminAuthState);
  const [loading, setLoading] = useState(false);
  const [adminResponse, setAdminResponse] = useRecoilState(adminResponseAtom);

  const [password, setPassword] = useRecoilState(adminForgotPasswordAtom);
  const [confirmPass, setConfirmPass] = useRecoilState(confirmPasswordAtom);
  const [otpRes, setOtpRes] = useRecoilState(otpVerifyAtom);

  const adminLogin = async (email, password) => {
    const data = { email, password };
    // console.log("hook", email, password)
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}superAdmin/login`,
        data,
      });
      if (res) {
        setLoading(false);
        toast.success(res?.msg);
        setAdminResponse(res);
        sessionStorage.setItem("email", res?.email);
        sessionStorage.setItem("token", res?.token);
        sessionStorage.setItem("superAdminId", res?.id);
        sessionStorage.setItem("superAdminName", res?.fullName);
        sessionStorage.setItem("superAdminProfile", res?.profileImage);
        setUserInfo({
          isAuthenticated: true,
        });
        return true;
      }
    } catch (error) {
      toast.error("Invalid Credentials");
      // eslint-disable-next-line no-console
      console.error("Error fetching Sign in:", error);
      setLoading(false);
      return false;
    }
  };
  const resetAdmin = () => {
    setAdminResponse(null);
  };

  const forgotPassword = async (email) => {
    setLoading(true);
    const data = { email };
    try {
      const url = new URL(`${conf.apiBaseUrl}superAdmin/forgot-password`);
      const res = await fetchData({
        method: "POST",
        url: url.toString(),
        data: data,
      });

      console.log("res", res);
      if (res) {
        setPassword(res);
        setLoading(false);
        toast.success(res?.msg);
        return true;
      }
    } catch (error) {
      console.error("Error fetching forgot password:", error);
      toast.error("Enter Registered Email.");
      setLoading(false);
      return false;
    }
  };

  const verifyOtp = async (email, otp) => {
    const data = { email, otp };
    setLoading(true);
    try {
      const url = new URL(`${conf.apiBaseUrl}superAdmin/verify-otp`);
      const res = await fetchData({
        method: "POST",
        url: url.toString(),
        data: data,
      });
      if (res) {
        setOtpRes(res);
        setLoading(false);
        toast.success(res?.msg);
        return true;
      }
    } catch (error) {
      console.error("Error fetching Verify Otp:", error);
      toast.error(
        error.response?.data?.message || "An unexpected error occurred."
      );
      setLoading(false);
      return false;
    }
  };

  const confirmPassword = async (email, newPassword, confirmNewPassword) => {
    setLoading(true);
    const data = { email, newPassword, confirmNewPassword };
    try {
      const url = new URL(`${conf.apiBaseUrl}superAdmin/reset-password`);
      const res = await fetchData({
        method: "POST",
        url: url.toString(),
        data: data,
      });
      console.log("res", res);
      if (res) {
        setConfirmPass(res);
        toast.success(res?.msg);
        setLoading(false);
        return true;
      }
      if (!loading) {
        navigate("/");
      }
    } catch (error) {
      console.error("Error fetching forgot password:", error);
      setLoading(false);
      return false;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}superAdmin/logout`,
      });
      if (res) {
        setLoading(false);
      }
    } catch (error) {
      console.log("Error for logout", error);
    }
  };
  return {
    resetAdmin,
    adminLogin,
    adminResponse,
    loading,
    forgotPassword,
    password,
    verifyOtp,
    otpRes,
    confirmPassword,
    confirmPass,
    logout,
  };
};

export default useLogin;
