import { useState } from "react";
import useFetch from "../useFetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import { toast } from "react-toastify";
import { orderAtom, orderDetailsAtom } from "../../state/orderState/orderState";

const useOrder = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useRecoilState(orderAtom);
  const [orderDetails, setOrderDetails] = useRecoilState(orderDetailsAtom);

  const fetchOrders = async (limit, page, branch,search,sortOrder) => {
    setOrderDetails(null);
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page,
        branchName: branch,
        search: search,
        sortOrder: sortOrder,
      });
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}order/getAllOrders?${params}`,
      });
      if (res) {
        setOrders(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  const fetchOrderDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}order/getOrderById/${id}`,
      });
      if (res) {
        setOrderDetails(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching order details:", error);
      setLoading(false);
    }
  };
  const resetOrder = () => {
    setOrderDetails(null);
  };

  return {
    fetchOrders,
    fetchOrderDetails,
    resetOrder,
    orders,
    orderDetails,
    loading,
  };
};
export default useOrder;
