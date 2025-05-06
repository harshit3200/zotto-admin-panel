import React, { useState } from "react";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { toast } from "react-toastify";

const AddBranch = () => {
  const { addBranch,loading } = useAllBranch();

  const [servicePinCode, setServicePincodes] = useState([""]);

  const handlePincodeChange = (index, value) => {
    const newPincodes = [...servicePinCode];
    newPincodes[index] = value;
    setServicePincodes(newPincodes);
  };
  const removePincode = () => {
    setFormData((prev) => ({
      ...prev,
      servicePinCode: prev.servicePinCode.slice(0, -1)
    }));
  };
  const handleAddPincode = () => {
    setServicePincodes([...servicePinCode, ""]);
  };

  const handleremovePincode = () => {
    setServicePincodes(servicePinCode.slice(0, -1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const branchData = {};

    data.forEach((value, key) => {
      branchData[key] = value;
    });

    branchData.servicePinCode = servicePinCode.filter((p) => p.trim() !== "");

    if (!branchData.branchName) {
      toast.error("Branch Name is required");
      return;
    }

    if (!branchData.branchManagerName) {
      toast.error("Branch Manager Name is required");
      return;
    }

    if (!/^\d{10}$/.test(branchData.phoneNumber)) {
      toast.error("Phone Number must be 10 digits");
      return;
    }

    if (
      !branchData.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(branchData.email)
    ) {
      toast.error("Enter a valid Email");
      return;
    }

    if (!branchData.password || branchData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    // if (branchData.servicePinCode.length === 0) {
    //   toast.error("Please add at least one Service Pin Code");
    //   return;
    // }

    for (let pin of branchData.servicePinCode) {
      if (!/^\d{6}$/.test(pin)) {
        toast.error("Each Service Pin Code must be a 6-digit number");
        return;
      }
    }

    console.log("Form Data to submit:", branchData);
    addBranch(branchData);
  };

  return (
    <div className="grid gap-6">
      <Navigator to="/branch" title="Add Branch" />
      <div className="w-full p-6 rounded-lg mx-auto overflow-y-auto bg-[#FFFFFF]">
        <form onSubmit={handleSubmit} className="rounded-md grid gap-6">
          {/* Branch Name */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Branch Name
            </label>
            <input
              type="text"
              name="branchName"
              required
              placeholder="Enter Branch Name"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
          </div>

          {/* Branch Manager Name */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Branch Manager Name
            </label>
            <input
              type="text"
              name="branchManagerName"
              required
              placeholder="Enter Full Name"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
          </div>

          {/* Email Address */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter Email"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
          </div>

          {/* Password */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="Create Password"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
          </div>

          {/* Phone Number */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Phone Number
            </label>
            <input
              type="text"
              name="phoneNumber"
              required
              placeholder="Enter Phone Number"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
          </div>

          {/* Full Address */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Full Address
            </label>
            <input
              type="text"
              name="fullAddress"
              required
              placeholder="Enter Full Address"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
          </div>

          {/* Service Pin Codes - Dynamic */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Service Pin Code
            </label>
            {servicePinCode.map((code, index) => (
              <input
                key={index}
                type="text"
                value={code}
                onChange={(e) => handlePincodeChange(index, e.target.value)}
                placeholder="Enter Pin Code"
                className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
                required
              />
            ))}
            <p
              onClick={handleAddPincode}
              className="cursor-pointer text-base font-normal text-[#FF6584]"
            >
              + Add More Pin Code
            </p>
            {servicePinCode.length > 1 && (
              <p
                className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
                onClick={handleremovePincode}
              >
                - Remove
              </p>
            )}

            {/* {formData.servicePinCode.length > 1 && (
              <p
                className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
                onClick={removePincode}
              >
                - Remove
              </p>
            )} */}
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled ={loading}
              className="bg-[#FF6584] text-white px-14 py-2 rounded-lg"
            >
              {loading ? "Loading.." : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBranch;
