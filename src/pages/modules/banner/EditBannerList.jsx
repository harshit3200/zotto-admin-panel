import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import useBanner from "../../../hooks/banner/useBanner";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import banneroner from "../../../assets/banner-img-one.png";

const EditBannerList = () => {
  const { id } = useParams();
  const { fetchBannerById, bannerById, updateBannerById,  resetBannerdetails } = useBanner();
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [ previewurl, setPreviewUrl ] = useState(null);

  

  useEffect(() => {
    if (id) {
      fetchBannerById(id);
    }
  }, [id]);
 console.log(bannerById)
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: bannerById?.title || '',
      description: bannerById?.description || '',
      image: bannerById?.image || ""
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values) => {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      if (selectedFile) {
        formData.append("image", selectedFile);
      }
      await updateBannerById(id, formData);
      navigate("/banner");
    },
  });

  useEffect(() => {
    if (formik.values.image instanceof File) {
      const tempUrl = URL.createObjectURL(formik.values.image);
      setPreviewUrl(tempUrl);
  
      return () => URL.revokeObjectURL(tempUrl);
    } else {
      setPreviewUrl(null); 
    }
  }, [formik.values.image]);

  const handleFileChange = (e) => {
    setSelectedFile(e.currentTarget.files[0]);
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <button onClick={()=> resetBannerdetails()} className="flex items-center text-gray-700 hover:text-gray-900 transition-colors">
          <Link to="/banner">
            <IoArrowBackCircleOutline className="mr-2 cursor-pointer" size={36} />
          </Link>
          <span className="text-2xl font-bold">Edit Banner</span>
        </button>
      </div>

      <form
        onSubmit={formik.handleSubmit}
        encType="multipart/form-data"
        className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6"
      >

        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Banner No.1</h2>
          </div>
        </div>

        {/* Image Upload */}
        <div className="flex flex-col gap-2 px-6">
          <h2 className="font-medium text-lg capitalize">Image</h2>
          <div className="relative w-full">
            <input
              type="file"
              id="image"
              name="image"
              
              onChange={(e) => {
                formik.setFieldValue("image", e.currentTarget.files[0]);
                handleFileChange(e);
              }}
              className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
            />
          </div>

          {/* Map image below input */}
          {/* <div className="flex flex-wrap gap-4 mt-4">
            {(Array.isArray(bannerById?.images) ? bannerById.images : [bannerById?.imageUrl || banneroner])
              .slice(0, 1) // only 0 index image
              .map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="Selected"
                  className="w-48 h-28 object-cover border"
                />
              ))}
          </div> */}
        <img
  src={
    formik.values.image instanceof File
      ? previewurl
      : bannerById?.image || banneroner
  }
  alt="Selected"
  className="lg:h-36 lg:w-100 md:size-30 size-25 my-2 "
/>
        </div>

        {/* Title */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Title</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="title"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Title"
              />
              {formik.touched.title && formik.errors.title ? (
                <div className="text-red-500">{formik.errors.title}</div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Description</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="description"
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Description"
              />
              {formik.touched.description && formik.errors.description ? (
                <div className="text-red-500">{formik.errors.description}</div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-24 my-2 items-center mx-6">
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
          >
            {formik.isSubmitting? "saving...": " Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBannerList;
