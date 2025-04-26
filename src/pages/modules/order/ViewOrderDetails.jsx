import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import productImg from "../../../assets/product.png";
import useOrder from "../../../hooks/order/useOrder";

const ViewOrderDetails = () => {
  const { fetchOrderDetails, orderDetails, resetOrder } = useOrder();
  const { orderId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrderDetails(orderId);
  }, []);

  const orderData = orderDetails?.data;
  console.log("orderData", orderData);

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <button onClick={() => resetOrder()}>
          <img
            onClick={() => {
              navigate("/order");
            }}
            src={LeftArrow}
            alt=""
            className="size-10 font-bold cursor-pointer"
          />
        </button>
        <h1 className="text-3xl my-4 font-[500]">View Order Details</h1>
      </div>

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* img */}
        <div className="img flex px-6">
          <img
            src={orderData?.image || productImg}
            alt=""
            className="size-38 font-bold rounded-sm border cursor-pointer"
          />
        </div>

        {/* First row */}
        <div className="px-6">
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">
              Order ID : {orderData?.OrderID}
            </h2>
            {/* <p className="text-md flex items-center font-[400] ">View Product Details</p> */}
          </div>
          <div className="flex gap-7 my-14">
            <h2 className="font-medium text-2xl capitalize ">Customer Info:</h2>
            <p className="text-md flex items-center font-[400] w-90">
              {orderData?.customerInfo?.name}
              <br />
              {orderData?.customerInfo?.phone}
              <br />
              {orderData?.customerInfo?.email}
              <br />
              Address: {orderData?.customerInfo?.address}
            </p>
          </div>
          <div className="flex gap-7 my-14">
            <h2 className="font-medium text-2xl capitalize ">Branch Info:</h2>
            <p className="text-md flex items-center font-[400] w-90">
              {orderData?.branchInfo?.name}
              <br />
              {orderData?.branchInfo?.phone}
              <br />
              Address: {orderData?.branchInfo?.fullAddress}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Product Code:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.ProductCode}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Product Brand:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.ProductBrand}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Product Name:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.name}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">
              Product Sub Type:
            </h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.ProductSubType}
            </p>
          </div>
          <div className="gap-7 my-14">
            <h2 className="font-medium text-2xl capitalize">
              Product Description:
            </h2>
            <p className="text-md flex items-center font-[400] my-4 ml-4">
              {orderData?.ProductDescription}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Size:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.Size}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Order Quantity:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.OrderQuantity}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Price:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.Price}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Delivery Type:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.DeliveryType}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Grand Total:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.GrandTotal}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Order Status:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.OrderStatus}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Payment Mode:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.PaymentMode}
            </p>
          </div>
          <div className="gap-7 flex my-14">
            <h2 className="font-medium text-2xl capitalize">Reason:</h2>
            <p className="text-md flex items-center font-[400] ">
              {orderData?.reason}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewOrderDetails;
