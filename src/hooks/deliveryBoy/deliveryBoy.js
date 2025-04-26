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
  const [deliveryBoys, setdeliveryBoys] = useRecoilState(deliveryboyListAtom);
  const [deliveryBoyDetails, setdeliveryBoyDetails] = useRecoilState(deliveryboyListAtom);
  const [loading, setLoading] = useState(false);


  const fetchDeliveryBoyList = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}deliveryBoy/getAllDeliveryBoys`,
        
      });
      if (res) {
        setdeliveryBoys(res);
        setLoading(false);
        
      }
    } catch (error) {
      toast.error("An error occurred while fetching the suppliers.");
    } finally {
      setLoading(false);
    }
  };
  

  return {
    fetchDeliveryBoyList,
    deliveryBoys
    
  };
};

export default useDeliveryBoy;