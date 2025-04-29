import React, { useState, useEffect, use } from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import PagePath from "../../../components/PagePath";
import useProduct from "../../../hooks/product/useProduct";
import { useParams } from "react-router-dom";

const AssignProductToBranch = () => {
  const { id } = useParams();
  // Branch dropdown
  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select Branch");
  const {
    fetchAllBranches,
    branches,
    getAvailableProductById,
    availableProductById,
    getAvailableQuantityOfBranchById,
    getAvailableQuantityOfProductById,
  } = useProduct();

  // Second Branch dropdown (if needed separately)
  // const [isBranchOpenSecond, setIsBranchOpenSecond] = useState(false);
  // const [selectedBranchSecond, setSelectedBranchSecond] =
  //   useState("Select Branch");
  const [selectedBranchId, setSelectedBranchId] = useState("");

  useEffect(() => {
    fetchAllBranches();
  }, []);
  const branchIds = branches.map((branch) => branch.branchId);
  console.log("Branches:", branchIds);

  useEffect(() => {
    if (id) {
      getAvailableProductById(id);
    }
  }, [id]);

  useEffect(() => {
    getAvailableQuantityOfBranchById(selectedBranchId, id);
  }, [selectedBranchId, id]);
  console.log("Quantity of Product By Id:", getAvailableQuantityOfProductById);

  console.log("Branches:", branches);
  console.log("Available Product By Id:", availableProductById);

  const handleSelectBranch = (branchName, branch) => {
    setSelectedBranch(branchName);
    setSelectedBranchId(branch._id);
    setIsBranchOpen(false);
    getAvailableQuantityOfBranchById(selectedBranchId, id);

  };

  // const handleSelectBranchSecond = (branchName) => {
  //   setSelectedBranchSecond(branchName);
  //   setIsBranchOpenSecond(false);
  // };

  return (
    <div>
      <PagePath text="Assign Product To Branch" path="/products" />

      {/* heading */}
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <h1 className="text-3xl my-4 font-[500]">
          Available Product Quantity:
          <span className="text-[#FF6584] ml-2">
            {availableProductById.availableProductQuantity}
          </span>
        </h1>
      </div>

      {/* First Row */}
      <div className="lg:flex md:flex flex-col lg:flex-row md:flex-row gap-4 px-2">
        <div className="w-full">
          <h2 className="font-medium text-lg capitalize">Select Branch</h2>
          <div className="border w-full rounded-md border-zinc-200 bg-white">
            <button
              onClick={() => setIsBranchOpen(!isBranchOpen)}
              className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
            >
              {selectedBranch}
              <span className="text-lg">
                {isBranchOpen ? (
                  <MdOutlineKeyboardArrowUp className="size-6" />
                ) : (
                  <IoIosArrowDown />
                )}
              </span>
            </button>

            {isBranchOpen && (
              <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                {branches.map((branch) => (
                  <p
                    key={branch.branchId || branch.branchName}
                    className="hover:text-blue-600 cursor-pointer"
                    onClick={() =>
                      handleSelectBranch(branch.branchName, branch)
                    }
                  >
                    {branch.branchName}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="w-full">
          <h2 className="font-medium text-lg capitalize">Already Available</h2>
          <input
            type="text"
            id="alreadyAvailable"
            className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
            placeholder="100"
            value={getAvailableQuantityOfProductById?.availableQuantity}
          />
        </div>

        <div className="w-full">
          <h2 className="font-medium text-lg capitalize">Quantity to Add</h2>
          <input
            type="text"
            id="quantityToAdd"
            className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
            placeholder="1500"
          />
        </div>
      </div>

      {/* Second Row
      <div className="lg:flex md:flex flex-col lg:flex-row md:flex-row gap-4 px-2 mt-6">
        <div className="w-full">
          <h2 className="font-medium text-lg capitalize">Select Branch</h2>
          <div className="border w-full rounded-md border-zinc-200 bg-white">
            <button
              onClick={() => setIsBranchOpenSecond(!isBranchOpenSecond)}
              className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
            >
              {selectedBranchSecond}
              <span className="text-lg">
                {isBranchOpenSecond ? (
                  <MdOutlineKeyboardArrowUp className="size-6" />
                ) : (
                  <IoIosArrowDown />
                )}
              </span>
            </button>

            {isBranchOpenSecond && (
              <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                {branches.map((branch) => (
                  <p
                    key={branch.branchId || branch.branchName}
                    className="hover:text-blue-600 cursor-pointer"
                    onClick={() => handleSelectBranchSecond(branch.branchName)}
                  >
                    {branch.branchName}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="w-full">
          <h2 className="font-medium text-lg capitalize">Already Available</h2>
          <input
            type="text"
            id="alreadyAvailableSecond"
            className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
            placeholder="0"
            value={getAvailableQuantityOfProductById?.availableQuantity}
          />
        </div>

        <div className="w-full">
          <h2 className="font-medium text-lg capitalize">Quantity to Add</h2>
          <input
            type="text"
            id="quantityToAddSecond"
            className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
            placeholder="Enter Quantity"
          />
        </div>
      </div> */}

      {/* Add More */}
      <button className="text-[#FF6584] font-medium text-sm cursor-pointer my-4 ml-2">
        + Add More
      </button>

      {/* Buttons */}
      <div className="flex gap-8 my-6 items-center w-full px-2">
        <button className="bg-[#FF6584] text-white px-10 py-3 rounded-md font-[500] text-lg hover:bg-pink-600 transition-all">
          Assign
        </button>
      </div>
    </div>
  );
};

export default AssignProductToBranch;
