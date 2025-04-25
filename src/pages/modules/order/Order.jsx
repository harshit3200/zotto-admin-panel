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
  const { fetchBranchNames, branchNameDetails, } = useDashboard();
  const navigate = useNavigate();
  const [rows, setRows] = useState([
    {
      id: 1,
      Date: "10/03/2025",
      Status: "Delivered",
      OrderId: "9B76HD545E1884",
    },
    {
      id: 2,
      Date: "10/03/2025",
      Status: "In Process",
      OrderId: "9B76HD545E1884",
    },
    {
      id: 3,
      Date: "10/03/2025",
      Status: "In Process",
      OrderId: "9B76HD545E1884",
    },
    {
      id: 4,
      Date: "10/03/2025",
      Status: "Delivered",
      OrderId: "9B76HD545E1884",
    },
    {
      id: 5,
      Date: "10/03/2025",
      Status: "Delivered",
      OrderId: "9B76HD545E1884",
    },
  ]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [overlay, setOverlay] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [blockedUsers, setBlockedUsers] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select Branch");
 

  useEffect(() => {
    fetchBranchNames();
    fetchOrders(limit, page, search);
  }, []);
  

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false); // close accordion after selection
  };

  const blockUserHandler = (id) => {
    setBlockedUsers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredRows = rows.filter((row) =>
    row.OrderId.toLowerCase().includes(search.toLowerCase())
  );

  const onPageChange = (data) => {
    setPage(data);
    fetchOrders(limit, data, search);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchOrders(data, page, search);
  };
  const branches = branchNameDetails?.branches || [];

  return (
    <div className="p-2 relative">
      <div className="flex items-center px-5 py-4">
        <h1 className="text-2xl font-[500] mr-20">Order</h1>
        <div className="flex justify-between items-center ">
          <div className="flex gap-2 items-center ">
            <label>Search:</label>
            <input
              type="text"
              // placeholder="Search products..."
              className="border p-2 rounded-lg h-8"
              // value={searchQuery}
              // onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="bg-white my-3  gap-4 text-gray-600 font-semibold p-5">
        {/* <h1 className="ml-1">Select Branch</h1> */}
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
              {branches?.map((branch) => (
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
                    Date <LuArrowUpDown />
                  </span>
                </th>
                <th className="p-2 break-words text-lg ">
                  <span className="flex  justify-center items-center gap-2">
                    Order ID
                    <LuArrowUpDown />
                  </span>
                </th>
                <th className="p-2 break-words text-lg">Order Status</th>
                <th className="p-2 break-words text-lg">Action</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {orders?.data.map((row, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-[#FFFAFB]" : "bg-white"
                  } text-gray-500 font-semibold h-[80px]`}
                >
                  <td className="py-4 px-2 max-md:text-xs break-words">
                    {(page - 1) * limit + index + 1}
                  </td>
                  <td className="py-4 px-2 text-start break-words w-[10vw] max-md:text-xs">
                    {new Date(row.orderDate).toISOString().split("T")[0]}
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
                          navigate(`/order/viewOrder/${row.orderId}`);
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

        {/* Block overlay */}
        {overlay && (
          <div className="flex justify-center items-center w-full h-full absolute z-40 top-0 bg-opacity-50">
            <div className="flex flex-col gap-8 bg-white min-w-[70%] md:min-w-[25vw] min-h-[25vh] rounded-md shadow-md">
              <h1 className="font-[600] text-lg mt-10 text-center">
                Are you sure want to{" "}
                {blockedUsers[overlay] ? "Unblock" : "Block"}?
              </h1>
              <div className="flex justify-around gap-6 my-2 items-center mx-6">
                <button
                  className="cursor-pointer text-[#c02727] bg-[#ffffff] border-2 border-[#c02727] px-8 py-2 rounded-md font-[500] text-sm"
                  onClick={() => setOverlay(!overlay)}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    blockUserHandler(overlay);
                    setOverlay(!overlay);
                  }}
                  className="cursor-pointer bg-[#c02727] text-[#ffffff] px-11 py-2 rounded-md font-[500] text-sm"
                >
                  {blockedUsers[overlay] ? "Unblock" : "Block"}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="px-4 py-4 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {(page - 1) * limit + 1} to{" "}
            {Math.min(page * limit, orders?.pagination?.total)} of{" "}
            {orders?.pagination?.total} Entries
          </div>

          <Pagination
            currentPage={orders?.page || 1}
            totalPage={orders?.totalPages || 1}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Order;
