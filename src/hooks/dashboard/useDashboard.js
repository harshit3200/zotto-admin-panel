import useFetch from "../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../config/index";

import { 
  branchCountAtom,
  deliveryboyCountAtom ,
  customerCountAtom,
  orderCountAtom,
  branchOverviewAtom,
  deliveryReportsAtom,
  incomeReportsAtom,
  branchesAtom,
  yearListAtom,
} from "../../state/dashboardState/dashboardState";

const useDashboard = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);

    const [branchDetails, setBranchDetails] = useRecoilState(branchCountAtom);
    const [deliveryboyDetails, setDeliveryboyDetails ] = useRecoilState(deliveryboyCountAtom);
    const [customerDetails, setCustomerDetails ] = useRecoilState(customerCountAtom);
    const [orderDetails, setOrderDetails ] = useRecoilState(orderCountAtom);
    const [branchOverviewDetails, setBranchOverviewDetails ] = useRecoilState(branchOverviewAtom);
    const [deliveryReportDetails, setDeliveryReportDetails ] = useRecoilState(deliveryReportsAtom);
    const [incomeReportDetails, setIncomeReportDetails ] = useRecoilState(incomeReportsAtom);
    const [branchNameDetails, setBranchNameDetails ] = useRecoilState(branchesAtom);
    const [yearListDetails, setYearListDetails ] = useRecoilState(yearListAtom);
    
    const fetchBranchDetails = async () => {
      setLoading(true);
      try {
        const res = await fetchData({
          method: "GET",
          url: `${conf.apiBaseUrl}dashboard/getAllBranchesCount`,
        });
  
        if (res) {
            setBranchDetails(res);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching query details:", error);
        setLoading(false);
      }
    };

    const fetchDeliveryboyDetails = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getAllDelieveryBoysCount`,
          });
    
          if (res) {
            setDeliveryboyDetails(res);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };

    const fetchCustomerCount = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getAllCustomersCount`,
          });
    
          if (res) {
            setCustomerDetails(res);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };

    const fetchOrderCount = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getAllOrdersCount`,
          });
    
          if (res) {
            setOrderDetails(res);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };

    const fetchBranchOverview = async (selectedBranch, selectedDate) => {
        const year = selectedDate;
        const branch = selectedBranch;
        setLoading(true);
          try {
            const res = await fetchData({
              method: "GET",
              url: `${conf.apiBaseUrl}dashboard/getBranchOverview?year=${year}&branch=${branch} Pub`,
            });
      
            if (res) {
              setBranchOverviewDetails(res?.report);
              setLoading(false);
            }
          } catch (error) {
            console.error("Error fetching query details:", error);
            setLoading(false);
          }
      };

    const fetchDeliveryReports = async (selectedDeliveryDate,selectedDeliveryBranch) => {
      const year = selectedDeliveryDate;
        const branch = selectedDeliveryBranch;
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getDeliveryReport?branch=${branch} Pub&year=${year}`,
          });
    
          if (res) {
            setDeliveryReportDetails(res?.report);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };

    const fetchIncomeReports = async (selectedIncomeBranch) => {
      const branch = selectedIncomeBranch;
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getIncomeOverview?branch=${branch} Pub`,
          });
    
          if (res) {
            setIncomeReportDetails(res);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };

    const fetchBranchNames = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getAllBranchesDropdown`,
          });
    
          if (res) {
            setBranchNameDetails(res?.branches);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };

    const fetchYearList = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getYearDropdownData`,
          });
    
          if (res) {
            setYearListDetails(res);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };
    
  
    return {
        fetchBranchDetails,
        branchDetails,

        fetchDeliveryboyDetails,
        deliveryboyDetails,
        
        fetchCustomerCount,
        customerDetails,

        fetchOrderCount,
        orderDetails,

        fetchBranchOverview,
        branchOverviewDetails,

        fetchDeliveryReports,
        deliveryReportDetails,

        fetchIncomeReports,
        incomeReportDetails,

        fetchBranchNames,
        branchNameDetails,

        fetchYearList,
        yearListDetails,
    };
  };
  export default useDashboard;