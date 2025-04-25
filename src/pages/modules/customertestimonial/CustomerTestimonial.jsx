import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// import CustomerOrderInfo from "./CustomerOrderInfo";
import { VscEye } from "react-icons/vsc"
import UseTestimonial from "../../../hooks/testimonial/useTestimonial";

const customersData = [
  {
    id: 1,
    name: "Jane Cooper",
    feedback:
      "Whisper Sanitary Pads provide exceptional comfort and reliable protection, ensuring you feel fresh and secure all day long.",

    image: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: 2,
    name: "Devon Lane",
    feedback:
      "Whisper Sanitary Pads provide exceptional comfort and reliable protection, ensuring you feel fresh and secure all day long.",

    mpin: "4517",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 3,
    name: "Jenny Wilson",
    feedback:
      "Whisper Sanitary Pads provide exceptional comfort and reliable protection, ensuring you feel fresh and secure all day long.",

    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 4,
    name: "Savannah Nguyen",
    feedback:
      "Whisper Sanitary Pads provide exceptional comfort and reliable protection, ensuring you feel fresh and secure all day long.",

    image: "https://randomuser.me/api/portraits/women/3.jpg",
  },
  {
    id: 5,
    name: "Jacob Jones",
    feedback:
      "Whisper Sanitary Pads provide exceptional comfort and reliable protection, ensuring you feel fresh and secure all day long.",

    image: "https://randomuser.me/api/portraits/men/2.jpg",
  },
];

const CustomerTestimonial = () => {
  const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState("");
  const { fetchTestimonial, testimonial } = UseTestimonial();
const navigate= useNavigate()
  // const [ViewCustomerOrder, setViewCustomerOrder] = useState(null);
  const [blockedUsers, setBlockedUsers] = useState({});

  useEffect(() => {
    fetchTestimonial();
  },[]);
  console.log(testimonial);

  const blockUserHandler = (id) => {
    setBlockedUsers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredCustomers = testimonial?.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  console.log();
const goEdit=()=>{
navigate("/customer-testimonial/edit");
}
const goAdd=()=>{
    navigate("/customer-testimonial/add");
}

  return (
    <div className="w-[100%]">
      <div className="flex lg:flex lg:flex-row flex-col justify-between p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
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
          className="bg-[#FF6584] text-white px-4 py-2 rounded flex items-center gap-2  my-4 lg:my-0"
        >
          <FaPlus /> Add
        </button>
      </div>

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden">
            <thead className="bg-[#D9D9D9] ">
              <tr>
                <th className="p-4">SL.No</th>
                <th className="p-4">Image</th>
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
                  <td className="p-4">
                    <img
                      src={customer?.image[0]}
                      alt={customer?.name}
                      className="w-15 h-15 rounded-full mx-auto"
                    />
                  </td>
                  <td className="p-4 text-center">{customer?.name}</td>

                  <td className="p-4 text-center text-wrap w-[50%]">
                    {customer?.feedback}
                  </td>
                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                    <button
                      onClick={goEdit}
                      className="text-red-500 cursor-pointer hover:text-red-700"
                    >
                      <VscEye />
                    </button>
                    <button className="text-red-500 cursor-pointer hover:text-red-700">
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
            Showing {filteredCustomers.length} of {customersData.length} Entries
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
