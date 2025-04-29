// // import Navigator from "../../../components/Navigator";
// // import useAllBranch from "../../../hooks/Branch/useAllBranch";
// // import { branchByIdAtom } from "../../../state/branches/branchesState";

// // const EditBranchInfo = () => {
// //   const { id } = useParams();
// //   const { SearchByBranch } = useAllBranch();
// //   const [branchData] = useRecoilState(branchByIdAtom);

// //   useEffect(() => {
// //     if (id) {
// //       SearchByBranch(id);
// //     }
// //   }, [id]);
// //   return (
// //     <div className="grid gap-6">
// //       <Navigator to="/branch" title="Edit Branch Info" />

// //       <div className="w-full overflow-y-auto rounded-lg p-6 mx-auto bg-[#FFFFFF]">
// //         <form className="rounded-md grid gap-6">
// //           {/* Branch Name */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Branch Name
// //             </label>
// //             <input
// //               type="text"
// //               placeholder="Enter Branch Name"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Branch Manager Name */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Branch Manager Name
// //             </label>
// //             <input
// //               type="text"
// //               placeholder="Enter Full Name"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Email Address */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Email Address
// //             </label>
// //             <input
// //               type="email"
// //               placeholder="Enter Email"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Password */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Password
// //             </label>
// //             <input
// //               type="password"
// //               placeholder="Create Password"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Phone Number */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Phone Number
// //             </label>
// //             <input
// //               type="text"
// //               placeholder="Enter Phone Number"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Full Address */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Full Address
// //             </label>
// //             <input
// //               type="text"
// //               placeholder="Enter Full Address"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Service Pin Code */}

// //           <div className="grid gap-2 ">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Service Pin Code
// //             </label>
// //             <input
// //               type="text"
// //               placeholder="Enter Full Address"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //             <input
// //               type="text"
// //               placeholder="Enter Full Address"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />

// //             <p className="h-6 text-base font-normal font-poppins text-[#FF6584]">
// //               +Add More Pin Code
// //             </p>
// //           </div>

// //           {/* Submit Button */}
// //           <div>
// //             <button
// //               type="submit"
// //               className="bg-[#FF6584] text-white font-medium px-6 py-3 rounded font-poppins transition duration-200"
// //             >
// //               Submit
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default EditBranchInfo;

// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { useRecoilState } from "recoil";
// import Navigator from "../../../components/Navigator";
// import useAllBranch from "../../../hooks/Branch/useAllBranch";
// import { branchByIdAtom } from "../../../state/branches/branchesState";

// // const EditBranchInfo = () => {
// //   const { id } = useParams();
// //   const { SearchByBranch, updateBranch } = useAllBranch();
// //   const [branchData] = useRecoilState(branchByIdAtom);

// //   const [formData, setFormData] = useState({
// //     branchName: "",
// //     branchManagerName: "",
// //     email: "",
// //     password: "",
// //     phoneNumber: "",
// //     fullAddress: "",
// //     servicePinCodes: [""]
// //   });

// //   // When page loads, fetch the branch
// //   useEffect(() => {
// //     if (id) {
// //       SearchByBranch(id);
// //     }
// //   }, [id]);

// //   // When branchData arrives, set it into formData
// //   useEffect(() => {
// //     if (branchData) {
// //       setFormData({
// //         branchName: branchData.branchName || "",
// //         branchManagerName: branchData.branchManagerName || "",
// //         email: branchData.email || "",
// //         password: "", // Don't prefill password for security
// //         phoneNumber: branchData.phoneNumber || "",
// //         fullAddress: branchData.address || "",
// //         servicePinCodes: branchData.servicePinCodes || [""]
// //       });
// //     }
// //   }, [branchData]);

// //   // Update input values
// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value
// //     }));
// //   };

// //   // Update pin codes individually
// //   const handlePinCodeChange = (index, value) => {
// //     const updatedPinCodes = [...formData.servicePinCodes];
// //     updatedPinCodes[index] = value;
// //     setFormData((prev) => ({
// //       ...prev,
// //       servicePinCodes: updatedPinCodes
// //     }));
// //   };

// //   // Add more pincode field
// //   const addMorePinCode = () => {
// //     setFormData((prev) => ({
// //       ...prev,
// //       servicePinCodes: [...prev.servicePinCodes, ""]
// //     }));
// //   };

// //   // Handle Submit
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!id) return;
// //     await updateBranch(id, formData);
// //   };

// //   return (
// //     <div className="grid gap-6">
// //       <Navigator to="/branch" title="Edit Branch Info" />

