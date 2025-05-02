// import React from "react";
// import Navigator from "../../../components/Navigator";
// import useAllBranch from "../../../hooks/Branch/useAllBranch";

// const AddBranch = () => {
//   const { addBranch } = useAllBranch();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const data = new FormData(e.target);
//     const branchData = {};
//     data.forEach((value, key) => {
//       branchData[key] = value;
//     });
//     console.log("Form Data to submit:", branchData);

//     addBranch(branchData); // Passing the form data
//   };
//   return (
//     <div className="grid gap-6">
//       <Navigator to="/branch" title="Add Branch" />
//       <div className="w-full p-6 rounded-lg mx-auto overflow-y-auto bg-[#FFFFFF]">
//         <form onSubmit={handleSubmit} className="rounded-md grid gap-6">
//           {/* Branch Name */}
//           <div className="grid gap-2">
//             <label className="text-base py-[1px] md:text-lg lg:text-xl font-medium font-poppins text-[#262626] proportional-nums">
//               Branch Name
//             </label>
//             <input
//               type="text"
//               id="branchName"
//               name="branchName"
//               required
//               placeholder="Enter Branch Name"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] placeholder:text-base placeholder:font-normal placeholder:font-poppins focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Branch Manager Name */}
//           <div className="grid gap-2">
//             <label className="text-base py-[1px] md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Branch Manager Name
//             </label>
//             <input
//               type="text"
//               id="branchManagerName"
//               name="branchManagerName"
//               required
//               placeholder="Enter Full Name"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Email Address */}
//           <div className="grid gap-2">
//             <label className="text-base py-[1px] md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Email Address
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               required
//               placeholder="Enter Email"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Password */}
//           <div className="grid gap-2">
//             <label className="text-base py-[1px] md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               required
//               placeholder="Create Password"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Phone Number */}
//           <div className="grid gap-2">
//             <label className="text-base py-[1px] md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Phone Number
//             </label>
//             <input
//               type="text"
//               id="phoneNumber"
//               name="phoneNumber"
//               required
//               placeholder="Enter Phone Number"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Full Address */}
//           <div className="grid gap-2">
//             <label className="text-base py-[1px] md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Full Address
//             </label>
//             <input
//               type="text"
//               id="fullAddress"
//               name="fullAddress"
//               required
//               placeholder="Enter Full Address"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Service Pin Code */}
//           <div className="grid gap-2 ">
//             <label className="text-base py-[1px] md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Service Pin Code
//             </label>
//             <input
//               type="text"
//               id="servicePincode"
//               name="servicePincode"
//               required
//               placeholder="Enter Full Address"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//             <input
//               type="text"
//               placeholder="Enter Full Address"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />

//             <p className="h-6 text-base font-normal font-poppins text-[#FF6584]">
//               +Add More Pin Code
//             </p>
//           </div>

//           {/* Submit Button */}
//           <div>
//             <button
//               type="submit"
//               className="bg-[#FF6584] text-white font-medium px-6 py-3 rounded font-poppins transition duration-200"
//             >
//               Submit
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddBranch;

import React, { useState } from "react";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";

const AddBranch = () => {
  const { addBranch } = useAllBranch();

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
              className="bg-[#FF6584] text-white px-6 py-3 rounded"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBranch;
