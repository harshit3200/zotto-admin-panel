import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaEdit, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import UseTestimonial from "../../../hooks/testimonial/useTestimonial";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
import PagePath2 from "../../../components/PagePath2";
import profileImg from "../../../assets/profileImg.png";

const CustomerTestimonial = () => {
    const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState("");
  const { fetchTestimonial, testimonial, deleteTestimonial } = UseTestimonial();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const navigate= useNavigate();


  useEffect(() => {
    fetchTestimonial();
  },[]);
  console.log(testimonial);

  const confirmDelete = async () => {
    if (selectedCustomer) {
      console.log("selectedCustomer", selectedCustomer);
      try {
        await deleteTestimonial(selectedCustomer._id);
        fetchTestimonial();
      } catch (error) {
        console.error("Error deleting customer:", error);
      }
      setShowDeleteDialog(false);
    }
  };

  const filteredCustomers = testimonial?.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteClick = (customer) => {
    setSelectedCustomer(customer);
    setShowDeleteDialog(true);
  }

  const handleSearchTerm = (e) => {
    setSearchTerm(e.target.value);
    // optionally: do filtering or API calls here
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

    {/*   <div className="flex lg:flex lg:flex-row flex-col justify-between p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-xl font-semibold ">Customer Testimonial</h2>
        <div className="flex justify-between items-center my-4">
          <div className="flex gap-2 items-center">
            <label>Search:</label>
            <input
              type="text"
              placeholder=""
              className="border p-2 rounded"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={goAdd}
          className="bg-[#FF6584] text-white px-8 py-2 rounded flex items-center gap-2  my-4 lg:my-0"
        >
          <FaPlus /> Add
        </button>
      </div> */}
      <PagePath2
       title="Customer Testimonail"
       showSearch={true}
       searchTerm={searchTerm}
       handleSearchTerm={handleSearchTerm}
       addButtonLink="/customer-testimonial/add"
       addButtonText="Add "
       />

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full  rounded-md overflow-hidden">
            <thead className="bg-[#ff6584] text-white ">
              <tr>
                <th className="p-4">SL.No</th>
                <th className="p-4">Name</th>
                <th className="p-4">Feedback</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers?.map((customer, index) => (
                <tr
                  key={customer?._id}
                  className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] "
                >
                  <td className="p-4 text-center">{index + 1}</td>
                  
                  <td className="py-4 text-center">
                    <div className="flex items-center gap-4 pl-4">
                      <img
                        src={customer?.image || profileImg}
                        alt={customer?.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <span>{customer?.name}</span>
                    </div>
                  </td>

                  <td className="p-4 text-center text-wrap w-[50%]">
                    {customer?.feedback}
                  </td>
                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                    <button
                      onClick={() => {
                        navigate(`/customer-testimonial/edit/${customer._id}`)
                      }}
                      className="text-red-500 cursor-pointer hover:text-red-700"
                    >
                       <FaEdit />
                    </button>
                    <button className="text-red-500 cursor-pointer hover:text-red-700" onClick={() => handleDeleteClick(customer)}>
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <span>
            Showing {filteredCustomers?.length} of {testimonial?.length} Entries
          </span>
          <div className="flex gap-2">
            <button className="border px-3 py-1 rounded bg-[#FF6584] text-white hover:bg-red-600">
              Previous
            </button>
            <span className="border px-3 py-1 rounded bg-[#FF6584] text-white">1</span>
            <button className="border px-3 py-1 rounded bg-[#FF6584] text-white hover:bg-red-600">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTestimonial;
