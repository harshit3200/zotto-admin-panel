import React, { useEffect } from "react";
import PagePath from "../../../components/PagePath";
import useProduct from "../../../hooks/product/useProduct";
import { useParams } from "react-router-dom";
import productImg from "../../../assets/product.png";

const ViewProductDetails = () => {
  const { id } = useParams();
  const { getProductById, productById } = useProduct();

  useEffect(() => {
    if (id) {
      getProductById(id);
    }
  }, [id]);

  // console.log("Product By Id:", productById);

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4 py-4">
      <PagePath text="View Product Details" path="/products" />

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* img */}
        <div className="img flex px-6 gap-10 rounded-lg">
          {productById.image && productById.image.length > 0 ? (
            productById.image.map((imgSrc, index) => (
              <img
                key={index}
                src={imgSrc}
                alt={`Product Image ${index + 1}`}
                className="w-40 h-auto "
              />
            ))
          ) : (
            <img
            src={productImg}
            alt="Default Product"
            className="w-40 h-auto"
          />
          )}
        </div>
        {/* First row */}
        <div className="px-6">
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-2xl capitalize">Brand:</h2>
            <p className="text-md flex items-center font-[400] ">
              {productById.brand}
            </p>
          </div>
          <div className="flex gap-7 my-10">
            <h2 className="font-medium text-2xl capitalize ">Product Name:</h2>
            <p className="text-md flex items-center font-[400]">
              {productById.productName}
            </p>
          </div>
          <div className="flex gap-7 my-10">
            <h2 className="font-medium text-2xl capitalize ">Product Code:</h2>
            <p className="text-md flex items-center font-[400]">
              {productById.productCode}
            </p>
          </div>
          <div className="flex gap-7 my-10">
            <h2 className="font-medium text-2xl capitalize ">Product Sub Type:</h2>
            <p className="text-md flex items-center font-[400]">
              {productById.productSubType}
            </p>
          </div>
          <div className="flex flex-col gap-4 my-10">
            <h2 className="font-medium text-2xl capitalize ">
              Product Description:
            </h2>
            <p className="text-md flex items-center font-[400] w-full">
              {productById.productDescription}
            </p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-2xl capitalize">Size:</h2>
            <p className="text-md flex items-center font-[400] ">
              {productById.size}
            </p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-2xl capitalize">
              Quantity in Each Pack:
            </h2>
            <p className="text-md flex items-center font-[400] ">
              {productById.quantityInEachPack}
            </p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-2xl capitalize">Price:</h2>
            <p className="text-md flex items-center font-[400] ">
              {productById.price}
            </p>
          </div>
          <div className="gap-7 flex my-5">
            <h2 className="font-medium text-2xl capitalize">
              Available Product Quantity:
            </h2>
            <p className="text-md flex items-center font-[400] ">
              {productById.availableProductQuantity}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewProductDetails;
