import React, { useEffect, useState } from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { LuArrowUpDown } from "react-icons/lu";
import { VscEye } from "react-icons/vsc";
import { useNavigate } from "react-router-dom";
import useOrder from "../../../hooks/order/useOrder";
import useDashboard from "../../../hooks/dashboard/useDashboard";
import Pagination from "../../../components/Pagination";

const Order = () => {
  const { fetchOrders, orders } = useOrder();
  const { fetchBranchNames, branchNameDetails } = useDashboard();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchBranchNames();
    fetchOrders(limit, page, selectedBranch, search, sortOrder);
  }, [limit, page, selectedBranch, search, sortOrder]);

  const onPageChange = (data) => {
    setPage(data);
    fetchOrders(limit, data, selectedBranch, search, sortOrder);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchOrders(data, page, selectedBranch, search, sortOrder);
  };

  const handleSearch = (e) => {
    const rawDate = e.target.value;
    const formattedDate = rawDate
      ? new Date(rawDate).toLocaleDateString("en-GB")
      : "";
    setSearch(formattedDate);
    fetchOrders(limit, page, selectedBranch, formattedDate, sortOrder);
  };

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false);
    fetchOrders(limit, page, selectedBranch, search, sortOrder);
  };
  const handleSort = () => {
    const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newSortOrder);
    fetchOrders(limit, page, selectedBranch, search, newSortOrder);
  };

  return (
    <div className="p-2 relative">
      <div className="flex items-center px-5 py-4">
        <h1 className="text-2xl font-[500] mr-20">Order</h1>
        <div className="flex justify-between items-center ">
          <div className="flex gap-2 items-center ">
            <label>Search:</label>
            <input
              type="date"
              className="border p-2 rounded-lg h-8"
              placeholder="Search products..."
              value={search}
              onChange={handleSearch}
            />
          </div>
        </div>
      </div>
      <div className="bg-white my-3  gap-4 text-gray-600 font-semibold p-5">
        <h1 className="ml-1">Select Branch</h1>
        <div className="mx-auto mt-6 border rounded-md border-zinc-200 bg-white">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
          >
            {selectedBranch}
            <span className="text-lg">
              {isOpen ? (
                <MdOutlineKeyboardArrowUp className="size-6" />
              ) : (
                <IoIosArrowDown />
              )}
            </span>
          </button>

          {isOpen && (
            <div className="px-4 py-2 border-t text-gray-700 space-y-2">
              {branchNameDetails?.map((branch) => (
                <p
                  key={branch._id}
                  className="hover:text-blue-600 cursor-pointer"
                  onClick={() => handleSelect(branch.branchName)}
                >
                  {branch.branchName}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-5">
        <div className="overflow-x-auto">
          <table className="table-auto w-full border border-gray-400">
            <thead>
              <tr className="bg-[#FF6584] text-xl text-white text-center">
                <th className="h-[80px] p-2 text-lg">Sr. No.</th>
                <th className="p-2 text-lg ">
                  <span className="flex items-center gap-2">
                    Date
                    <LuArrowUpDown
                      className="ml-2 cursor-pointer"
                      onClick={handleSort}
                    />
                  </span>
                </th>
                <th className="p-2 break-words text-lg ">
                  <span className="flex  justify-center items-center gap-2">
                    Order ID
                    <LuArrowUpDown
                      className="ml-2 cursor-pointer"
                      onClick={handleSort}
                    />
                  </span>
                </th>
                <th className="p-2 break-words text-lg">Order Status</th>
                <th className="p-2 break-words text-lg">Action</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {orders?.data?.map((row, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-[#FFFAFB]" : "bg-white"
                  } text-gray-500 font-semibold h-[80px]`}
                >
                  <td className="py-4 px-2 max-md:text-xs break-words">
                    {(orders?.currentPage - 1) * limit + (index + 1)}
                  </td>
                  <td className="py-4 px-2 text-start break-words w-[10vw] max-md:text-xs">
                    {row.orderDate}
                  </td>
                  <td className="py-4 px-2 max-md:text-xs break-words">
                    {row.orderId}
                  </td>
                  <td
                    className={`py-4 px-2 max-md:text-xs break-words font-medium ${
                      row.orderStatus === "Delivered"
                        ? "text-green-600"
                        : row.orderStatus === "In Process"
                        ? "text-yellow-500"
                        : row.orderStatus === "Cancelled"
                        ? "text-red-600"
                        : "text-black" // default for "In Process" or others
                    }`}
                  >
                    {row.orderStatus}
                  </td>
                  <td className="py-4 px-2 pt-5">
                    <div className="flex gap-2 justify-center flex-wrap items-center">
                      <button
                        onClick={() => {
                          navigate(`/order/viewOrder/${row.id}`);
                        }}
                        className="text-red-500 cursor-pointer hover:text-red-700"
                      >
                        <VscEye />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-4 flex items-center justify-between">
          <p className="whitespace-nowrap">
            {orders?.currentPage && orders?.total ? (
              <>
                Showing {(orders?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(orders?.currentPage * limit, orders?.total)} of{" "}
                {orders?.total} Entries
              </>
            ) : (
              "Loading..."
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={orders?.currentPage}
              totalPage={orders?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
