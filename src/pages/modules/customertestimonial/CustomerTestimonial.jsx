import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaEdit, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import UseTestimonial from "../../../hooks/testimonial/useTestimonial";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
import PagePath2 from "../../../components/PagePath2";
import profileImg from "../../../assets/profileImg.png";
import Pagination from "../../../components/Pagination";

const CustomerTestimonial = () => {
    const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState("");
  const { fetchTestimonial, testimonial, deleteTestimonial, resetTestimonial } = UseTestimonial();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const navigate= useNavigate();

   const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [limit, setLimit] = useState(10);

  useEffect(() => {
    fetchTestimonial(limit, page, search);
  },[limit, page, search]);
  console.log(testimonial);

  
  const onPageChange = (data) => {
    setPage(data);
    fetchCustomers(limit, data, search);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchCustomers(data, page, search);
  };
  const handleSearch = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);
    fetchCustomers(limit, page, search);
  };


  const confirmDelete = async () => {
    if (selectedCustomer) {
      console.log("selectedCustomer", selectedCustomer);
      try {
        await deleteTestimonial(selectedCustomer._id);
        fetchTestimonial(limit, page, search);
      } catch (error) {
        console.error("Error deleting customer:", error);
      }
      setShowDeleteDialog(false);
    }
  };

  const filteredCustomers = testimonial?.testimonials?.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteClick = (customer) => {
    console.log("hello")
    setSelectedCustomer(customer);
    setShowDeleteDialog(true);
    console.log(customer);
  };

  return (
    <div className="w-[100%]">
      <ConfirmationDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title={`Are you sure you want to delete ${selectedCustomer?.name}?`}
        confirmText="Delete"
      />

      <PagePath2
       title="Customer Testimonail"
       showSearch={true}
       searchTerm={search}
       handleSearchTerm={handleSearch}
       addButtonLink="/customer-testimonial/add"
       addButtonText="Add "
       />

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="w-full max-h-[500px] overflow-autox scrollbar-hide">
          <table className="w-full  rounded-md overflow-hidden">
            <thead className="bg-[#ff6584] text-white ">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="text-start px-10">Name</th>
                <th className="p-4">Feedback</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length == 0 ? <tr>No Data Found</tr> :
              filteredCustomers?.map((customer, index) => (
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
                        navigate(`/customer-testimonial/edit/${customer._id}`);
                        resetTestimonial();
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

        <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {testimonial?.currentPage && testimonial?.totalTestimonials ? (
              <>
                Showing {(testimonial?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  testimonial?.currentPage * limit,
                  testimonial?.totalTestimonials
                )}{" "}
                of {testimonial?.totalTestimonials} Entries
              </>
            ) : (
              "Loading..."
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
          <Pagination
                currentPage={testimonial?.currentPage}
                totalPage={testimonial?.totalPages}
                onPageChange={onPageChange}
                onItemsPerPageChange={onItemsPerPageChange}
              />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTestimonial;
