import { useState } from "react";
import useFetch from "use-fetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import {
  customersAtom,
  customerDetailsAtom,
} from "../../state/customerState/customerState";
import { toast } from "react-toastify";

const useCustomer = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useRecoilState(customersAtom);
  const [customerDetails, setCustomerDetails] =
    useRecoilState(customerDetailsAtom);

    const fetchCustomers = async (limit, page, search) => {
        setLoading(true);
        try {
          const params = new URLSearchParams({
            limit: limit,
            page: page,
            searchTitle: search,
          });
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}users/getAllUsers?${params}`,
          });
          if (res) {
            setCustomers(res);
            console.log(res);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching customers:", error);
          setLoading(false);
        }
      };

      return{
        fetchCustomers,
        customers
      }

};
export default useCustomer;