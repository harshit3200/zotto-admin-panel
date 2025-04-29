import useFetch from "../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import { adminProfileAtom } from "../../state/adminState/adminProfileState.js";
import { toast } from "react-toastify";

const useAdminProfile = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState("");
  const [adminProfile, setAdminProfile] = useRecoilState(adminProfileAtom);

  const fetchAdminProfile = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}superAdmin/get-admin-profile/${id}`,
      });
      if (res) {
        setAdminProfile(res?.profile);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching admin profile:", error);
      setLoading(false);
    }
  };

  const updateAdminProfile = async (id, data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}superAdmin/UpdateProfile/${id}`,
        data: data,
      });
      if (res) {
        toast.success(res?.message);
        setAdminProfile(res?.admin);
        setLoading(false);
        return true;
      }
    } catch (error) {
      console.error("Error updating admin profile:", error);
      const errorMessage =
        error.response?.data?.message || "An unexpected error occurred";
      toast.error(errorMessage);
      setLoading(false);
      return false;
    }
  };

  // const resetUpdateAdmin = () => {
  //     setUpdateAdmin(null);
  // };

  return {
    fetchAdminProfile,
    loading,
    errors,
    adminProfile,
    updateAdminProfile,
  };
};

export default useAdminProfile;
