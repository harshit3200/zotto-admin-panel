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


const DelBoyList = () => {

  const { fetchDeliveryBoyList, deliveryBoys , deleteDeliveryBoy } = useDeliveryBoy()

  const [rows, setRows] = useState([
    { id: 1, name: "Jane Cooper", phoneNo: "+919876543210", email: "jane@gmai.com", image: "https://randomuser.me/api/portraits/women/1.jpg" },
    { id: 2, name: "Devon Lane", phoneNo: "+919876543210", email: "Devon@gmai.com", image: "https://randomuser.me/api/portraits/men/1.jpg" },
    { id: 3, name: "Jenny Wilson", phoneNo: "+919876543210", email: "Jenny@gmai.com", image: "https://randomuser.me/api/portraits/women/2.jpg" },
    { id: 4, name: "Savannah Nguyen", phoneNo: "+919876543210", email: "Savanah@gmai.com", image: "https://randomuser.me/api/portraits/women/3.jpg" },
    { id: 5, name: "Jacob Jones", phoneNo: "+919876543210", email: "Jacob@gmai.com", image: "https://randomuser.me/api/portraits/men/2.jpg" },
  ]);

  const navigate = useNavigate()
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredRows = rows.filter((row) =>
    row.name.toLowerCase().includes(search.toLowerCase())
  );
  const paginatedRows = filteredRows.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };



  const [isOpen, setIsOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState('Supply Wing');
  const branches = ['Supply Wing1 ', 'Supply Wing2', 'Supply Wing3', 'Supply Wing4'];

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDelBoy, setSelectedDelBoy] = useState(null);

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false); // close accordion after selection
  };
  const goToAdd = () => {
    navigate('/deliveryBoy/addDelBoy')
  }
  useEffect(() => {
    fetchDeliveryBoyList();
  }, []);

  console.log("deliveryboys", deliveryBoys)

  const handleDeleteClick = (deliveryBoy) => {
    setSelectedDelBoy(deliveryBoy);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (selectedDelBoy) {
      console.log("selectedDelBoy", selectedDelBoy);
      try {
        await deleteDeliveryBoy(selectedDelBoy._id);
        // fetchCustomers(limit, page, search);
        fetchDeliveryBoyList();
      } catch (error) {
        console.error("Error deleting customer:", error);
      }
      setShowDeleteDialog(false);
    }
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
      <div className="flex lg:flex lg:flex-row flex-col px-4 py-2 bg-white shadow-xs rounded-sm justify-between items-center pb-4 mb-4 ">
        <h2 className="text-xl font-semibold ">Delivery Boy List</h2>
        <div className="flex justify-between items-center ml-6 my-4">
          <div className="flex gap-2 items-center"><label>Search:</label>
            <input
              type="text"
              placeholder="Search by full name"
              className="border p-2 rounded"
            // value={searchTerm}
            // onChange={handleSearchTerm}
            />
          </div>
        </div>
        <button
          // onClick={() => setAddProduct(true)}
          onClick={goToAdd}
          className="bg-[#FF6584] text-white px-6 py-2 rounded flex items-center gap-2 hover:bg-red-600"
        >
          <FaPlus /> Add
        </button>
      </div>

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="bg-white my-3 gap-4 text-gray-600 font-semibold p-5">
          <h1 className="ml-1 text-xl font-bold">Select Branch</h1>
          <div className="mx-auto mt-6 border rounded-md border-zinc-200 bg-white">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
            >
              {selectedBranch}
              <span className="text-lg">{isOpen ? (<MdOutlineKeyboardArrowUp className="size-6" />) : (<IoIosArrowDown />)}</span>
            </button>

            {isOpen && (
              <div className="px-4 py-2 border-t text-gray-700 space-y-2 ">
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
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4 w-[20%]">Full Name</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody >

              {deliveryBoys?.deliveryBoys?.map((deliveryBoy, index) => (
                <tr key={deliveryBoy._id}
                  className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] ">
                  <td className="p-4 text-center">0{index + 1}</td>
                  <td className="py-4">
                    <div className="flex justify-center items-center gap-4 ">
                      <img
                        src={deliveryBoy?.image}
                        alt={deliveryBoy?.fullName}
                        className="w-16 h-16 rounded-full"
                      />
                      <span className="flex items-center">{deliveryBoy?.fullName}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">{deliveryBoy?.email}</td>
                  <td className="p-4 truncate max-w-xs text-center">{deliveryBoy?.phoneNumber}</td>
                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                    <button onClick={() => { navigate(`/deliveryBoy/viewDelInfo/${deliveryBoy?._id}`) }} className="text-red-500 cursor-pointer hover:text-red-700">
                      <VscEye />
                    </button>
                    <button onClick={() => { navigate(`/deliveryBoy/editDelBoy/${deliveryBoy?._id}`) }} className="text-red-500 cursor-pointer hover:text-red-700">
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
          <span>
            Showing{" "}
            {Math.min((page - 1) * rowsPerPage + 1, filteredRows.length)} to{" "}
            {Math.min(page * rowsPerPage, filteredRows.length)} of{" "}
            {filteredRows.length} entries
          </span>
          <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 border border-[#FF6584] rounded-lg"
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(idx + 1)}
                className={`p-2 border rounded-lg ${page === idx + 1 ? "bg-[#FF6584] text-white" : ""
                  } w-[40px]`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 border border-[#FF6584] rounded-lg"
            >
              Next
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default DelBoyList;
