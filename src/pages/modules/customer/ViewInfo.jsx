import React, { useState, useEffect, use } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import NextProfile from "../../../assets/NextProfile.svg";
import useCustomer from "../../../hooks/customer/useCustomer";
import profileImg from "../../../assets/profileImg.png";

const ViewInfo = () => {
  const { fetchCustomerDetails, customerDetails, resetCustomer } =
    useCustomer();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCustomerDetails(id);
  }, [id]);
  console.log("customerDetails", customerDetails);
  const customer = customerDetails?.customerDetails;
  const previousOrders = customerDetails?.previousOrderDetails || [];

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <button onClick={() => resetCustomer()}>
          <img
            onClick={() => {
              navigate("/customers");
            }}
            src={LeftArrow}
            alt=""
            className="size-8  font-bold cursor-pointer"
          />
        </button>
        <h1 className="text-2xl my-4 font-[500]">View Customer Info</h1>
      </div>
      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-2 py-4 flex flex-col gap-6">
        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-8 px-6">
          <div className="flex flex-col gap-5">
            <div className="flex items-center  gap-2">
              <img
                src={customer?.image || profileImg}
                alt={profileImg}
                className="size-28 font-bold cursor-pointer"
              />
            </div>
            <div className="flex items-center  gap-4">
              <h2 className="font-semibold text-xl capitalize">Full Name :</h2>
              <div className="relative ">
                <p className="text-lg my-4 font-[400] mx-4">
                  {customer?.fullName}
                </p>
              </div>
            </div>
            <div className="flex items-center  gap-4">
              <h2 className="font-semibold text-xl capitalize">Gender :</h2>
              <div className="relative ">
                <p className="text-lg my-4 font-[400] mx-4">
                  {customer?.gender}
                </p>
              </div>
            </div>
            <div className="flex items-center  gap-4">
              <h2 className="font-semibold text-xl capitalize">
                Phone Number :
              </h2>
              <div className="relative ">
                <p className="text-lg my-4 font-[400] mx-4">
                  {customer?.phoneNumber}
                </p>
              </div>
            </div>
            <div className="flex items-center  gap-4">
              <h2 className="font-semibold text-xl capitalize">Address :</h2>
              <div className="relative ">
                <p className="text-lg my-4 font-[400] mx-4">
                  {customer?.fullAddress}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mb-6 mx-6">
          <h3 className="text-lg font-semibold mb-2">
            Previous Order Details :
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full rounded-lg border">
              <thead>
                <tr className="bg-[#D9D9D9]">
                  <th className="py-3 px-4 text-center">SL.No</th>
                  <th className="py-3 px-4 text-center">Date</th>
                  <th className="py-3 px-4 text-center">Product Name</th>
                  <th className="py-3 px-4 tetext-center">Quantity</th>
                  <th className="py-3 px-4 text-center">Price</th>
                  <th className="py-3 px-4 text-center">Total Price</th>
                </tr>
              </thead>
              <tbody>
                {previousOrders?.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF]"
                  >
                    <td className="py-3 px-4 text-center">{item.id}</td>
                    <td className="py-3 px-4 text-center">{item.date}</td>
                    <td className="py-3 px-4 text-center">{item.product}</td>
                    <td className="py-3 px-4 text-center">{item.quantity}</td>
                    <td className="py-3 px-4 text-center">{item.price}</td>
                    <td className="py-3 px-4 text-center">
                      ${item.totalPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewInfo;
