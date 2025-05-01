import React, { useState, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import productImg from "../../../assets/product.png";
import PagePath from "../../../components/PagePath";
import useProduct from "../../../hooks/product/useProduct";
import { useParams, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import plus from "../../../assets/plus.svg";
import deleted from "../../../assets/delete.svg";

const EditProductDetails = () => {
  const navigate = useNavigate();
  const {
    fetchAllBrands,
    brands,
    fetchAllSizes,
    sizes,
    getProductById,
    productById,
    updateProduct,
  } = useProduct();
  const { id } = useParams();

  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [prevImages, setPrevImages] = useState([]);
  const [selectedFile, setSelectedFile] = useState([]);

  useEffect(() => {
    if (id) {
      getProductById(id);
    }
    fetchAllBrands();
    fetchAllSizes();
  }, [id]);
  console.log("productById", productById);
  useEffect(() => {
    if (productById?.image) {
      setPrevImages(productById?.image);
    }
  }, [productById]);
  console.log("prevImages", prevImages);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;
    setSelectedFile(files);
    formik.setFieldValue("image", files);
    const validFiles = files.filter(
      (file) => file.type.startsWith("image/") || file.type.startsWith("video/")
    );
    if (validFiles.length > 0) {
      const objectUrls = validFiles.map((file) => URL.createObjectURL(file));
      setPreviewUrl(objectUrls);
    } else {
      setPreviewUrl(null);
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      brand: productById?.brand || "",
      productName: productById?.productName || "",
      productSubType: productById?.productSubType || "",
      productDescription: productById?.productDescription || "",
      size: productById?.size || "",
      price: productById?.price || "",
      quantityInEachPack: productById?.quantityInEachPack || "",
      availableProductQuantity: productById?.availableProductQuantity || "",
      image: productById?.image || "",
    },
    validationSchema: Yup.object({
      brand: Yup.string().required("Brand is required"),
      productName: Yup.string().required("Product Name is required"),
      productSubType: Yup.string().required("Product SubType is required"),
      productDescription: Yup.string().required(
        "Product Description is required"
      ),
      size: Yup.string().required("Size is required"),
      price: Yup.string().required("Price is required"),
      quantityInEachPack: Yup.string().required("Quantity is required"),
      availableProductQuantity: Yup.string().required(
        "Available quantity is required"
      ),
    }),
    onSubmit: async (values) => {
      const formData = new FormData();
      selectedFile.forEach((file) => {
        formData.append("image", file);
      });
      formData.append("brand", values.brand);
      formData.append("productName", values.productName);
      formData.append("productSubType", values.productSubType);
      formData.append("productDescription", values.productDescription);
      formData.append("size", values.size);
      formData.append("price", values.price);
      formData.append("quantityInEachPack", values.quantityInEachPack);
      formData.append("availableProductQuantity", values.availableProductQuantity);
      formData.append("existingImages", JSON.stringify(prevImages));

      await updateProduct(id, formData);
      navigate("/products");
    },
  });

  const handleRemoveImage = (indexToRemove) => {
    const updatedImages = prevImages.filter(
      (_, index) => index !== indexToRemove
    );
    setPrevImages(updatedImages);
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <PagePath text="Edit Product Details" path="/products" />

      <form
        onSubmit={formik.handleSubmit}
        className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6"
      >
        {/* Brand Dropdown */}
        <div className="px-6">
          <h2 className="font-medium mb-1 text-lg capitalize">Select Brand</h2>
          <div className="border w-full rounded-md border-zinc-200 bg-white">
            <button
              type="button"
              onClick={() => setIsBrandOpen(!isBrandOpen)}
              className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
            >
              {formik.values.brand || "Select Brand"}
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
            {formik.touched.brand && formik.errors.brand && (
              <p className="text-red-500 text-sm px-2">{formik.errors.brand}</p>
            )}
          </div>
        </div>

        {/* Product Name */}
        <div className="px-6">
          <label className="font-medium text-lg capitalize">Product Name</label>
          <input
            name="productName"
            type="text"
            className="px-4 py-5 border border-gray-400 rounded-sm w-full"
            placeholder="Whisper Ultra Soft"
            value={formik.values.productName}
            onChange={formik.handleChange}
          />
          {formik.touched.productName && formik.errors.productName && (
            <p className="text-red-500 text-sm">{formik.errors.productName}</p>
          )}
        </div>

        {/* Product Sub Type */}
        <div className="px-6">
          <label className="font-medium text-lg capitalize">
            Product Sub Type
          </label>
          <input
            name="productSubType"
            type="text"
            className="px-4 py-5 border border-gray-400 rounded-sm w-full"
            placeholder="Ultra Soft Air Fresh"
            value={formik.values.productSubType}
            onChange={formik.handleChange}
          />
          {formik.touched.productSubType && formik.errors.productSubType && (
            <p className="text-red-500 text-sm">
              {formik.errors.productSubType}
            </p>
          )}
        </div>

        {/* Product Description */}
        <div className="px-6">
          <label className="font-medium text-lg capitalize">
            Product Description
          </label>
          <textarea
            name="productDescription"
            className="px-4 py-5 border border-gray-400 rounded-sm w-full h-[20vh]"
            value={formik.values.productDescription}
            onChange={formik.handleChange}
          />
          {formik.touched.productDescription &&
            formik.errors.productDescription && (
              <p className="text-red-500 text-sm">
                {formik.errors.productDescription}
              </p>
            )}
        </div>

        {/* Size Dropdown */}
        <div className="px-6">
          <h2 className="font-medium mx-6 mb-1 text-lg capitalize">
            Select Size
          </h2>
          <div className="border w-full rounded-md border-zinc-200 bg-white">
            <button
              type="button"
              onClick={() => setIsSizeOpen(!isSizeOpen)}
              className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
            >
              {formik.values.size || "Select Size"}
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
            {formik.touched.size && formik.errors.size && (
              <p className="text-red-500 text-sm px-2">{formik.errors.size}</p>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="px-6">
          <label className="font-medium text-lg capitalize">Price</label>
          <input
            name="price"
            type="text"
            className="px-4 py-5 border border-gray-400 rounded-sm w-full"
            placeholder="123"
            value={formik.values.price}
            onChange={formik.handleChange}
          />
        </div>

        {/* Quantity in Each Pack */}
        <div className="px-6">
          <label className="font-medium text-lg capitalize">
            Quantity In Each Pack
          </label>
          <input
            name="quantityInEachPack"
            type="text"
            className="px-4 py-5 border border-gray-400 rounded-sm w-full"
            placeholder="10"
            value={formik.values.quantityInEachPack}
            onChange={formik.handleChange}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <div
              className="flex cursor-pointer"
              onClick={() => document.getElementById("hiddenFileInput").click()}
            >
              <img src={plus} alt="Add" className="w-3" />
              <span className="font-medium text-[#c02727] text-sm">
                Add More Image
              </span>
            </div>
            <input
              type="file"
              id="hiddenFileInput"
              className="hidden"
              onChange={handleFileChange}
              accept="image/*,video/*"
              multiple
            />
            {previewUrl && previewUrl.length > 0 && (
              <div className="flex gap-4 flex-wrap mt-2">
                {previewUrl?.map((url, index) =>
                  url.includes("video") ? (
                    <video key={index} src={url} controls width="200" />
                  ) : (
                    <img
                      key={index}
                      src={url}
                      alt={`Preview ${index + 1}`}
                      width="200"
                      className="border border-gray-400 rounded-md"
                    />
                  )
                )}
              </div>
            )}
            <h2 className="font-medium text-lg capitalize">Product Images</h2>
            <div className="flex gap-4 flex-wrap">
              {prevImages && prevImages.length > 0 ? (
                prevImages.map((img, index) => (
                  <div key={index} className="relative">
                    <img
                      src={img}
                      alt={`Product ${index + 1}`}
                      className="w-24 h-24 object-cover border border-gray-400 rounded-md"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                    >
                      <img
                        src={deleted}
                        alt="Delete"
                        className="w-8 bg-amber-50"
                      />
                    </button>
                  </div>
                ))
              ) : (
                <div className="relative">
                  <img
                    src={productImg}
                    alt="Default Product"
                    className="w-24 h-24 object-cover border border-gray-400 rounded-md"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Available Quantity */}
        <div className="px-6">
          <label className="font-medium text-lg capitalize">
            Available Product Quantity
          </label>
          <input
            name="availableProductQuantity"
            type="text"
            className="px-4 py-5 border border-gray-400 rounded-sm w-full"
            placeholder="9064"
            value={formik.values.availableProductQuantity}
            onChange={formik.handleChange}
          />
        </div>

        {/* Submit Button */}
        <div className="flex gap-24 my-2 w-full mx-6">
          <button
            type="submit"
            className="bg-[#FF6584] text-white px-14 py-2 rounded-md font-medium text-lg cursor-pointer"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Submitting..." : "Update Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProductDetails;
