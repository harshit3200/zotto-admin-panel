import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import useCustomer from "../../../hooks/customer/useCustomer";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { useFormik } from "formik";
import * as Yup from "yup";

const EditCustomerInfo = () => {
  const {
    fetchCustomerDetails,
    customerDetails,
    updateCustomer,
    fetchCustomerGender,
    customerGender,
    resetCustomer
  } = useCustomer();
  const { id } = useParams();
  const navigate = useNavigate();
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (id) {
      fetchCustomerDetails(id);
      fetchCustomerGender();
    }
  }, [id]);
  const customer = customerDetails?.customerDetails;

  useEffect(() => {
    if (customer?.image) {
      setPreviewUrl(customer.image);
    }
  }, [customer]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      image: customer?.image || "",
      fullName: customer?.fullName || "",
      gender: customer?.gender || "",
      address: customer?.fullAddress || "",
      phoneNumber: customer?.phoneNumber || "",
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required("Full Name is required"),
      address: Yup.string().required("Address is required"),
      phoneNumber: Yup.string()
        .required("Phone Number is required")
        .matches(/^\+?\d{10,15}$/, "Phone number is not valid"),
      //   image: Yup.mixed().required("Image is required"),
      gender: Yup.string().required("Gender is required"),
    }),
    onSubmit: async (values) => {
      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        if (values[key]) {
          formData.append(key, values[key]);
        }
      });

      await updateCustomer(id, formData);
      navigate("/customers");
    },
  });

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.type.startsWith("image/")) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
      formik.setFieldValue("image", file);
    } else {
      setPreviewUrl(null);
      formik.setFieldValue("image", null);
    }
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <button onClick ={() =>resetCustomer()}> <img
          onClick={() => navigate("/customers")}
          src={LeftArrow}
          alt="Back"
          className="size-8 font-bold cursor-pointer"
        /></button>
       
        <h1 className="text-2xl my-4 font-[500]">Edit Customer Info</h1>
      </div>
      <form
        onSubmit={formik.handleSubmit}
        className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6"
      >
        {/* Image Upload */}
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="image" className="font-medium text-lg capitalize">
            Image (Optional)
          </label>
          <input
            type="file"
            id="image"
            className="px-4 py-4 border border-gray-200 w-full"
            onChange={handleFileChange}
          />
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Preview"
              className="w-24 h-24 object-cover mt-2"
            />
          )}
          {formik.errors.image && formik.touched.image && (
            <p className="text-red-500 text-sm">{formik.errors.image}</p>
          )}
        </div>
        {/* Full Name */}
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="fullName" className="font-medium text-lg capitalize">
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            className="px-4 py-4 border border-gray-200 w-full"
            placeholder="Enter Full Name"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.fullName && formik.touched.fullName && (
            <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
          )}
        </div>
        {/* Gender Dropdown */}
        <div className="flex flex-col gap-2 w-full">
          <label className="font-medium text-lg capitalize">Gender</label>
          <div
            ref={dropdownRef}
            onClick={() => setIsOpen(!isOpen)}
            id="gender"
            className="w-full px-4 py-4 border border-gray-200 text-left font-semibold text-gray-800 flex justify-between items-center cursor-pointer"
          >
            {formik.values.gender || "Select"}
            <span className="text-lg">
              {isOpen ? (
                <MdOutlineKeyboardArrowUp className="size-6" />
              ) : (
                <IoIosArrowDown />
              )}
            </span>
          </div>
          {isOpen && (
            <div className="px-4 py-2 border-t text-gray-700 space-y-2">
              {customerGender?.genders?.map((gender) => (
                <p
                  key={gender}
                  className="hover:text-blue-600 cursor-pointer"
                  onClick={() => {
                    formik.setFieldValue("gender", gender);
                    setIsOpen(false);
                  }}
                >
                  {gender}
                </p>
              ))}
            </div>
          )}
          {formik.touched.gender && formik.errors.gender && (
            <span className="text-red-400 text-sm">{formik.errors.gender}</span>
          )}
        </div>
        {/* Phone Number */}
        <div className="flex flex-col gap-2 w-full">
          <label
            htmlFor="phoneNumber"
            className="font-medium text-lg capitalize"
          >
            Phone Number
          </label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            className="px-4 py-4 border border-gray-200 w-full"
            placeholder="Enter Phone Number"
            value={formik.values.phoneNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.phoneNumber && formik.touched.phoneNumber && (
            <p className="text-red-500 text-sm">{formik.errors.phoneNumber}</p>
          )}
        </div>
        {/* Address */}
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="address" className="font-medium text-lg capitalize">
            Address
          </label>
          <input
            type="text"
            id="address"
            name="address"
            className="px-4 py-4 border border-gray-200 w-full"
            placeholder="Enter Address"
            value={formik.values.address}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.address && formik.touched.address && (
            <p className="text-red-500 text-sm">{formik.errors.address}</p>
          )}
        </div>
        {/* Submit Button */}
        <div className="flex justify-start">
          <button
            type="submit"
            className="bg-[#FF6584] text-white px-25 py-2 rounded-md font-medium"
            aria-label="Submit Form"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Submitting..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCustomerInfo;
