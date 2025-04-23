import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import productImg from '../../../assets/product.png'

const EditProductDetails = () => {
    const [currentIndex, setCurrentIndex] = useState(0); // Track current Product index
    
    // Sample Product data
    const [Products, setProducts] = useState([
      {
        ProductName: "",
        ProductCategory: "",
        ProductDescription: "",
        Price: "",
      },
    ]);
  
    const handleChange = (field, value) => {
      setProducts((prevProducts) =>
        prevProducts.map((Product, index) =>
          index === currentIndex ? { ...Product, [field]: value } : Product
        )
      );
    };
    
  
  
    const handleSubmit = () => {
      const Product = Products[currentIndex]; // Get the current Product to validate
      if (!Product.ProductName || !Product.ProductCategory || !Product.ProductDescription || !Product.Price || !Product.Discount) {
        alert("Please fill all required fields");
        return;
      }
      // Proceed with the form submission logic
      alert("Product submitted successfully!");
    };
  
    // select brand 
        const [isBrandOpen, setIsBrandOpen] = useState(false);
        const [isSizeOpen, setIsSizeOpen] = useState(false);
        const [selectedBrand, setSelectedBrand] = useState('Whisper ');
        const [selectedSize, setSelectedSize] = useState('XL');
  
        const brand = ['brand1 ', 'brand2', 'brand3', 'brand4'];
        const sizes = ['Small', 'Medium', 'Large', 'X-Large'];
  
        const handleSelectBrand = (brand) => {
          setSelectedBrand(brand);
          setIsBrandOpen(false);
        };
      
        const handleSelectSize = (size) => {
          setSelectedSize(size);
          setIsSizeOpen(false);
        };
  
  
    return (      
        <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
          <div className="heading flex gap-4 items-center bg-white py-4 px-4">
            <Link to='/products'><img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" /></Link>
            <h1 className="text-3xl my-4 font-[500]">Edit Product Details</h1>
          </div>
          <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
            {/* First row */}
            <div className="px-6">
              <h2 className="font-medium mx-6 mb-1 text-lg capitalize">Select Brand</h2>
              <div className="border w-full rounded-md border-zinc-200 bg-white">
                <button
                  onClick={() => setIsBrandOpen(!isBrandOpen)}
                  className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
                >
                  {selectedBrand}
                  <span className="text-lg">{isBrandOpen ? (<MdOutlineKeyboardArrowUp className="size-6" />) : (<IoIosArrowDown />)}</span>
                </button>
    
                {isBrandOpen && (
                  <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                    {brand.map((brand) => (
                      <p
                        key={brand}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleSelectBrand(brand)}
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
                    type="text"
                    id="ProductName"
                    className="px-4 py-5 placeholder-gray-700 border border-gray-400 rounded-sm w-full"
                    placeholder="Whisper Ultra Soft"
                    // value={Products[currentIndex].ProductName}
                    // onChange={(e) => handleChange("ProductName", e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-11 px-6">
              <div className="flex flex-col gap-2 w-full">
                <h2 className="font-medium text-lg capitalize">Product Sub Type</h2>
                <div className="relative w-full">
                  <input
                    type="text"
                    id="ProductName"
                    className="px-4 py-5 placeholder-gray-700 border border-gray-400 rounded-sm w-full"
                    placeholder="Ultra Soft Air Fresh"
                    // value={Products[currentIndex].ProductName}
                    // onChange={(e) => handleChange("ProductName", e.target.value)}
                  />
                </div>
              </div>
            </div>
    
            {/* Second row */}
    
            <div className="flex flex-wrap items-center justify-between px-6">
              <div className="flex flex-col gap-2 w-full">
                <h2 className="font-medium text-lg capitalize">Product Description</h2>
                <div className="relative w-full">
                  <textarea
                    id="ProductDescription"
                    className="px-4 py-5 placeholder-gray-700 border border-gray-400 rounded-sm w-full h-[20vh]"
                    placeholder="Lorem ipsum dolor sit amet consectetur. Et malesuada gravida eget a arcu senectus pharetra. Nisl elementum viverra non in velit sed. Gravida diam ut ante et vulputate vel est libero vulputate. Erat turpis lacus enim quisque augue viverra velit sed. Sit habitant semper tempus ultrices ut viverra. Nibh ipsum semper suspendisse pellentesque at. Ipsum id integer dignissim vel aliquet. Et vulputate ac mi lorem. Aenean nulla consectetur phasellus rutrum in. Nunc cras sapien volutpat et aliquet sit.
Nisl                             elit tempus molestie aliquam aenean urna ipsum quam. In enim et consequat cras facilisi neque nibh quis tortor mi diam."
                    // value={Products[currentIndex].ProductDescription}
                    // onChange={(e) => handleChange("ProductDescription", e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="px-6">
              <h2 className="font-medium mx-6 mb-1 text-lg capitalize">Select Size</h2>
              <div className="border w-full rounded-md border-zinc-200 bg-white">
                <button
                  onClick={() => setIsSizeOpen(!isSizeOpen)}
                  className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
                >
                  {selectedSize}
                  <span className="text-lg">{isSizeOpen ? (<MdOutlineKeyboardArrowUp className="size-6" />) : (<IoIosArrowDown />)}</span>
                </button>
    
                {isSizeOpen && (
                  <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                    {sizes.map((size) => (
                      <p
                        key={size}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleSelectSize(size)}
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
                    type="text"
                    id="Price"
                    className="px-4 py-5 placeholder-gray-700 border border-gray-400 rounded-sm w-full"
                    placeholder="123"
                    // value={Products[currentIndex].Price}
                    // onChange={(e) => handleChange("Price", e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-11 px-6">
              <div className="flex flex-col gap-2 w-full">
                <h2 className="font-medium text-lg capitalize">Quantity In Each Pack</h2>
                <div className="relative w-full">
                  <input
                    type="text"
                    id="Price"
                    className="px-4 py-5 placeholder-gray-700 border border-gray-400 rounded-sm w-full"
                    placeholder="10"
                    // value={Products[currentIndex].Price}
                    // onChange={(e) => handleChange("Price", e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full justify-between gap-3  px-6">
              <div className="flex flex-col gap-2 w-full ">
                <h2 className="font-medium text-lg capitalize">Image</h2>
                <div className="relative">
                  <input
                    type="file"
                    id="ProductName"
                    className="px-4 py-5 placeholder-gray-600 border border-gray-400 rounded-sm w-full"
                    placeholder="Enter Product Name"
                    value={Products[currentIndex].ProductName}
                    onChange={(e) => handleChange("ProductName", e.target.value)}
                  />
                </div>
              </div>
              <div>
                <img src={productImg} alt="" />
              </div>
              <p className="text-[#FF6584]">+ Add mode Images</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-11 px-6">
              <div className="flex flex-col gap-2 w-full">
                <h2 className="font-medium text-lg capitalize">Available Product Quantity</h2>
                <div className="relative w-full">
                  <input
                    type="text"
                    id="Discount"
                    className="px-4 py-5 placeholder-gray-700 border border-gray-400 rounded-sm w-full"
                    placeholder="9064"
                    // value={Products[currentIndex].Discount}
                    // onChange={(e) => handleChange("Discount", e.target.value)}
                  />
                </div>
              </div>
            </div>
    
            {/* Buttons Here */}
            <div className="flex gap-24 my-2 w-full mx-6">
              <button
                className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
                onClick={handleSubmit}
              >
                Add Product
              </button>
            </div>
          </div>
        </div>
      );
    };
export default EditProductDetails