import { useState } from "react";
import useFetch from "../useFetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import {
  customersAtom,
  customerDetailsAtom,
  customerGenderAtom,
} from "../../state/customerState/customerState";
import { toast } from "react-toastify";

const useCustomer = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useRecoilState(customersAtom);
  const [customerDetails, setCustomerDetails] =
    useRecoilState(customerDetailsAtom);
  const [customerGender, setCustomerGender] =
    useRecoilState(customerGenderAtom);

  const fetchCustomers = async (limit, page, search, branch,sortOrder) => {
    setCustomerDetails(null);
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page,
        search: search,
        branch: branch,
        sortOrder: sortOrder,
      });

      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}customer/getAllCustomers?${params}`,
      });
      if (res) {
        setCustomers(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching customers:", error);
      setLoading(false);
    }
  };

  const fetchCustomerDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}customer/getCustomer/${id}`,
      });
      if (res) {
        setCustomerDetails(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching customer details:", error);
      setLoading(false);
    }
  };

  const updateCustomer = async (id, data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}customer/updateCustomer/${id}`,
        data,
      });
      if (res) {
        setLoading(false);
        toast.success(res?.message);
      }
    } catch (error) {
      console.error("Error updating customer:", error);
      toast.error(
        error.response?.data?.message || "An unexpected error occurred."
      );
      setLoading(false);
    }
  };

  const fetchCustomerGender = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}customer/getAllGenders`,
      });
      if (res) {
        setCustomerGender(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching customer gender:", error);
      setLoading(false);
    }
  };

  const deleteCustomer = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "DELETE",
        url: `${conf.apiBaseUrl}customer/deleteCustomer/${id}`,
      });
      if (res) {
        setLoading(false);
        toast.success(res?.message);
      }
    } catch (error) {
      console.error("Error deleting customer:", error);
      toast.error(
        error.response?.data?.error || "An unexpected error occurred."
      );
      setLoading(false);
    }
  };

  const resetCustomer = () => {
    setCustomerDetails(null);
  };

  return {
    fetchCustomers,
    fetchCustomerDetails,
    updateCustomer,
    fetchCustomerGender,
    deleteCustomer,
    resetCustomer,
    customerGender,
    customers,
    customerDetails,
    loading,
  };
};
export default useCustomer;
