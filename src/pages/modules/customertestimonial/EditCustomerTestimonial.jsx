import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import profileImg from "../../../assets/profileImg.png";
import { IoArrowBackCircleOutline } from "react-icons/io5";
const EditCustomerTestimonial = () => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handleImageChange = (e) => {
    setCustomer({ ...customer, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customer Data:", customer);
    // Handle form submission logic
  };

  return (
    <div className="">
      {/* Header */}
      <div className="p-4 bg-white shadow-xs rounded-sm  items-center mb-3 flex gap-2 py-3">
        <button className="">
          <Link to="/customer-testimonial">
            <IoArrowBackCircleOutline
              className="mr-2 cursor-pointer"
              size={36}
            />
          </Link>
        </button>
        <p className="lg:text-2xl md:text-xl text-sm font-semibold">
          Edit Customer Testimonial
        </p>
      </div>
      <div className="bg-white p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Image
            </label>
            <input
              type="file"
              name="fullName"
              placeholder="Enter Full Name"
              value={customer.fullName}
              onChange={handleChange}
              className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
              required
            />
          </div>
          <img
            src={profileImg}
            alt=""
            className="lg:size-40 md:size-30 size-25 my-5 mx-4"
          />

          <div>
            <label className="block font-medium lg:textxl md:text-xl text-sm mb-2">
              Name
            </label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter Full Name"
              value={customer.fullName}
              onChange={handleChange}
              className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Sub Title
            </label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Enter Phone Number"
              value={customer.phoneNumber}
              onChange={handleChange}
              className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
              required
            />
          </div>
          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Feed Back
            </label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Enter Phone Number"
              value={customer.phoneNumber}
              onChange={handleChange}
              className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Status
            </label>
            <input
              type="text"
              name="address"
              placeholder="Enter Address"
              value={customer.address}
              onChange={handleChange}
              className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="w-[200px] cursor-pointer bg-[#FF6584] text-white py-2 rounded"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditCustomerTestimonial;
