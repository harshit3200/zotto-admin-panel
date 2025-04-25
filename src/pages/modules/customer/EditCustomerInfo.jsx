import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import useCustomer from "../../../hooks/customer/useCustomer";
import { useFormik } from "formik";
import * as Yup from "yup";

const EditCustomerInfo = () => {
  const {
    fetchCustomerDetails,
    customerDetails,
    updateCustomer,
    fetchCustomerGender,
    customerGender,
  } = useCustomer();
  const { id } = useParams();
  const navigate = useNavigate();
  const [previewUrl, setPreviewUrl] = useState(null);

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
        <img
          onClick={() => navigate("/customers")}
          src={LeftArrow}
          alt="Back"
          className="size-8 font-bold cursor-pointer"
        />
        <h1 className="text-2xl my-4 font-[500]">Edit Customer Info</h1>
      </div>
      <form
        onSubmit={formik.handleSubmit}
        className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6"
      >
        {/* Image Upload */}
        <div className="flex flex-col gap-2">
          <label htmlFor="image" className="font-medium text-lg capitalize">
            Image (Optional)
          </label>
          <input
            type="file"
            id="image"
            className="px-4 py-4 border border-gray-200"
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
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className="font-medium text-lg capitalize">
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            className="px-4 py-4 border border-gray-200"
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
        <div className="flex flex-col gap-2">
          <label htmlFor="gender" className="font-medium text-lg capitalize">
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            className="px-4 py-4 border border-gray-200"
            value={formik.values.gender}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          >
            <option value="" label="Select Gender" />
            {customerGender?.genders?.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </select>
          {formik.errors.gender && formik.touched.gender && (
            <p className="text-red-500 text-sm">{formik.errors.gender}</p>
          )}
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-2">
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
            className="px-4 py-4 border border-gray-200"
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
        <div className="flex flex-col gap-2">
          <label htmlFor="address" className="font-medium text-lg capitalize">
            Address
          </label>
          <input
            type="text"
            id="address"
            name="address"
            className="px-4 py-4 border border-gray-200"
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
