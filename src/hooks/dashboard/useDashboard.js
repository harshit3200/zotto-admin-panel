import useFetch from "../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../config/index";

import { branchCountAtom } from "../../state/dashboardState/dashboardState";
import { deliveryboyCountAtom } from "../../state/dashboardState/dashboardState";
import { customerCountAtom } from "../../state/dashboardState/dashboardState";
import { orderCountAtom } from "../../state/dashboardState/dashboardState";
import { branchOverviewAtom } from "../../state/dashboardState/dashboardState";
import { deliveryReportsAtom } from "../../state/dashboardState/dashboardState";
import { incomeReportsAtom } from "../../state/dashboardState/dashboardState";
import { branchesAtom } from "../../state/dashboardState/dashboardState";
import { yearListAtom } from "../../state/dashboardState/dashboardState";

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
            setBranchDetails(res?.totalBranches);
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
            setDeliveryboyDetails(res?.totalDelieveryBoys);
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
            setCustomerDetails(res?.totalCustomers);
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
            setOrderDetails(res?.orders);
            setLoading(false);
          }
        } catch (error) {
          console.error("Error fetching query details:", error);
          setLoading(false);
        }
      };

    const fetchBranchOverview = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getBranchOverview`,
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

    const fetchDeliveryReports = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getDeliveryReport`,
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

    const fetchIncomeReports = async () => {
        setLoading(true);
        try {
          const res = await fetchData({
            method: "GET",
            url: `${conf.apiBaseUrl}dashboard/getIncomeOverview`,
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
            setBranchNameDetails(res?.branchNames);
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