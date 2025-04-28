import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import useCustomer from "../../../hooks/customer/useCustomer";
import useDashboard from "../../../hooks/dashboard/useDashboard";
import profileImg from "../../../assets/profileImg.png";
import { LuArrowUpDown } from "react-icons/lu";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
import Pagination from "../../../components/Pagination";

const CustomerList = () => {
  const { fetchCustomers, customers, deleteCustomer } = useCustomer();
  const { fetchBranchNames, branchNameDetails } = useDashboard();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);

  const [isOpen, setIsOpen] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchCustomers(limit, page, search, selectedBranch, sortOrder);
    fetchBranchNames();
  }, [limit, page, search, selectedBranch, sortOrder]);

  const onPageChange = (data) => {
    setPage(data);
    fetchCustomers(limit, data, search, selectedBranch, sortOrder);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchCustomers(data, page, search, selectedBranch, sortOrder);
  };
  const handleSearch = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);
    fetchCustomers(limit, page, newSearch, selectedBranch, sortOrder);
  };

  const handleDeleteClick = (customer) => {
    setSelectedCustomer(customer);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (selectedCustomer) {
      console.log("selectedCustomer", selectedCustomer);
      try {
        await deleteCustomer(selectedCustomer._id);
        fetchCustomers(limit, page, search);
      } catch (error) {
        console.error("Error deleting customer:", error);
      }
      setShowDeleteDialog(false);
    }
  };

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false);
    fetchCustomers(limit, page, search, sortOrder);
  };
  const handleSort = () => {
    const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newSortOrder);
    fetchCustomers(limit, page, search, selectedBranch, newSortOrder); 
  };

  return (
    <div className="w-full">
      <ConfirmationDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title={`Are you sure you want to delete ${selectedCustomer?.fullName}?`}
        confirmText="Delete"
      />
      <div className="flex flex-col lg:flex-row p-4 bg-white shadow rounded-sm items-center pb-4 mb-4">
        <h2 className="text-xl font-semibold">Customer List</h2>
        <div className="flex justify-between items-center ml-6 my-4">
          <div className="flex gap-2 items-center">
            <label className="font-medium">Search:</label>
            <input
              type="text"
              placeholder="Customer name"
              className="border p-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
              value={search}
              onChange={handleSearch}
            />
          </div>
        </div>
      </div>
      <div className="bg-white my-3 gap-4 text-gray-600 font-semibold p-5 rounded-md shadow">
        <h1 className="ml-1">Select Branch</h1>
        <div className="mx-auto mt-6 border rounded-md border-gray-200 bg-white">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center hover:bg-gray-100"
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
                  className="hover:text-pink-500 cursor-pointer"
                  onClick={() => handleSelect(branch.branchName)}
                >
                  {branch.branchName}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white  p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full">
        <div className="w-full max-h-[500px] overflow-auto scrollbar-hide">
          <table className="w-full rounded-md overflow-hidden border border-gray-200">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4 ">SR.No</th>
                <th className="p-4 text-left w-[20%]">
                  <div className="flex items-center">
                    Full Name{" "}
                    <LuArrowUpDown
                      className="ml-2 cursor-pointer"
                      onClick={handleSort}
                    />
                  </div>
                </th>
                <th className="p-4 ">Phone Number</th>
                <th className="p-4 ">Full Address</th>
                <th className="p-4 ">Action</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(customers?.customers) &&
                customers?.customers.map((customer, index) => (
                  <tr
                    className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] "
                    key={customer._id}
                  >
                    <td className="p-4 text-center">
                      {(customers?.currentPage - 1) * limit + (index + 1)}
                    </td>
                    <td className="py-4 text-center">
                      <div className="flex items-center gap-4">
                        <img
                          src={customer?.image || profileImg}
                          alt={customer?.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <span>{customer?.fullName}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">{customer?.phoneNumber}</td>
                    <td className="p-4 truncate max-w-xs text-center">
                      {customer?.fullAddress}
                    </td>
                    <td className="p-4 flex justify-center items-center gap-3">
                      <button
                        onClick={() => {
                          navigate(`/customers/viewInfo/${customer._id}`);
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        <VscEye />
                      </button>
                      <button
                        onClick={() => {
                          navigate(
                            `/customers/editCustomerInfo/${customer._id}`
                          );
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(customer)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {customers?.currentPage && customers?.totalCustomers ? (
              <>
                Showing {(customers?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  customers?.currentPage * limit,
                  customers?.totalCustomers
                )}{" "}
                of {customers?.totalCustomers} Entries
              </>
            ) : (
              "Loading..."
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={customers?.currentPage}
              totalPage={customers?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerList;
