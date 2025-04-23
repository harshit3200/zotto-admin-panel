import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import NextProfile2 from "../../../assets/NextProfile2.svg";

const EditDelBoy = () => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);

    // State to track input values
    const [formData, setFormData] = useState({
        FullName: "Robert Fox",
        Email: "example@gmail.com",
        PhoneNumber: "+9876543210",
        UserID: "UK_RIDER",
        Password: "Password@123",
        Address: "4157 Washington Ave. Manchester, KY 39595",
        Branch: "Supply Wing",
        Image: null,
    });

    // Dropdown toggle state
    const [dropdowns, setDropdowns] = useState({
        Branch: false,
    });

    // Handle dropdown toggle
    const toggleDropdown = (key) => {
        setDropdowns({ ...dropdowns, [key]: !dropdowns[key] });
    };

    const dropdownItems = {
        Branch: ["Branch 1", "Branch 2", "Branch 3"],
    };

    // Handle input changes
    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    // Handle selection from dropdown (Branch)
    const handleSelection = (key, value) => {
        setFormData({ ...formData, [key]: value });
        toggleDropdown(key); // Close dropdown after selection
    };

    // Handle file input (optional)
    const handleFileChange = (e) => {
        setFormData({ ...formData, Image: e.target.files[0] });
    };

    // Handle form submission
    const handleSubmit = () => {
        console.log("Form Data Submitted: ", formData);
    };

    return (
        <div className="min-w-[75vw] container mx-auto flex flex-col gap-4">
            <div className="heading flex gap-4 items-center bg-white py-4 px-4">
                <img
                    onClick={() => navigate("/deliveryBoy")}
                    src={LeftArrow}
                    alt=""
                    className="size-8 font-bold cursor-pointer"
                />
                <h1 className="text-2xl my-4 font-[500]">Edit Delivery Boy</h1>
            </div>
            <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Image (Optional)</h2>
                        <div className="relative w-full">
                            <input
                                type="file"
                                id="Image"
                                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                onChange={handleFileChange}
                            />
                        </div>
                        <div className="flex items-center my-3  gap-2">
                            <img src={NextProfile2} alt="" className="size-28 font-bold cursor-pointer" />
                        </div>
                    </div>
                </div>
                {/* Full Name */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Full Name</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="FullName"
                                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                placeholder="Enter Full Name"
                                value={formData.FullName}
                                onChange={(e) => handleChange("FullName", e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Email Address */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Email Address</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="Email"
                                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                placeholder="Enter Email Address"
                                value={formData.Email}
                                onChange={(e) => handleChange("Email", e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Phone Number */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Phone Number</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="PhoneNumber"
                                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                placeholder="Enter Phone Number"
                                value={formData.PhoneNumber}
                                onChange={(e) => handleChange("PhoneNumber", e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* User ID */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">User ID</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="UserID"
                                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                placeholder="Enter User ID"
                                value={formData.UserID}
                                onChange={(e) => handleChange("UserID", e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Password */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Password</h2>
                        <div className="relative w-full">
                            <input
                                type="password"
                                id="Password"
                                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                placeholder="Enter Password"
                                value={formData.Password}
                                onChange={(e) => handleChange("Password", e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Address */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Address</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="Address"
                                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                placeholder="Enter Address"
                                value={formData.Address}
                                onChange={(e) => handleChange("Address", e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Select Branch */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Select Branch</h2>
                        <div className="relative w-full">
                            <button
                                onClick={() => toggleDropdown("Branch")}
                                className="w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
                            >
                                <span className="px-3">{formData.Branch || "Select Branch"}</span>
                                <img src={dropDown} alt="Dropdown Icon" />
                            </button>
                            {dropdowns.Branch && (
                                <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                                    {dropdownItems.Branch.map((item) => (
                                        <div
                                            key={item}
                                            className="w-full p-2 hover:bg-gray-100 cursor-pointer text-center"
                                            onClick={() => handleSelection("Branch", item)}
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-24 my-2 items-center w-full mx-6">
                    <button
                        className="bg-[#FF6584] text-[#ffffff] px-20 py-2 rounded-md font-[500] text-lg"
                        onClick={handleSubmit}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditDelBoy;
