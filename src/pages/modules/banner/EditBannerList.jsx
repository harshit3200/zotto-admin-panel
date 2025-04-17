import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import dropDown from "../../../assets/dropDown.svg";
import { IoArrowBackCircleOutline } from "react-icons/io5";

const EditBannerList = () => {
  const navigate = useNavigate();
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

          <span className="text-2xl font-bold">Edit Banner</span>
        </button>
      </div>

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">
              Select Banner Categary
            </h2>
            <div className="relative w-full">
              <button
                onClick={() => toggleDropdown("Product")}
                className="w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
              >
                <span className="px-3">
                  {Products[currentIndex].ProductCategory || "Select Category"}
                </span>
                <img src={dropDown} alt="Dropdown Icon" />
              </button>
              {dropdowns.Product && (
                <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                  {dropdownItems.Product.map((item) => (
                    <div
                      key={item}
                      className="w-full p-2 hover:bg-gray-100 cursor-pointer text-center"
                      onClick={() => handleSelection("ProductCategory", item)}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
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

        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Status</h2>
            <div className="relative w-full">
              <button className="w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center">
                <span className="px-3">{"Select Category"}</span>
                <img src={dropDown} alt="Dropdown Icon" />
              </button>
            </div>
          </div>
        </div>

        {/* Buttons Here */}
        <div className="flex gap-24 my-2 items-center mx-6">
          <Link to="/banner">
            <button className="bg-[#c02727] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg">
              Update
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EditBannerList;
