import React, { useState } from "react";
import { useRecoilState } from "recoil";
import { toast } from "react-toastify";
import useFetch from "../useFetch";
import conf from "../../config/index";
import {
    deliveryboyListAtom
} from "../../state/deliveryBoy/deliveryBoy";

const useDeliveryBoy = () => {
  const [fetchData] = useFetch();
  const [suppliers, setSuppliers] = useRecoilState(supplierListAtom);
  const [supplierDetails, setSupplierDetails] =
    useRecoilState(deliveryboyListAtom);
  const [loading, setLoading] = useState(false);


const fetchDeliveryBoyList = async (limit, page, startDate, endDate) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}supplier/supplier-list?${params}`,
      });
      if (res) {
        setSuppliers(res);
        setLoading(false);
      }
    } catch (error) {
      toast.error("An error occurred while fetching the suppliers.");
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchDeliveryBoyList
  };
};

export default useDeliveryBoy;