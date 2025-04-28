import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { useFormik } from "formik";
import * as Yup from "yup";
import useBanner from "../../../hooks/banner/useBanner";

const AddBannerList = () => {
  const navigate = useNavigate();
  const { addBanner } = useBanner();
  const [imageUrl, setImageUrl] = useState(""); // To preview the uploaded image

  // Handle file selection for preview
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImageUrl(reader.result);
      reader.readAsDataURL(file);
      formik.setFieldValue("image", file); // Set the file in Formik
    }
  };

  // Formik setup for validation
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      image: "",
    },
    // validationSchema: Yup.object({
    //   title: Yup.string().required("Title is required"),
    //   description: Yup.string().required("Description is required"),
    //   image: Yup.string().required("Image is required"),
    // }),
    onSubmit: async (values) => {
      console.log("form submit");
      console.log(values.image);
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("image", values.image);
      await addBanner(formData);
      console.log(formData);
      navigate("/banner"); // Redirect to the banner list
    },
  });

  return (
    <div>
      {/* Main Content */}
      <div className="w-3/4 p-6">
        <div className="flex items-center bg-white py-4 px-6 rounded-md shadow-md">
          <Link to="/banner" className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
            <IoArrowBackCircleOutline size={36} />
            <span className="text-2xl font-bold">Add New Banner</span>
          </Link>
        </div>

        <form
          onSubmit={formik.handleSubmit}
          className="bg-white mt-6 rounded-xl shadow-lg px-8 py-6 flex flex-col gap-8"
        >
          {/* Image Field */}
          <div className="flex flex-col gap-2">
            <label htmlFor="images" className="text-lg font-medium text-gray-700">
              Image
            </label>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className={`border px-4 py-2 rounded-md focus:outline-none ${
                formik.touched.image && formik.errors.image ? "border-red-500" : "border-gray-300"
              }`}
            />
            {formik.touched.image && formik.errors.image && (
              <p className="text-sm text-red-500 mt-1">{formik.errors.image}</p>
            )}
          </div>

          {/* Title Field */}
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-lg font-medium text-gray-700">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter Title"
              onChange={formik.handleChange}
              value={formik.values.title}
              className={`border px-4 py-2 rounded-md focus:outline-none focus:ring-2 ${
                formik.touched.title && formik.errors.title
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-sm text-red-500 mt-1">{formik.errors.title}</p>
            )}
          </div>

          {/* Description Field */}
          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="text-lg font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter Description"
              onChange={formik.handleChange}
              value={formik.values.description}
              rows={4}
              className={`border px-4 py-2 rounded-md focus:outline-none focus:ring-2 ${
                formik.touched.description && formik.errors.description
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-sm text-red-500 mt-1">{formik.errors.description}</p>
            )}
          </div>

          {/* Image Preview */}
          {imageUrl && (
            <div className="flex justify-center">
              <img src={imageUrl} alt="Preview" className="h-40 rounded-md border" />
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-start">
            <button
              type="submit"
              className="bg-[#fd59a9] text-white px-6 py-3 rounded-md font-medium hover:bg-[#d75858] transition-all duration-200"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBannerList;
