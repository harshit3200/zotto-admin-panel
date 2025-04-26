import React, { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
// import dropDown from "../../../assets/dropDown.svg";
import useProduct from "../../../hooks/product/useProduct";
import { useFormik } from "formik";
import * as Yup from "yup";

const AddProduct = () => {
  // const [currentIndex, setCurrentIndex] = useState(0); // Track current Product index

  const formik = useFormik({
    initialValues: {
      brand: "",
      productName: "",
      productSubType: "",
      productDescription: "",
      size: "",
      price: "",
      quantityInEachPack: "",
      image: null,
      availableProductQuantity: 150,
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
      availableProductQuantity: Yup.string().required(
        "Available  Quantity is required"
      ),
    }),
    onSubmit: (values) => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        formData.append(key, value);
      });
      createProduct(formData);

      console.log(values);
    },
  });

  // // Sample Product data
  // const [Products, setProducts] = useState([
  //   {
  //     ProductName: "",
  //     ProductCategory: "",
  //     ProductDescription: "",
  //     Price: "",
  //   },
  // ]);

  // const handleChange = (field, value) => {
  //   setProducts((prevProducts) =>
  //     prevProducts.map((Product, index) =>
  //       index === currentIndex ? { ...Product, [field]: value } : Product
  //     )
  //   );
  // };

  // const handleSubmit = () => {
  //   const Product = Products[currentIndex]; // Get the current Product to validate
  //   if (
  //     !Product.ProductName ||
  //     !Product.ProductCategory ||
  //     !Product.ProductDescription ||
  //     !Product.Price ||
  //     !Product.Discount
  //   ) {
  //     alert("Please fill all required fields");
  //     return;
  //   }
  //   // Proceed with the form submission logic
  //   alert("Product submitted successfully!");
  // };

  // select brand
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  // const [selectedBrand, setSelectedBrand] = useState("Select ");
  // const [selectedSize, setSelectedSize] = useState("Select");
  const { fetchAllBrands, brands, fetchAllSizes, sizes, createProduct } =
    useProduct();

  useEffect(() => {
    fetchAllBrands();
    fetchAllSizes();
  }, []);

  // console.log("brands:", brands);
  // console.log("sizes:", sizes);
  // const brand = ["brand1 ", "brand2", "brand3", "brand4"];
  // const sizes = ["Small", "Medium", "Large", "X-Large"];

  // const handleSelectBrand = (brand) => {
  //   setSelectedBrand(brand);
  //   setIsBrandOpen(false);
  // };

  // const handleSelectSize = (size) => {
  //   setSelectedSize(size);
  //   setIsSizeOpen(false);
  // };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <Link to="/products">
          <img
            src={LeftArrow}
            alt=""
            className="size-10 font-bold cursor-pointer"
          />
        </Link>
        <h1 className="text-3xl my-4 font-[500]">Add Product</h1>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
          {/* First row */}
          <div className="px-6">
            <h2 className="font-medium mx-6 mb-1 text-lg capitalize">
              Select Brand
            </h2>
            <div className="border w-full rounded-md border-zinc-200 bg-white">
              <button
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
                      }}
                    >
                      {brand}
                    </p>
                  ))}
                </div>
              )}
            </div>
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
              </div>
            </div>
          </div>
          {/* Size Select */}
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
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-11  px-6">
            <div className="flex flex-col gap-2 w-full">
              <h2 className="font-medium text-lg capitalize">Upload Image</h2>
              <input
                name="image"
                type="file"
                onChange={(event) => {
                  formik.setFieldValue("image", event.currentTarget.files[0]);
                }}
                className="border p-2"
              />
              {formik.errors.image && (
                <p className="text-red-500 text-sm">{formik.errors.image}</p>
              )}
            </div>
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
              </div>
            </div>
          </div>

          {/* Buttons Here */}
          <div className="flex gap-24 my-2 items-center w-full mx-6">
            <button
              type="submit"
              className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
            >
              Add Product
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
