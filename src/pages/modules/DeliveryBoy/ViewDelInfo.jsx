import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import NextProfile2 from "../../../assets/NextProfile2.svg";
import useDeliveryBoy from "../../../hooks/deliveryBoy/deliveryBoy";

const ViewDelInfo = () => {
  // Sample customer data from the AddDelBoy component
  const { fetchDeliveryBoyDetails, resetDeliveryBoys, deliveryBoyDetails } = useDeliveryBoy()


  const navigate = useNavigate();

  const { id } = useParams();
  console.log("deliveryDetails", deliveryBoyDetails)

  useEffect(() => {
    fetchDeliveryBoyDetails(id)
  }, [id])

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <Link to="/deliveryboy">
          <img
            src={LeftArrow}
            alt="Back Arrow"
            className="size-10 font-bold cursor-pointer"
            onClick={() => {
              resetDeliveryBoys();
            }} />
        </Link>
        <h1 className="text-2xl my-4 font-[500]">View Delivery Boy Info</h1>
      </div>
      {deliveryBoyDetails ? (
        <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
          {/* Profile Information */}
          <div className="flex flex-wrap items-center justify-between gap-8 px-6">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <img
                  src={deliveryBoyDetails?.deliveryBoy?.image}
                  alt="Profile Image"
                  className="size-28 font-bold cursor-pointer"
                />
              </div>

              {/* Full Name */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Full Name :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.deliveryBoy?.fullName}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Email :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.deliveryBoy?.email}</p>
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Phone Number :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.deliveryBoy?.phoneNumber}</p>
                </div>
              </div>

              {/* User ID */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">User ID :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.deliveryBoy?.userId}</p>
                </div>
              </div>

              {/* Password */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Password :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">*********</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Address :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.deliveryBoy?.address}</p>
                </div>
              </div>

              {/* Branch */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Branch :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.deliveryBoy?.branch}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default ViewDelInfo;
