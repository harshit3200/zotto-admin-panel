import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { FiArrowUpRight } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { useEffect } from "react";
import useDashboard from "../../../hooks/dashboard/useDashboard";

const colorMap = {
  red: {
    text: "text-red-500",
    bg: "bg-red-100",
    border: "border-red-500",
    pillText: "text-red-600",
    radius: "rounded-full",
  },
  green: {
    text: "text-green-500",
    bg: "bg-green-100",
    border: "border-green-500",
    pillText: "text-green-600",
  },
  blue: {
    text: "text-blue-500",
    bg: "bg-blue-100",
    border: "border-blue-500",
    pillText: "text-blue-600",
  },
  yellow: {
    text: "text-yellow-500",
    bg: "bg-yellow-100",
    border: "border-yellow-500",
    pillText: "text-yellow-600",
  },
};

export default function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select Branch");

  const [isDateOpen, setIsDateOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("Date");

  const [isDeliveryDateOpen, setIsDeliveryDateOpen] = useState(false);
  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState("Date");

  const [isDeliveryBranchOpen, setIsDeliveryBranchOpen] = useState(false);
  const [selectedDeliveryBranch, setSelectedDeliveryBranch] =
    useState("Select Branch");

  const [incomeBranchOpen, setIsIncomeBranchOpen] = useState(false);
  const [selectedIncomeBranch, setSelectedIncomeBranch] =
    useState("Select Branch");

  const {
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
  } = useDashboard();

  useEffect(() => {
    fetchBranchDetails();
    fetchDeliveryboyDetails();
    fetchCustomerCount();
    fetchOrderCount();

    fetchBranchOverview(selectedBranch, selectedDate);
    fetchDeliveryReports(selectedDeliveryDate, selectedDeliveryBranch);
    fetchIncomeReports(selectedIncomeBranch);

    fetchBranchNames();
    fetchYearList();
  }, [
    selectedBranch,
    selectedDate,
    selectedDeliveryDate,
    selectedDeliveryBranch,
    selectedIncomeBranch,
  ]);

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false);
  };

  const years = yearListDetails?.years;
  const handleYear = (year) => {
    setSelectedDate(year);
    setIsDateOpen(false);
  };

  const handleDeliveryYear = (year) => {
    setSelectedDeliveryDate(year);
    setIsDeliveryDateOpen(false);
  };

  const handleDeliveryBranch = (branch) => {
    setSelectedDeliveryBranch(branch);
    setIsDeliveryBranchOpen(false);
  };

  const handleIncomeBranch = (branch) => {
    setSelectedIncomeBranch(branch);
    setIsIncomeBranchOpen(false);
  };

  const data = [
    {
      label: "Total Customer",
      total: customerDetails?.totalCustomers,
      change: customerDetails?.changePercent,
      month: customerDetails?.thisMonth,
      color: "blue",
    },
    {
      label: "Total Delivery Boy",
      total: deliveryboyDetails?.totalDeliveryBoys,
      change: deliveryboyDetails?.changePercent,
      month: deliveryboyDetails?.thisMonth,
      color: "green",
    },
    {
      label: "Total Order",
      total: orderDetails?.totalOrders,
      change: orderDetails?.changePercent,
      month: orderDetails?.thisMonth,
      color: "red",
    },
    {
      label: "Total Branch",
      total: branchDetails?.totalBranches,
      change: branchDetails?.changePercent,
      month: branchDetails?.thisMonth,
      color: "yellow",
    },
  ];

  return (
    <div className="p-2 space-y-6 scrollbar-hidden">
      {/* Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {data.map(({ label, total, change, month, color }, i) => {
          const styles = colorMap[color] || {};
          return (
            <div
              key={i}
              className="bg-white rounded-xl shadow p-5 border border-gray-100"
            >
              <div className="text-gray-600 text-lg mb-2">{label}</div>
              <div className="flex items-center gap-3">
                <div className="text-2xl font-bold">{total}</div>
                <div
                  className={`flex items-center gap-1 text-sm px-2 py-1 rounded-lg border ${styles.border} ${styles.bg} ${styles.pillText}`}
                >
                  <FiArrowUpRight className="w-4 h-4" />
                  {change}
                </div>
              </div>
              <div className={`mt-2 text-sm ${styles.text}`}>
                {month} this month
              </div>
            </div>
          );
        })}
      </div>

      {/* Branch Overview */}
      <div className="bg-white rounded-xl p-4 shadow">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <h3 className="text-lg font-semibold">Branch Overview</h3>
          <div className="bg-white my-3 gap-4 text-gray-600 font-semibold p-5 flex ">
            <div className="border w-full rounded-md border-zinc-200 bg-white relative min-w-23">
              <button
                onClick={() => setIsDateOpen(!isDateOpen)}
                className="w-full px-4 py-2 text-left font-semibold text-gray-800 flex justify-between items-center"
              >
                {selectedDate}
                <span className="text-lg">
                  {isDateOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>

              {isDateOpen && (
                <div className="absolute left-0 top-full max-h-40 overflow-x-hidden z-50 w-full px-4 py-2 border-t text-gray-700 bg-white shadow-lg rounded-b-md space-y-2 min-w-20">
                  {years.map((year) => (
                    <p
                      key={year}
                      className="hover:text-blue-600 cursor-pointer"
                      onClick={() => handleYear(year)}
                    >
                      {year}
                    </p>
                  ))}
                </div>
              )}
            </div>
            <div className="w-full bg-white relative min-w-43">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full pl-2 border py-2 text-left font-semibold text-gray-800 flex justify-between items-center min-w-43 overflow-x-hidden border rounded-md border-zinc-200"
              >
                {selectedBranch}
                <span className="text-lg">
                  {isOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-5" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="absolute left-0 top-full z-50 w-full px-4 py-2 border-t text-gray-700 bg-white shadow-lg rounded-b-md space-y-2 min-w-43">
                  {branchNameDetails?.map((branch) => (
                    <p
                      key={branch?._id}
                      className="hover:text-blue-600 cursor-pointer"
                      onClick={() => handleSelect(branch?.branchName)}
                    >
                      {branch?.branchName}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-content mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-lg font-medium text-gray-900">
              Total Customer
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 ml-5 bg-green-500 rounded-sm"></div>
            <span className="text-lg font-medium text-gray-900">
              Total Delivery Boy
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 ml-5  bg-red-500 rounded-sm"></div>
            <span className="text-lg font-medium text-gray-900">
              Total Order
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={branchOverviewDetails}>
            <XAxis dataKey="month" />
            <Tooltip />
            <Bar dataKey="totalCustomer" fill="#3B82F6" name="Total Customer" />
            <Bar
              dataKey="totalDelivery"
              fill="#10B981"
              name="Total Delivery Boy"
            />
            <Bar dataKey="totalOrder" fill="#EF4444" name="Total Order" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Delivery Report */}
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
            <h3 className="text-lg font-semibold">Delivery Report</h3>
            <div className="flex gap-2 mt-2 md:mt-0">
              <div className="border w-full rounded-md border-zinc-200 bg-white relative min-w-23">
                <button
                  onClick={() => setIsDeliveryDateOpen(!isDeliveryDateOpen)}
                  className="w-full px-4 py-2 text-left font-semibold text-gray-800 flex justify-between items-center"
                >
                  {selectedDeliveryDate}
                  <span className="text-lg">
                    {isDeliveryDateOpen ? (
                      <MdOutlineKeyboardArrowUp className="size-6" />
                    ) : (
                      <IoIosArrowDown />
                    )}
                  </span>
                </button>

                {isDeliveryDateOpen && (
                  <div className="absolute left-0 top-full max-h-40 overflow-x-hidden z-50 w-full px-4 py-2 border-t text-gray-700 bg-white shadow-lg rounded-b-md space-y-2 min-w-20">
                    {years.map((year) => (
                      <p
                        key={year}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleDeliveryYear(year)}
                      >
                        {year}
                      </p>
                    ))}
                  </div>
                )}
              </div>
              <div className="w-full bg-white relative min-w-43">
                <button
                  onClick={() => setIsDeliveryBranchOpen(!isDeliveryBranchOpen)}
                  className="w-full pl-2 border py-2 text-left font-semibold text-gray-800 flex justify-between items-center min-w-43 overflow-x-hidden border rounded-md border-zinc-200"
                >
                  {selectedDeliveryBranch}
                  <span className="text-lg">
                    {isDeliveryBranchOpen ? (
                      <MdOutlineKeyboardArrowUp className="size-5" />
                    ) : (
                      <IoIosArrowDown />
                    )}
                  </span>
                </button>

                {isDeliveryBranchOpen && (
                  <div className="absolute left-0 top-full z-50 w-full px-4 py-2 border-t text-gray-700 bg-white shadow-lg rounded-b-md space-y-2 min-w-43">
                    {branchNameDetails?.map((branch) => (
                      <p
                        key={branch?._id}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleDeliveryBranch(branch?.branchName)}
                      >
                        {branch?.branchName}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={224}>
            <AreaChart data={deliveryReportDetails}>
              <XAxis dataKey="month" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="totalDelivery"
                stroke="#3B82F6"
                fill="#DBEAFE"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Income Overview */}
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold">Income Overview</h3>
              <p className="text-sm text-gray-500">This Week Statistics</p>
              <p className="text-xl font-bold mt-1">
                {incomeReportDetails?.totalIncome}
              </p>
            </div>
            <div>
              <div className="border w-full rounded-md border-zinc-200 bg-white relative min-w-43">
                <button
                  onClick={() => setIsIncomeBranchOpen(!incomeBranchOpen)}
                  className="w-full px-4 py-2 text-left font-semibold text-gray-800 flex justify-between items-center"
                >
                  {selectedIncomeBranch}
                  <span className="text-lg">
                    {incomeBranchOpen ? (
                      <MdOutlineKeyboardArrowUp className="size-6" />
                    ) : (
                      <IoIosArrowDown />
                    )}
                  </span>
                </button>

                {incomeBranchOpen && (
                  <div className="absolute left-0 top-full z-50 w-full px-4 py-2 border-t text-gray-700 bg-white shadow-lg rounded-b-md space-y-2 min-w-43">
                    {branchNameDetails?.map((branch) => (
                      <p
                        key={branch?._id}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleIncomeBranch(branch?.branchName)}
                      >
                        {branch?.branchName}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={incomeReportDetails?.incomeData}>
              <XAxis dataKey="day" />
              <Tooltip />
              <Bar dataKey="income" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
