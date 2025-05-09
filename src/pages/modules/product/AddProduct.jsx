import React, { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import useProduct from "../../../hooks/product/useProduct";
import { useFormik } from "formik";
import * as Yup from "yup";
import PagePath from "../../../components/PagePath";
import { Navigate, useNavigate } from "react-router-dom";

const AddProduct = () => {
  const [imageInputs, setImageInputs] = useState([null]);
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const navigate = useNavigate();
  const { fetchAllBrands, brands, fetchAllSizes, sizes, createProduct } =
    useProduct();

  useEffect(() => {
    fetchAllBrands();
    fetchAllSizes();
  }, []);

  const formik = useFormik({
    initialValues: {
      brand: "",
      productName: "",
      productSubType: "",
      productDescription: "",
      size: "",
      price: "",
      quantityInEachPack: "",
      availableProductQuantity: "",
      image: [],
    },
    validationSchema: Yup.object({
      brand: Yup.string().required("Brand is required"),
      productName: Yup.string().required(" Product Name is required"),
      productSubType: Yup.string().required(" Product SubType is required"),
      productDescription: Yup.string().required(
        " Product Description is required"
      ),
      size: Yup.string().required(" Size is required"),
      price: Yup.string().required(" Price is required"),
      quantityInEachPack: Yup.string().required(
        "Quantity In Each Pack is required"
      ),
      image: Yup.array().of(Yup.mixed()).required("Image is required"),
      availableProductQuantity: Yup.string().required(
        "Available  Quantity is required"
      ),
    }),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        Object.entries(values).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            value.forEach((file) => {
              if (file) {
                formData.append("image", file);
              }
            });
          } else {
            formData.append(key, value);
          }
        });
    
        await createProduct(formData);
        console.log(values);
        navigate("/products");
      } catch (error) {
        throw new Error("Something went wrong: " + error.message);
      }
    }
    });

  const handleAddImageInput = () => {
    setImageInputs([...imageInputs, null]);
    formik.setFieldValue("images", [...formik.values.images, null]);
  };

  const handleImageChange = (index, event) => {
    const file = event.currentTarget.files[0];
    if (file) {
      const newImageInputs = [...imageInputs];
      newImageInputs[index] = file;
      setImageInputs(newImageInputs);

      const newFormikImages = [...formik.values.image];
      newFormikImages[index] = file;
      formik.setFieldValue("image", newFormikImages);
    }
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <PagePath text="Add Product" path="/products" />
      <form onSubmit={formik.handleSubmit}>
        <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
          {/* First row */}
          <div className="px-6">
            <h2 className="font-medium  mb-1 text-lg capitalize">
              Select Brand
            </h2>
            <div className="border w-full rounded-md border-zinc-200 bg-white">
              <button
                type="button"
                onClick={() => setIsBrandOpen(!isBrandOpen)}
                className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
              >
                {formik.values.brand || "Select"}
                <span className="text-lg">
                  {isBrandOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>

              {isBrandOpen && (
                <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                  {brands.map((brand) => (
                    <p
                      key={brand}
                      className="hover:text-blue-600 cursor-pointer"
                      onClick={() => {
                        formik.setFieldValue("brand", brand);
                        setIsBrandOpen(false);
                      }}
                    >
                      {brand}
                    </p>
                  ))}

                </div>
              )}
            </div>
            {formik.errors.brand && formik.touched.brand && (
              <p className="text-red-500">{formik.errors.brand}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2 w-full">
              <h2 className="font-medium text-lg capitalize">Product Name</h2>
              <div className="relative w-full">
                <input
                  name="productName"
                  type="text"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                  placeholder="Enter Product Name"
                  value={formik.values.productName}
                  onChange={formik.handleChange}
                />
                {formik.errors.productName && formik.touched.productName && (
                  <p className="text-red-500">{formik.errors.productName}</p>
                )}
              </div>
            </div>
          </div>



          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2 w-full">
              <h2 className="font-medium text-lg capitalize">
                Product Sub Type
              </h2>
              <div className="relative w-full">
                <input
                  name="productSubType"
                  type="text"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                  placeholder="Enter Product Sub Type"
                  value={formik.values.productSubType}
                  onChange={formik.handleChange}
                />
                {formik.errors.productSubType && formik.touched.productSubType && (
                  <p className="text-red-500">{formik.errors.productSubType}</p>
                )}
              </div>
            </div>
          </div>
          {/* Second row */}
          <div className="flex flex-wrap items-center justify-between px-6">
            <div className="flex flex-col gap-2 w-full">
              <h2 className="font-medium text-lg capitalize">
                Product Description
              </h2>
              <div className="relative w-full">
                <textarea
                  name="productDescription"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full h-[20vh]"
                  placeholder="Enter Product Description"
                  value={formik.values.productDescription}
                  onChange={formik.handleChange}
                />
                {formik.errors.productDescription && formik.touched.productDescription && (
                  <p className="text-red-500">{formik.errors.productDescription}</p>
                )}
              </div>
            </div>
          </div>
          {/* Size Select */}
          <div className="px-6">
            <h2 className="font-medium mb-1 text-lg capitalize">Select Size</h2>
            <div className="border w-full rounded-md border-zinc-200 bg-white">
              <button
                type="button"
                onClick={() => setIsSizeOpen(!isSizeOpen)}
                className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
              >
                {formik.values.size || "Select"}
                <span className="text-lg">
                  {isSizeOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>
              {isSizeOpen && (
                <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                  {sizes.map((size) => (
                    <p
                      key={size}
                      className="hover:text-blue-600 cursor-pointer"
                      onClick={() => {
                        formik.setFieldValue("size", size);
                        setIsSizeOpen(false);
                      }}
                    >
                      {size}
                    </p>
                  ))}
                </div>
              )}
            </div>
            {formik.errors.size && formik.touched.size && (
              <p className="text-red-500">{formik.errors.size}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2 w-full">
              <h2 className="font-medium text-lg capitalize">Price</h2>
              <div className="relative w-full">
                <input
                  name="price"
                  type="number"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                  placeholder="Enter Price"
                  value={formik.values.price}
                  onChange={formik.handleChange}
                />
                {formik.errors.price && formik.touched.price && (
                  <p className="text-red-500">{formik.errors.price}</p>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2 w-full">
              <h2 className="font-medium text-lg capitalize">
                Quantity In Each Pack
              </h2>
              <div className="relative w-full">
                <input
                  name="quantityInEachPack"
                  type="number"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                  placeholder="Enter GST/tax"
                  value={formik.values.quantityInEachPack}
                  onChange={formik.handleChange}
                />
                {formik.errors.quantityInEachPack && formik.touched.quantityInEachPack && (
                  <p className="text-red-500">{formik.errors.quantityInEachPack}</p>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start gap-2 w-full px-6">
            <h2 className="font-medium text-lg capitalize">Upload Images</h2>
            {imageInputs.map((image, index) => (
              <input
                key={index}
                type="file"
                onChange={(event) => handleImageChange(index, event)}
                className="px-4 py-5 placeholder-gray-600 border border-gray-400 rounded-sm w-full"
              />
            ))}
            <button
              type="button"
              onClick={handleAddImageInput}
              className="text-[#FF6584] mt-2 self-start"
            >
              + Add more Images
            </button>
            {formik.errors.image && formik.touched.image && (
              <p className="text-red-500">{formik.errors.image}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-11 px-6">
            <div className="flex flex-col gap-2 w-full">
              <h2 className="font-medium text-lg capitalize">
                Available Product Quantity
              </h2>
              <div className="relative w-full">
                <input
                  name="availableProductQuantity"
                  type="number"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-full"
                  placeholder="Enter Discount"
                  value={formik.values.availableProductQuantity}
                  onChange={formik.handleChange}
                />
                {formik.errors.availableProductQuantity && formik.touched.availableProductQuantity && (
                  <p className="text-red-500">{formik.errors.availableProductQuantity}</p>
                )}
              </div>
            </div>
          </div>

          {/* Buttons Here */}
          <div className="flex gap-24 my-2 items-center w-full mx-6">
            <button
              type="submit"
              className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg cursor-pointer"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Submitting..." : "Add"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
