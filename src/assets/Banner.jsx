import React, { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
// import { Link } from "react-router-dom";
import banneroner from "../assets/banner-img-one.png";
import BanneronerTwo from "../assets/banner-img-two.png";
import banneronerThree from "../assets/banner-img-three.png";
import banneronerFour from "../assets/banner-img-four.png";

const customersData = [
  {
    id: 1,
    name: "Banner No.1",

    image: banneroner,
  },
  {
    id: 2,
    name: "Banner No.2",

    image: BanneronerTwo,
  },
  {
    id: 3,
    name: "Banner No.3",
    image: banneronerThree,
  },
  {
    id: 4,
    name: "Banner No.4",
    image: banneronerFour,
  },
];
const Banner = () => {
  const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [addCustomer, setAddCustomer] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="flex justify-between p-6 bg-white shadow-xs rounded-sm text-center items-center">
        <h2 className="text-xl font-semibold">Banner List</h2>
        {/* <Link to="/banner/aad-banner-list"> */}
          <button className="bg-[#FF6584] text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-600">
            <FaPlus /> Add New Banner
          </button>
        {/* </Link> */}
      </div>

      <div className="bg-white p-6 min-h-auto rounded-lg shadow-md mt-2">
        {/* Header section */}
        <div className="w-full max-h-[500px] overflow-y-auto scrollbar-hide">
          <table className="w-full rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SL. No.</th>
                <th className="p-4">Banner No.</th>
                <th className="p-4">Banner Image</th>

                {/* <th className="p-4">Status</th> */}
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer, index) => (
                <tr
                  key={customer.id}
                  className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] items-center"
                >
                  <td className="p-4 text-center">0{index + 1}</td>
                  <td className="p-4 text-center">{customer.name}</td>
                  <td className="p-4 text-center">
                    <img
                      src={customer.image}
                      alt={customer.name}
                      className=" mx-auto"
                    />
                  </td>

                  <td className="p-4 flex justify-center md:mt-4.5 ">
                    {/* <Link to="/banner/edit-banner-list"> */}
                      <button className="text-red-500 cursor-pointer hover:text-red-700">
                        <FiEdit size={18} />
                      </button>
                    {/* </Link> */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-4 flex items-center justify-between  ">
          <div className="text-sm text-gray-600">
            Showing 1 to 4 of 4 Entries
          </div>
          <div className="flex gap-2">
            <button className="px-6 py-2 border rounded hover:bg-gray-50 text-[#FF6584]">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#FF6584] text-white rounded ">
              1
            </button>
            <button className="px-6 py-2 border rounded text-[#FF6584] hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
