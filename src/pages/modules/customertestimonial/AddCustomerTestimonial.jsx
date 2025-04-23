import { Link } from "react-router-dom";

import { IoArrowBackCircleOutline } from "react-icons/io5";

const AddCustomerTestimonial = () => {
  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <button className="flex items-center text-gray-700 hover:text-gray-900 transition-colors">
          <Link to="/customer-testimonial">
            <IoArrowBackCircleOutline
              className="mr-2 cursor-pointer"
              size={36}
            />
          </Link>

          <span className="text-2xl font-bold">Add Customer Testimonial</span>
        </button>
      </div>

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* First row */}

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Image</h2>
            <div className="relative w-full">
              <input
                type="file"
                id="Image/Video"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Image/Video"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Name</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="name"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Name"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Sub-title</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="description"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Sub-title"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Feedback</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="description"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Feedback"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Status</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="description"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Select Status"
              />
            </div>
          </div>
        </div>
        {/* Buttons Here */}
        <div className="flex gap-24 my-2 items-center mx-6">
          <Link to="/banner">
            <button className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg">
              Add
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AddCustomerTestimonial;