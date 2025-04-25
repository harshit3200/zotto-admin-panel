import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
// import { LuArrowUpDown } from "react-icons/lu";
// import { Link, useNavigate } from "react-router-dom";
// import LeftArrow from "../../../assets/LeftArrow.svg";
// import dropDown from "../../../assets/dropDown.svg";
// import plus from "../assets/plus.svg";

const SendNotification = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedBranch, setSelectedBranch] = useState('Select');
    const branches = ['User1', 'User2', 'Use3', 'User4'];
    const handleSelect = (branch) => {
        setSelectedBranch(branch);
        setIsOpen(false); // close accordion after selection
    };

    // const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0); // Track current Notification index

    // Sample Notification data
    const [Notifications, setNotifications] = useState([
        {
            NotificationTitle: "",
            NotificationMessage: "",
            NotificationURL: "",
            NotificationCategory: "",
        },
    ]);

    const [errors, setErrors] = useState({
        NotificationTitle: "",
        NotificationCategory: "",
        NotificationMessage: "",
        NotificationURL: "",
    });


    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Handle file (upload, preview, etc.)
            console.log(file);
        }
    };

    const handleSubmit = () => {
        const Notification = Notifications[currentIndex]; // Get the current Notification to validate
        let validationErrors = {};

        if (!Notification.NotificationTitle) {
            validationErrors.NotificationTitle = "Title is required.";
        }
        if (!Notification.NotificationCategory) {
            validationErrors.NotificationCategory = "Category is required.";
        }
        if (!Notification.NotificationMessage) {
            validationErrors.NotificationMessage = "Message is required.";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        alert("Notification submitted successfully!");
    };

    return (
        <div className="container mx-auto flex flex-col gap-4 py-4">
            <div className="heading flex gap-4 items-center bg-white py-4 px-4">
                <h1 className="text-3xl my-4 font-[500]">Send Notification</h1>
            </div>
            <div className="Body bg-white min-h-[40vh] w-full rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
                {/* First row */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2 w-full">
                        <h2 className="font-medium text-lg capitalize">Notification Title</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="NotificationTitle"
                                className="px-4 py-5 border border-gray-400 rounded-sm  placeholder-gray-300 w-full"
                                placeholder="Enter Notification Title"
                            // value={Notifications[currentIndex].NotificationTitle}
                            // onChange={(e) => handleChange("NotificationTitle", e.target.value)}
                            />
                            {errors.NotificationTitle && (
                                <span className="text-red-500 text-sm">{errors.NotificationTitle}</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Second row */}
                <div className="flex flex-wrap items-center justify-between px-6">
                    <div className="flex flex-col gap-2 w-full">
                        <h2 className="font-medium text-lg capitalize">Notification Message</h2>
                        <div className="relative w-full">
                            <textarea
                                id="NotificationMessage"
                                className="px-4 py-5 w-full border border-gray-400 rounded-sm  placeholder-gray-300 h-[20vh]"
                                placeholder="Enter Notification Message"
                            // value={Notifications[currentIndex].NotificationMessage}
                            // onChange={(e) => handleChange("NotificationMessage", e.target.value)}
                            />
                            {errors.NotificationMessage && (
                                <span className="text-red-500 text-sm">{errors.NotificationMessage}</span>
                            )}
                        </div>
                    </div>
                </div>


                {/* Image/Video File Upload */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
                    <div className="flex flex-col gap-2 w-full">
                        <h2 className="font-medium text-lg capitalize ">Image(Optional)</h2>
                        <div className="relative w-full ">
                            <input
                                type="file"
                                id="Image/Video"
                                className="file:bg-gray-300 file:text-black file:px-4 file:py-2 file:border file:border-black
             px-4 py-5 w-full border border-gray-400 rounded-sm  text-gray-400"
                                placeholder="Enter Image/Video"
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-4 gap-4 text-gray-600 font-semibold p-5">
                    {/* <h1 className="ml-1">Select Branch</h1> */}
                    <h2 className="font-medium text-lg text-black capitalize">Select User Type</h2>

                    <div className="max-w-full mt-1 border-gray-400 border rounded-md bg-white">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
                        >
                            {selectedBranch}
                            <span className="text-lg">{isOpen ? (<MdOutlineKeyboardArrowUp className="size-6" />) : (<IoIosArrowDown />)}</span>
                        </button>

                        {isOpen && (
                            <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                                {branches.map((branch) => (
                                    <p
                                        key={branch}
                                        className="hover:text-blue-600 cursor-pointer"
                                        onClick={() => handleSelect(branch)}
                                    >
                                        {branch}
                                    </p>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-24 my-2 items-center mx-6">
                    <button
                        className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
                        onClick={handleSubmit}
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SendNotification;
