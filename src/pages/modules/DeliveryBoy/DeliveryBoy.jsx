import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye, } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import useDeliveryBoy from "../../../hooks/deliveryBoy/deliveryBoy";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
import PagePath2 from "../../../components/PagePath2";
import Pagination from "../../../components/Pagination";
import useDashboard from "../../../hooks/dashboard/useDashboard";
import { LuArrowUpDown } from "react-icons/lu";


const DelBoyList = () => {

  const { fetchDeliveryBoyList, deliveryBoys, deleteDeliveryBoy } = useDeliveryBoy()
  const { fetchBranchNames, branchNameDetails } = useDashboard();


  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [branch, setBranch] = useState("")
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc");

  const [selectedBranch, setSelectedBranch] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDelBoy, setSelectedDelBoy] = useState(null);

  useEffect(() => {
    fetchDeliveryBoyList(limit, page, search, branch, sortOrder);
    fetchBranchNames()
  }, [limit, page, search, branch, sortOrder]);


  console.log("deliveryboys", deliveryBoys)

  const handleDeleteClick = (deliveryBoy) => {
    setSelectedDelBoy(deliveryBoy);
    setShowDeleteDialog(true);
  };

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false);
    fetchDeliveryBoyList(limit, page, search, branch, sortOrder);
  };

  const confirmDelete = async () => {
    if (selectedDelBoy) {
      console.log("selectedDelBoy", selectedDelBoy);
      try {
        await deleteDeliveryBoy(selectedDelBoy._id);
        fetchDeliveryBoyList(limit, page, search, branch, sortOrder);
      } catch (error) {
        console.error("Error deleting customer:", error);
      }
      setShowDeleteDialog(false);
    }
  };

  const onPageChange = (data) => {
    setPage(data);
    fetchDeliveryBoyList(limit, data, search, branch, sortOrder);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchDeliveryBoyList(data, page, search, branch, sortOrder);
  };

  const handleSearch = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);
    fetchDeliveryBoyList(limit, page, newSearch, branch, sortOrder);
  };
  

  const handleSort = () => {
    const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newSortOrder);
    fetchDeliveryBoyList(limit, page, search, branch, newSortOrder);
  };


  return (
    <div className="w-[100%]">
      <ConfirmationDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title={`Are you sure you want to delete ${selectedDelBoy?.fullName}?`}
        confirmText="Delete"
      />

      <PagePath2
        title="Delivery Boy List"
        showSearch={true}
        searchTerm={search}
        handleSearchTerm={handleSearch}
        addButtonLink="/deliveryboy/addDelBoy"
        addButtonText="Add "
        placeholder="Search by full name"
      />

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="bg-white my-3 gap-4 text-black font-semibold p-5 rounded-md shadow">
          <h1 className="ml-1 text-lg">Select Branch</h1>
          <div className="mx-auto mt-6 border rounded-md border-gray-200 bg-white">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full px-4 py-3 text-left  text-gray-800 flex justify-between items-center hover:bg-gray-100"
            >
              {selectedBranch || "Supply Wing"}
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
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4 text-left w-[20%]">
                  <div className="flex items-center">
                    Full Name{" "}
                    <LuArrowUpDown
                      className="ml-2 cursor-pointer"
                      onClick={handleSort}
                    />
                  </div>
                </th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody >

              {deliveryBoys?.deliveryBoys?.map((deliveryBoy, index) => (
                <tr key={deliveryBoy?._id}
                  className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] ">
                  <td className="p-4 text-center">{((page - 1) * 10) + (index + 1)}</td>
                  <td className="py-4">
                    <div className="flex  items-center gap-4 ">
                      <img
                        src={deliveryBoy?.image}
                        alt={deliveryBoy?.fullName}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <span className="flex items-center">{deliveryBoy?.fullName}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">{deliveryBoy?.email}</td>
                  <td className="p-4 truncate max-w-xs text-center">{deliveryBoy?.phoneNumber}</td>
                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                    <button onClick={() => { navigate(`/deliveryboy/viewDelInfo/${deliveryBoy?._id}`) }} className="text-red-500 cursor-pointer hover:text-red-700">
                      <VscEye />
                    </button>
                    <button onClick={() => { navigate(`/deliveryboy/editDelBoy/${deliveryBoy?._id}`) }} className="text-red-500 cursor-pointer hover:text-red-700">
                      <FaEdit />
                    </button>
                    <button className="text-red-500 cursor-pointer hover:text-red-700"
                      onClick={() => handleDeleteClick(deliveryBoy)}
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center text-xl text-gray-700 mt-10 ">
          <p className="whitespace-nowrap">
            {deliveryBoys?.currentPage && deliveryBoys?.totalDeliveryBoys ? (
              <>
                Showing {(deliveryBoys?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  deliveryBoys?.currentPage * limit,
                  deliveryBoys?.totalDeliveryBoys
                )}{" "}
                of {deliveryBoys?.totalDeliveryBoys} Entries
              </>
            ) : (
              "Data Not Found"
            )}
          </p>

          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={deliveryBoys?.currentPage}
              totalPage={deliveryBoys?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
      </div>

    </div>
  );
};

export default DelBoyList;
