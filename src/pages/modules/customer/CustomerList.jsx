import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import useCustomer from "../../../hooks/customer/useCustomer";
import profileImg from "../../../assets/profileImg.png";
import { LuArrowUpDown } from "react-icons/lu";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
// import Pagination from "../../../components/Pagination";

const CustomerList = () => {
  const { fetchCustomers, customers, deleteCustomer } = useCustomer();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);

  const [isOpen, setIsOpen] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState("Select Branch");
  const branches = [
    "Supply Wing1 ",
    "Supply Wing2",
    "Supply Wing3",
    "Supply Wing4",
  ];

  useEffect(() => {
    fetchCustomers(limit, page, search);
  }, []);
  console.log("customerList", customers);

  const onPageChange = (data) => {
    setPage(data);
    fetchCustomers(data, limit, search);
  };
  // const onItemsPerPageChange = (data) => {
  //   setLimit(data);
  //   fetchCustomers(data, page, search);
  // };
  const handleSearch = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);
    fetchCustomers(limit, page, search);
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
    setIsOpen(false); // close accordion after selection
  };

  return (
    <div className="w-[100%]">
      <ConfirmationDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title={`Are you sure you want to delete ${selectedCustomer?.fullName}?`}
        confirmText="Delete"
      />
      <div className="flex lg:flex lg:flex-row flex-col p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-xl font-semibold ">Customer List</h2>
        <div className="flex justify-between items-center ml-6 my-4">
          <div className="flex gap-2 items-center">
            <label>Search:</label>
            <input
              type="text"
              placeholder="Customer name"
              className="border p-2 rounded"
              value={search}
              onChange={handleSearch}
            />
          </div>
        </div>
      </div>
      <div className="bg-white my-3 gap-4 text-gray-600 font-semibold p-5">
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
              {branches.map((branch) => (
                <p
                  key={branch}
                  className="hover:text-blue-600 cursor-pointer"
                  onClick={() => handleSelect(branch)}
                >
                  {branch}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full">
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4 w-[20%]">
                  <div className="flex items-center pl-6">
                    Full Name <LuArrowUpDown />
                  </div>
                </th>
                <th className="p-4">PhoneNumber</th>
                <th className="p-4">Full Address</th>
                <th className="p-4">Action</th>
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
                      {(customers?.currentPage - 1) * 10 + (index + 1)}
                    </td>
                    <td className="py-4 text-center">
                      <div className="flex items-center gap-4 pl-4">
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
                    <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                      <button
                        onClick={() => {
                          navigate(`/customers/viewInfo/${customer._id}`);
                        }}
                        className="text-red-500 cursor-pointer hover:text-red-700"
                      >
                        <VscEye />
                      </button>
                      <button
                        onClick={() => {
                          navigate(
                            `/customers/editCustomerInfo/${customer._id}`
                          );
                        }}
                        className="text-red-500 cursor-pointer hover:text-red-700"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(customer)}
                        className="text-red-500 cursor-pointer hover:text-red-700"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center text-xl text-gray-700 mt-10">
          <span>
            Showing{" "}
            {Math.min(
              (page - 1) * limit + 1,
              customers?.customers?.length || 0
            )}{" "}
            to {Math.min(page * limit, customers?.customers?.length || 0)} of{" "}
            {customers?.customers?.length || 0} entries
          </span>
          <div className="flex items-center gap-4">
            {/* Pagination Buttons */}
            <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
              <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                className={`px-4 py-2 border border-[#FF6584] rounded-lg ${
                  page === 1 ? "opacity-50 cursor-not-allowed" : ""
                }`}
                aria-label="Previous Page"
              >
                Previous
              </button>
              {[
                ...Array(
                  Math.ceil((customers?.customers?.length || 0) / limit)
                ),
              ].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => onPageChange(idx + 1)}
                  className={`p-2 border rounded-lg ${
                    page === idx + 1 ? "bg-[#FF6584] text-white" : ""
                  } w-[40px]`}
                  aria-label={`Page ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                onClick={() => onPageChange(page + 1)}
                disabled={
                  page ===
                  Math.ceil((customers?.customers?.length || 0) / limit)
                }
                className={`px-4 py-2 border border-[#FF6584] rounded-lg ${
                  page ===
                  Math.ceil((customers?.customers?.length || 0) / limit)
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
                aria-label="Next Page"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerList;
