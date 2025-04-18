import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from '../../../assets/LeftArrow.svg';
// import ViewImg from '../../../assets/ViewImg.svg';
import productImg from '../../../assets/product.png'

const ViewProductDetails = () => {
  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4 py-4">
    
          <div className="heading flex gap-4 items-center bg-white py-4 px-4">
    
            <Link to='/products'>
              <img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />        
            </Link>
            <h1 className="text-3xl my-4 font-[500]">View Product Details</h1>
          </div>
    
    
          <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
            {/* img */}
            <div className="img flex px-6">
                <img src={productImg} alt="" className="" />
              </div>
    
            {/* First row */}
            <div className="px-6">
                <div className="gap-7 flex my-10">
                  <h2 className="font-medium text-2xl capitalize">Brand:</h2>
                  <p className="text-md flex items-center font-[400] ">Whisper</p>
                </div>
                <div className="flex gap-7 my-10">
                  <h2 className="font-medium text-2xl capitalize ">Product Name:</h2>
                  <p className="text-md flex items-center font-[400]">Whisper Ultra Soft</p>
                </div>
                <div className="flex flex-col gap-4 my-10">
                  <h2 className="font-medium text-2xl capitalize ">Product Description:</h2>
                  <p className="text-md flex items-center font-[400] w-full">Lorem ipsum dolor sit amet consectetur. Et malesuada gravida eget a arcu senectus pharetra. Nisl elementum viverra non in velit sed. Gravida diam ut ante et vulputate vel est libero vulputate. Erat turpis lacus enim quisque augue viverra velit sed. Sit habitant semper tempus ultrices ut viverra. Nibh ipsum semper suspendisse pellentesque at. Ipsum id integer dignissim vel aliquet. Et vulputate ac mi lorem. Aenean nulla consectetur phasellus rutrum in. Nunc cras sapien volutpat et aliquet sit.
                  Nisl elit tempus molestie aliquam aenean urna ipsum quam. In enim et consequat cras facilisi neque nibh quis tortor mi diam.
                  </p>
                </div>
                <div className="gap-7 flex my-10">
                  <h2 className="font-medium text-2xl capitalize">Size:</h2>
                  <p className="text-md flex items-center font-[400] ">XL</p>
                </div>
                <div className="gap-7 flex my-10">
                  <h2 className="font-medium text-2xl capitalize">Quantity in Each Pack:</h2>
                  <p className="text-md flex items-center font-[400] ">15</p>
                </div>
                <div className="gap-7 flex my-10">
                  <h2 className="font-medium text-2xl capitalize">Price:</h2>
                  <p className="text-md flex items-center font-[400] ">123</p>
                </div>
                <div className="gap-7 flex my-5">
                  <h2 className="font-medium text-2xl capitalize">Available Product Quantity:</h2>
                  <p className="text-md flex items-center font-[400] ">9064</p>
                </div>
            </div>
    
          </div>
        </div>
  )
}

export default ViewProductDetails