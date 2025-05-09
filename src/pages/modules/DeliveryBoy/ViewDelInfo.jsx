import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import NextProfile2 from "../../../assets/NextProfile2.svg";
import useDeliveryBoy from "../../../hooks/deliveryBoy/deliveryBoy";
import PagePath from "../../../components/PagePath";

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
      <PagePath text="View Delivery Boy Info" path="/deliveryboy" />

      {deliveryBoyDetails ? (
        <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
          {/* Profile Information */}
          <div className="flex flex-wrap items-center justify-between gap-8 px-6">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <img
                  src={deliveryBoyDetails?.data?.image}
                  alt="Profile Image"
                  className="size-28 font-bold rounded-full cursor-pointer"
                />
              </div>

              {/* Full Name */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Full Name :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.data?.fullName}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Email :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.data?.email}</p>
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Phone Number :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.data?.phoneNumber}</p>
                </div>
              </div>

              {/* User ID */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">User ID :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.data?.userId}</p>
                </div>
              </div>

              {/* Password */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Password :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.data?.password}</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Address :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.data?.address}</p>
                </div>
              </div>

              {/* Branch */}
              <div className="flex items-center gap-4">
                <h2 className="font-semibold text-xl capitalize">Branch :</h2>
                <div className="relative">
                  <p className="text-lg my-4 font-[400] mx-4">{deliveryBoyDetails?.data?.branch}</p>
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
