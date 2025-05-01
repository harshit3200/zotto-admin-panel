import React, { useState, useEffect } from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import PagePath from "../../../components/PagePath";
import useProduct from "../../../hooks/product/useProduct";
import { useParams } from "react-router-dom";

const AssignProductToBranch = () => {
  const { id } = useParams();

  const [branchAssignments, setBranchAssignments] = useState([
    {
      branchId: null,
      selectedBranch: "Select Branch",
      quantityToAdd: 0,
      availableQuantity: "null",
      isBranchOpen: false,
    },
  ]);
  const {
    fetchAllBranches,
    branches,
    getAvailableProductById,
    availableProductById,
    fetchAvailableQuantityOfBranch,
    availableQuantityOfProduct,
    assignProductToBranch,
  } = useProduct();

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getAvailableProductById(id);
    }
    fetchAllBranches();
  }, [id]);

  const handleSelectBranch = async (index, branchName, branch) => {
    try {
      const updatedAssignments = [...branchAssignments];
      updatedAssignments[index].selectedBranch = branchName;
      updatedAssignments[index].branchId = branch._id;
  
      const response = await fetchAvailableQuantityOfBranch(branch._id, id);
  
      updatedAssignments[index].availableQuantity =
        response?.availableQuantity ?? "null";
  
      setBranchAssignments(updatedAssignments);
    } catch (error) {
      console.error("Error fetching available quantity:", error);
      alert("Failed to fetch available quantity. Please try again.");
    }
  };
  

  const handleQuantityToAdd = (index, value) => {
    if (isNaN(value)) {
      alert("Please enter a valid number.");
      return;
    }
    const updatedAssignments = [...branchAssignments];
    updatedAssignments[index].quantityToAdd = value;
    setBranchAssignments(updatedAssignments);
  };

  const handleAddMore = () => {
    setBranchAssignments([
      ...branchAssignments,
      {
        branchId: null,
        selectedBranch: "Select Branch",
        quantityToAdd: 0,
        availableQuantity: "null",
        isBranchOpen: false,
      },
    ]);
  };

  const handleAssign = () => {
    const invalidAssignment = branchAssignments.find(
      (assignment) => !assignment.branchId || assignment.quantityToAdd <= 0
    );
    if (invalidAssignment) {
      alert("Please fill out all fields correctly for each branch.");
      return;
    }
    const assignData = branchAssignments.map((assignment) => ({
      quantityToAdd: assignment.quantityToAdd,
      productId: id,
      branchId: assignment.branchId,
    }));
    assignProductToBranch(assignData);
    navigate("/products");
  };

  return (
    <div>
      <PagePath text="Assign Product To Branch" path="/products" />

      {/* heading */}
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <h1 className="text-3xl my-4 font-[500]">
          Available Product Quantity:
          <span className="text-[#FF6584] ml-2">
            {availableProductById?.availableProductQuantity}
          </span>
        </h1>
      </div>

      {/* Dynamic Branch Assignments */}
      {branchAssignments.map((assignment, index) => (
        <div
          key={index}
          className="lg:flex md:flex flex-col lg:flex-row md:flex-row gap-4 px-2 mb-4"
        >
          <div className="w-full">
            <h2 className="font-medium text-lg capitalize">Select Branch</h2>
            <div className="border w-full rounded-md border-zinc-200 bg-white">
              <button
                onClick={() =>
                  setBranchAssignments((prev) =>
                    prev.map((item, i) =>
                      i === index
                        ? { ...item, isBranchOpen: !item.isBranchOpen }
                        : item
                    )
                  )
                }
                className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
              >
                {assignment.selectedBranch}
                <span className="text-lg">
                  {assignment.isBranchOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>

              {assignment.isBranchOpen && (
                <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                  {branches.map((branch) => (
                    <p
                      key={branch.branchId || branch.branchName}
                      className="hover:text-blue-600 cursor-pointer"
                      onClick={() =>
                        handleSelectBranch(index, branch.branchName, branch)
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
            <span className="px-4 py-4">
              {assignment.availableQuantity ?? "null"}
            </span>
          </div>

          <div className="w-full">
            <h2 className="font-medium text-lg capitalize">Quantity to Add</h2>
            <input
              type="text"
              name={`quantityToAdd-${index}`}
              value={assignment.quantityToAdd}
              id={`quantityToAdd-${index}`}
              className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
              placeholder="1500"
              onChange={(e) => handleQuantityToAdd(index, e.target.value)}
            />
          </div>
        </div>
      ))}

      {/* Add More */}
      <p
        className="text-[#FF6584] font-medium text-sm cursor-pointer my-4 ml-2"
        onClick={handleAddMore}
      >
        + Add More
      </p>

      {/* Buttons */}
      <div className="flex gap-8 my-6 items-center w-full px-2">
        <button
          onClick={handleAssign}
          className="bg-[#FF6584] text-white px-10 py-3 rounded-md font-[500] text-lg hover:bg-rose-500 transition-all cursor-pointer"
        >
          Assign
        </button>
      </div>
    </div>
  );
};

export default AssignProductToBranch;