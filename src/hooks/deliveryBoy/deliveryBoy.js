import React, { useState } from "react";
import { useRecoilState } from "recoil";
import { toast } from "react-toastify";
import useFetch from "../useFetch";
import conf from "../../config/index";
import {
  deliveryboyDetailsAtom,
  deliveryboyListAtom
} from "../../state/deliveryBoy/deliveryBoy";

const useDeliveryBoy = () => {
  const [fetchData] = useFetch();
  const [deliveryBoys, setdeliveryBoys] = useRecoilState(deliveryboyListAtom);
  const [loading, setLoading] = useState(false);
  const [deliveryBoyDetails, setdeliveryBoyDetails] =
  useRecoilState(deliveryboyDetailsAtom);

  const fetchDeliveryBoyList = async (limit, page, search , branch,sortOrder) => {
    setdeliveryBoyDetails(null);
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page,
        search: search,
        branch:branch,
        sortOrder: sortOrder,
      });
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}deliveryBoy/getAllDeliveryBoys?${params}`,
        
      });
      if (res) {
        setdeliveryBoys(res);
        setLoading(false);
        
      }
    } catch (error) {
      toast.error("An error occurred while fetching the Delivery Boys.");
    } finally {
      setLoading(false);
    }
  };

  const addDeliveryBoy = async (data) => {
    setLoading(true);
    try {
      console.log("🚀 Delivery Boy Data:", data);
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}deliveryBoy/addDeliveryBoy`,
        data,
      });

      if (res) {
        setLoading(false);
        toast.success(res?.message);
      }
    } catch (error) {
      
      toast.error(
        error.response?.data?.error || "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };
  

  const fetchDeliveryBoyDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}deliveryBoy/getDeliveryBoyById/${id}`,
      });

      if (res) {
        setdeliveryBoyDetails(res);
        setLoading(false);
      }
    } catch (error) { 
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateDeliveryBoy = async (id, data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}deliveryBoy/updateDeliveryBoy/${id}`,
        data,
      });
      if (res) {
        setLoading(false);
        toast.success(res?.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };


  const deleteDeliveryBoy = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}deliveryBoy/deleteDeliveryBoy/${id}`,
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

  const resetDeliveryBoys = () => {
    return setdeliveryBoyDetails(null);
  };
  return {
    fetchDeliveryBoyList,
    deliveryBoys,
    addDeliveryBoy,
    fetchDeliveryBoyDetails,
    deliveryBoyDetails,
    updateDeliveryBoy,
    deleteDeliveryBoy,
    resetDeliveryBoys  ,
    loading
  };
};

export default useDeliveryBoy;