// //       <div className="w-full overflow-y-auto rounded-lg p-6 mx-auto bg-[#FFFFFF]">
// //         <form className="rounded-md grid gap-6" onSubmit={handleSubmit}>
// //           {/* Branch Name */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Branch Name
// //             </label>
// //             <input
// //               type="text"
// //               name="branchName"
// //               value={formData.branchName}
// //               onChange={handleChange}
// //               placeholder="Enter Branch Name"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Branch Manager Name */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Branch Manager Name
// //             </label>
// //             <input
// //               type="text"
// //               name="branchManagerName"
// //               value={formData.branchManagerName}
// //               onChange={handleChange}
// //               placeholder="Enter Full Name"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Email */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Email Address
// //             </label>
// //             <input
// //               type="email"
// //               name="email"
// //               value={formData.email}
// //               onChange={handleChange}
// //               placeholder="Enter Email"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Password */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Password
// //             </label>
// //             <input
// //               type="password"
// //               name="password"
// //               value={formData.password}
// //               onChange={handleChange}
// //               placeholder="Create Password"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Phone Number */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Phone Number
// //             </label>
// //             <input
// //               type="text"
// //               name="phoneNumber"
// //               value={formData.phoneNumber}
// //               onChange={handleChange}
// //               placeholder="Enter Phone Number"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Full Address */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Full Address
// //             </label>
// //             <input
// //               type="text"
// //               name="fullAddress"
// //               value={formData.fullAddress}
// //               onChange={handleChange}
// //               placeholder="Enter Full Address"
// //               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //             />
// //           </div>

// //           {/* Service Pin Codes */}
// //           <div className="grid gap-2">
// //             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
// //               Service Pin Code
// //             </label>

// //             {formData.servicePinCodes.map((pin, index) => (
// //               <input
// //                 key={index}
// //                 type="text"
// //                 value={pin}
// //                 onChange={(e) => handlePinCodeChange(index, e.target.value)}
// //                 placeholder="Enter Service Pin Code"
// //                 className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
// //               />
// //             ))}

// //             <p
// //               className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
// //               onClick={addMorePinCode}
// //             >
// //               +Add More Pin Code
// //             </p>
// //           </div>

// //           {/* Submit Button */}
// //           <div>
// //             <button
// //               type="submit"
// //               className="bg-[#FF6584] text-white font-medium px-6 py-3 rounded font-poppins transition duration-200"
// //             >
// //               Submit
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// const EditBranchInfo = () => {
//   const { id } = useParams();
//   const { SearchByBranch, updateBranch } = useAllBranch();
//   const [branchData, setBranchData] = useRecoilState(branchByIdAtom); // <-- Now you can set also

//   const [formData, setFormData] = useState({
//     branchName: "",
//     branchManagerName: "",
//     email: "",
//     password: "",
//     phoneNumber: "",
//     fullAddress: "",
//     servicePinCodes: [""]
//   });

//   // Fetch branch data when page loads
//   useEffect(() => {
//     if (!id) return;

//     (async () => {
//       const data = await SearchByBranch(id);
//       if (data) {
//         setBranchData(data);
//       }
//     })();
//   }, [id]); // ✅ only id as dependency

//   // When branchData is available, fill form
//   useEffect(() => {
//     if (branchData) {
//       setFormData({
//         branchName: branchData.branchName || "",
//         branchManagerName: branchData.branchManagerName || "",
//         email: branchData.email || "",
//         password: "", // Never pre-fill password
//         phoneNumber: branchData.phoneNumber || "",
//         fullAddress: branchData.address || "",
//         servicePinCodes: branchData.servicePinCodes || [""]
//       });
//     }
//   }, [branchData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handlePinCodeChange = (index, value) => {
//     const updatedPinCodes = [...formData.servicePinCodes];
//     updatedPinCodes[index] = value;
//     setFormData((prev) => ({
//       ...prev,
//       servicePinCodes: updatedPinCodes
//     }));
//   };

//   const addMorePinCode = () => {
//     setFormData((prev) => ({
//       ...prev,
//       servicePinCodes: [...prev.servicePinCodes, ""]
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!id) return;
//     await updateBranch(id, formData); // 🔥 Now it will have latest formData
//     // Optionally after successful update, you can navigate back or show a success message
//   };

//   // JSX form code...

//   return (
//     <div className="grid gap-6">
//       <Navigator to="/branch" title="Edit Branch Info" />

