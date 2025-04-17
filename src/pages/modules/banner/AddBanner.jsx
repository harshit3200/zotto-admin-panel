import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import dropDown from "../../../assets/dropDown.svg";
import { IoArrowBackCircleOutline } from "react-icons/io5";

const AddBanner = () => {
  // const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0); // Track current Product index

  // Sample Product data
  const [Products, setProducts] = useState([
    {
      ProductCategory: "",
      ProductStatus: "",
    },
  ]);

  const [dropdowns, setDropdowns] = useState({
    Product: false,
  });

  const handleSelection = (key, value) => {
    setProducts((prevProducts) =>
      prevProducts.map((Product, index) =>
        index === currentIndex ? { ...Product, [key]: value } : Product
      )
    );
    setDropdowns({ ...dropdowns, [key]: false });
  };

  const toggleDropdown = (key) => {
    setDropdowns({ ...dropdowns, [key]: !dropdowns[key] });
  };

  const dropdownItems = {
    Product: ["Product 1", "Product 2", "Product 3"],
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <button className="flex items-center text-gray-700 hover:text-gray-900 transition-colors">
          <Link to="/banner">
            <IoArrowBackCircleOutline
              className="mr-2 cursor-pointer"
              size={36}
            />
          </Link>

          <span className="text-2xl font-bold">Add Banner</span>
        </button>
      </div>

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2 w-full ">
              <h2 className="font-medium text-lg capitalize">Image</h2>
              <div className="relative w-full">
                <input
                  type="file"
                  id="Image/Video"
                  className="px-4 py-5 w-full placeholder-gray-300 border border-gray-400 rounded-sm"
                  placeholder="Enter Image/Video"
                />
              </div>
            </div>
          </div>
        
        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2 w-full">
                        <h2 className="font-medium text-lg capitalize">Title</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="NotificationTitle"
                                className="px-4 py-5 border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300 w-full"
                                placeholder="Enter Title"
                                // value={Notifications[currentIndex].NotificationTitle}
                                // onChange={(e) => handleChange("NotificationTitle", e.target.value)}
                            />
                        </div>
                    </div>
                </div>

        


        <div className="flex flex-wrap items-center justify-between px-6">
                    <div className="flex flex-col gap-2 w-full">
                        <h2 className="font-medium text-lg capitalize">Description</h2>
                        <div className="relative w-full">
                            <textarea
                                id="NotificationMessage"
                                className="px-4 py-5 w-full border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300 h-[20vh]"
                                placeholder="Enter Description"
                                required
                                // value={Notifications[currentIndex].NotificationMessage}
                                // onChange={(e) => handleChange("NotificationMessage", e.target.value)}
                            />
                        </div>
                    </div>
                </div>


        {/* Buttons Here */}
        <div className="flex gap-24 my-2 items-center mx-6">
          {/* <Link to="/banner"> */}
            <button className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg">
              Add 
            </button>
          {/* </Link> */}
        </div>
      </div>
    </div>
  );
};

export default AddBanner;
