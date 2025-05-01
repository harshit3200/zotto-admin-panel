import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import NextProfile from "../../../assets/NextProfile.svg";
import useDeliveryBoy from "../../../hooks/deliveryBoy/deliveryBoy";
import { useFormik } from "formik";
import * as Yup from "yup";
import useDashboard from "../../../hooks/dashboard/useDashboard";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";

const AddDelBoy = () => {
  const navigate = useNavigate();
  const { addDeliveryBoy, fetchDeliveryBoyList } = useDeliveryBoy();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("");
  const { fetchBranchNames, branchNameDetails } = useDashboard();


  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [branch, setBranch] = useState("")

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      FullName: "",
      Email: "",
      PhoneNumber: "",
      UserID: "",
      Password: "",
      Address: "",
      Branch: "",
      Image: null,
      ImagePreview: "",
    },

    validationSchema: Yup.object({
      FullName: Yup.string().required("Name is required"),
      PhoneNumber: Yup.string()
        .matches(/^[1-9][0-9]{9}$/, "Mobile number must be 10 digits and cannot start from 0")
        .required("Mobile number is required"),
      Email: Yup.string().email("Invalid email").required("Email is required"),
      UserID: Yup.string().required("UserId is required"),
      Password: Yup.string().required("Password is required"),
      Address: Yup.string()
        .min(10, "Address must be at least 10 characters")
        .required("Address is required"),
      Image: Yup.mixed().required("Image is required")
    }),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append('fullName', values.FullName);
        formData.append('email', values.Email);
        formData.append('phoneNumber', values.PhoneNumber);
        formData.append('userId', values.UserID);
        formData.append('password', values.Password);
        formData.append('address', values.Address);
        formData.append('branch', values.Branch);
        if (values.Image) {
          formData.append('image', values.Image); // ✅ use values.Image
        }


        await addDeliveryBoy(formData);
        navigate("/deliveryBoy");
      } catch (error) {
        throw new Error("Something went wrong: " + error.message);
      }

    },
  });

  useEffect(() => {
    fetchDeliveryBoyList(limit, page, search, branch);
    fetchBranchNames()
  }, [limit, page, search, branch]);

  const handleFileChange = (event) => {
    const file = event.currentTarget.files[0];
    if (file) {
      formik.setFieldValue("Image", file); // Set the actual file object for uploading
      const reader = new FileReader();
      reader.onloadend = () => {
        formik.setFieldValue("ImagePreview", reader.result); // Optional: base64 preview if needed
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false);
    formik.setFieldValue("Branch", branch);
    fetchDeliveryBoyList(limit, page, search, branch);
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <img
          onClick={() => navigate("/deliveryBoy")}
          src={LeftArrow}
          alt=""
          className="size-8 font-bold cursor-pointer"
        />
        <h1 className="text-2xl my-4 font-[500]">Add Delivery Boy</h1>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
          {/* Full Name */}
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Full Name</h2>
              <div className="relative w-full">
                <input
                  type="text"
                  id="FullName"
                  name="FullName"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                  placeholder="Enter Full Name"
                  value={formik.values.FullName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.FullName && formik.touched.FullName && (
                  <p className="text-red-500">{formik.errors.FullName}</p>
                )}
              </div>
            </div>
          </div>

          {/* Email Address */}
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Email Address</h2>
              <div className="relative w-full">
                <input
                  type="text"
                  id="Email"
                  name="Email"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                  placeholder="Enter Email Address"
                  value={formik.values.Email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.Email && formik.touched.Email && (
                  <p className="text-red-500">{formik.errors.Email}</p>
                )}
              </div>
            </div>
          </div>

          {/* Phone Number */}
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Phone Number</h2>
              <div className="relative w-full">
                <input
                  type="text"
                  id="PhoneNumber"
                  name="PhoneNumber"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                  placeholder="Enter Phone Number"
                  value={formik.values.PhoneNumber}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.PhoneNumber && formik.touched.PhoneNumber && (
                  <p className="text-red-500">{formik.errors.PhoneNumber}</p>
                )}
              </div>
            </div>
          </div>

          {/* User ID */}
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">User ID</h2>
              <div className="relative w-full">
                <input
                  type="text"
                  id="UserID"
                  name="UserID"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                  placeholder="Enter User ID"
                  value={formik.values.UserID}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.UserID && formik.touched.UserID && (
                  <p className="text-red-500">{formik.errors.UserID}</p>
                )}
              </div>
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Password</h2>
              <div className="relative w-full">
                <input
                  type="password"
                  id="Password"
                  name="Password"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                  placeholder="Enter Password"
                  value={formik.values.Password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.Password && formik.touched.Password && (
                  <p className="text-red-500">{formik.errors.Password}</p>
                )}
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Address</h2>
              <div className="relative w-full">
                <input
                  type="text"
                  id="Address"
                  name="Address"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                  placeholder="Enter Address"
                  value={formik.values.Address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.Address && formik.touched.Address && (
                  <p className="text-red-500">{formik.errors.Address}</p>
                )}
              </div>
            </div>
          </div>

          {/* Select Branch */}
          <div className="flex flex-wrap  items-center w-full justify-between gap-11 px-6">
            <div className="flex flex-col gap-2   w-full">
              <h2 className="font-medium text-lg capitalize">Select Branch</h2>
              <div className="relative w-full border border-gray-400">
                <button
                  type="button"
                  id="Branch"
                  name="Branch"
                  onClick={() => setIsOpen(!isOpen)}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center hover:bg-gray-100"
                >
                  {selectedBranch || "Select Branch"}
                  <span className="text-lg ">
                    {isOpen ? (
                      <MdOutlineKeyboardArrowUp className="size-6" />
                    ) : (
                      <IoIosArrowDown />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                    {branchNameDetails?.map((branch) => (
                      <p
                        key={branch._id}
                        className="hover:text-pink-500 cursor-pointer"
                        onClick={() => handleSelect(branch.branchName)}
                      >
                        {branch.branchName}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Image (Optional) */}
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Upload Image</h2>
              <div className="relative w-full">
                <input
                  type="file"
                  id="Image"
                  name="Image"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                  onChange={handleFileChange}
                  onBlur={formik.handleBlur}
                />
                <div className="flex items-center my-3  gap-2">
                  {formik.values.Image && (
                    <img
                      src={typeof formik.values.Image === "string" ? formik.values.Image : URL.createObjectURL(formik.values.Image)}
                      alt="Delivery Boy"
                      className="size-28 font-bold cursor-pointer"
                    />
                  )}
                </div>

                {formik.errors.Image && formik.touched.Image && (
                  <p className="text-red-500">{formik.errors.Image}</p>
                )}

              </div>
            </div>
          </div>

        </div>

        {/* Submit Button */}
        <div className="flex justify-end mt-6">
          <button
            type="submit"
            className="bg-[#FF6584] hover:bg-red-600 text-white font-semibold py-3 px-10 rounded-md"

            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Submitting..." : "Add Delivery Boy"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddDelBoy;