//       <div className="w-full overflow-y-auto rounded-lg p-6 mx-auto bg-[#FFFFFF]">
//         <form className="rounded-md grid gap-6" onSubmit={handleSubmit}>
//           {/* Branch Name */}
//           <div className="grid gap-2">
//             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Branch Name
//             </label>
//             <input
//               type="text"
//               name="branchName"
//               value={formData.branchName}
//               onChange={handleChange}
//               placeholder="Enter Branch Name"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Branch Manager Name */}
//           <div className="grid gap-2">
//             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Branch Manager Name
//             </label>
//             <input
//               type="text"
//               name="branchManagerName"
//               value={formData.branchManagerName}
//               onChange={handleChange}
//               placeholder="Enter Full Name"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Email */}
//           <div className="grid gap-2">
//             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Email Address
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter Email"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Password */}
//           <div className="grid gap-2">
//             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Create Password"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Phone Number */}
//           <div className="grid gap-2">
//             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Phone Number
//             </label>
//             <input
//               type="text"
//               name="phoneNumber"
//               value={formData.phoneNumber}
//               onChange={handleChange}
//               placeholder="Enter Phone Number"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Full Address */}
//           <div className="grid gap-2">
//             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Full Address
//             </label>
//             <input
//               type="text"
//               name="fullAddress"
//               value={formData.fullAddress}
//               onChange={handleChange}
//               placeholder="Enter Full Address"
//               className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//             />
//           </div>

//           {/* Service Pin Codes */}
//           <div className="grid gap-2">
//             <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626] proportional-nums">
//               Service Pin Code
//             </label>

//             {formData.servicePinCodes.map((pin, index) => (
//               <input
//                 key={index}
//                 type="text"
//                 value={pin}
//                 onChange={(e) => handlePinCodeChange(index, e.target.value)}
//                 placeholder="Enter Service Pin Code"
//                 className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
//               />
//             ))}

//             <p
//               className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
//               onClick={addMorePinCode}
//             >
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

// export default EditBranchInfo;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useRecoilState } from "recoil";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { branchByIdAtom } from "../../../state/branches/branchesState";

const EditBranchInfo = () => {
  const { id } = useParams();
  const { SearchByBranch, updateBranch } = useAllBranch();
  const [branchData, setBranchData] = useRecoilState(branchByIdAtom);
  const [formData, setFormData] = useState({
    branchName: "",
    branchManagerName: "",
    email: "",
    password: "",
    phoneNumber: "",
    fullAddress: "",
    servicePinCodes: [""]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchBranch = async () => {
      try {
        const data = await SearchByBranch(id);
        if (data) {
          setBranchData(data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBranch();
    // ❗ Only depend on id, not SearchByBranch
  }, [id]);

  useEffect(() => {
    if (
      branchData &&
      branchData.branch &&
      Object.keys(branchData.branch).length > 0
    ) {
      setFormData({
        branchName: branchData.branch.branchName || "",
        branchManagerName: branchData.branch.branchManagerName || "",
        email: branchData.branch.email || "",
        password: "", // Password always blank
        phoneNumber: branchData.branch.phoneNumber || "",
        fullAddress: branchData.branch.address || "",
        servicePinCodes:
          branchData.branch.servicePincode?.length > 0
            ? branchData.branch.servicePincode
            : [""]
      });
    }
  }, [branchData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePinCodeChange = (index, value) => {
    const updatedPinCodes = [...formData.servicePinCodes];
    updatedPinCodes[index] = value;
    setFormData((prev) => ({
      ...prev,
      servicePinCodes: updatedPinCodes
    }));
  };

  const addMorePinCode = () => {
    setFormData((prev) => ({
      ...prev,
      servicePinCodes: [...prev.servicePinCodes, ""]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!id) return;
    await updateBranch(id, formData);
    // Show success message optionally
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-medium">
        Loading branch details...
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <Navigator to="/branch" title="Edit Branch Info" />

      <div className="w-full overflow-y-auto rounded-lg p-6 mx-auto bg-[#FFFFFF]">
        <form className="rounded-md grid gap-6" onSubmit={handleSubmit}>
          <InputField
            label="Branch Name"
            name="branchName"
            value={formData.branchName}
            onChange={handleChange}
            placeholder="Enter Branch Name"
          />

          <InputField
            label="Branch Manager Name"
            name="branchManagerName"
            value={formData.branchManagerName}
            onChange={handleChange}
            placeholder="Enter Full Name"
          />

          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
          />

          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create Password"
          />

          <InputField
            label="Phone Number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter Phone Number"
          />

          <InputField
            label="Full Address"
            name="fullAddress"
            value={formData.fullAddress}
            onChange={handleChange}
            placeholder="Enter Full Address"
          />

          {/* Service Pin Codes */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Service Pin Code
            </label>

            {formData.servicePinCodes.map((pin, index) => (
              <input
                key={index}
                type="text"
                value={pin}
                onChange={(e) => handlePinCodeChange(index, e.target.value)}
                placeholder="Enter Service Pin Code"
                className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
              />
            ))}

            <p
              className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
              onClick={addMorePinCode}
            >
              + Add More Pin Code
            </p>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="bg-[#FF6584] text-white font-medium px-6 py-3 rounded font-poppins transition duration-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text"
}) => (
  <div className="grid gap-2">
    <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
    />
  </div>
);

export default EditBranchInfo;
