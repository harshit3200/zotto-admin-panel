import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import UseNotification from "../../../hooks/notification/UseNotification";
import { useFormik } from 'formik';
import * as Yup from 'yup';

const SendNotification = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { addNotification,loading,usersType,fetchUsersType } = UseNotification();
    const [previewUrls, setPreviewUrls] = useState({
        image: null,
      });
      const fileInputRef = useRef(null);
    /* const [selectedBranch, setSelectedBranch] = useState(''); */

    // const navigate = useNavigate();

    useEffect(() => {
        fetchUsersType();
    },[]);
    console.log(usersType);

    const formHandleSubmit = async() => {
        console.log("formsubmitting");
        const data = {
                image : formik?.values?.notificationImage,
                notificationTitle : formik?.values?.notificationTitle,
                notificationMessage : formik?.values?.notificationMessage,
                usersType : formik?.values?.userType 
        }
          console.log(data);
          try{
             await addNotification(data);
          }catch (error) {
            console.log("Error submitting form:", error);
          }
            setPreviewUrls({image: null});
            formik.resetForm();
            if (fileInputRef.current) {
                fileInputRef.current.value = null;
            }
    };

    const formik = useFormik({
        initialValues: {
            notificationTitle: "",
            notificationMessage: "",
            notificationImage: "",
            userType : ""
        },
        validationSchema: Yup.object({
            notificationTitle: Yup.string()
              .max(15, 'Must be 15 characters or less')
              .required('Title is Required'),
            notificationMessage: Yup.string()
                .required("Message is Required"),
            userType: Yup.string()
                .required("This Field is also Required")
            
          }),
        onSubmit: formHandleSubmit
    });

    const handleSelect = (userType) => {
        formik.setFieldValue("userType",userType);
        setIsOpen(false); // close accordion after selection
    };

    const handleFileChange = (e) => {
        console.log(e.target.files[0].name);
        const file = e.target.files[0];
        formik.setFieldValue("notificationImage", file);

        // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrls(prev => ({ ...prev, ["image"]: reader.result }));
      };
      reader.readAsDataURL(file);
      console.log(previewUrls);
    }
    
    return (
        <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
            <div className="heading flex gap-4 items-center bg-white py-4 px-4">
                <h1 className="text-3xl my-3 mx-7 font-[500]">Send Notification</h1>
            </div>
            <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
                {/* First row */}
            <form onSubmit={formik.handleSubmit}>
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2 w-full">
                        <h2 className="font-medium text-lg capitalize">Notification Title</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="notificationTitle"
                                className="px-4 py-5 border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300 w-full"
                                placeholder="Enter Notification Title"
                                {...formik.getFieldProps('notificationTitle')}
                            />
                            {formik.touched.notificationTitle && formik.errors.notificationTitle && (
                                <span className="text-red-500 text-sm">{formik?.errors?.notificationTitle}</span>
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
                                id="notificationMessage"
                                className="px-4 py-5 w-full border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300 h-[20vh]"
                                placeholder="Enter Notification Message"
                                {...formik.getFieldProps('notificationMessage')}
                            />
                            {formik.touched.notificationMessage && formik.errors.notificationMessage && (
                                <span className="text-red-500 text-sm">{formik?.errors?.notificationMessage}</span>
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
                                id="notificationImage"
                                ref={fileInputRef}
                                className="px-4 py-5 w-full border border-gray-400 rounded-sm placeholder-gray-300"
                                placeholder="Enter Image/Video"
                                onChange={handleFileChange}
                            />
                            {previewUrls?.image && (
                                <img
                                    src={previewUrls?.image}
                                    alt="Aadhaar Front Preview"
                                    className="w-32 h-32 object-cover mt-2 rounded"
                                />
                                )}
                        </div>
                    </div>
                </div>

                <div className="bg-white p-4 gap-4 text-gray-600 font-semibold p-5">
                    {/* <h1 className="ml-1">Select Branch</h1> */}
                    <h2 className="font-medium text-lg text-black capitalize">Select User Type</h2>

                    <div className="max-w-full mt-1 border-gray-400 border rounded-md bg-white">
                        <div
                            onClick={() => setIsOpen(!isOpen)}
                            id= "userType"
                            className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
                        >
                            {formik.values.userType || "Select"}
                            <span className="text-lg">{isOpen ? (<MdOutlineKeyboardArrowUp className="size-6"/>) : (<IoIosArrowDown />)}</span>
                        </div>

                        {isOpen && (
                            <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                                {usersType?.map((user) => (
                                    <p
                                        key={user}
                                        className="hover:text-blue-600 cursor-pointer"
                                        onClick={() => handleSelect(user)}
                                    >
                                        {user}
                                    </p>
                                ))}
                            </div>
                        )}
                        
                    </div>
                    {formik.touched.userType && formik.errors.userType && (
                        <span className="text-red-400 text-sm">{formik?.errors.userType}</span>
                     )}
                </div>             

                {/* Submit Button */}
                <div className="flex gap-24 my-2 items-center mx-6">
                    <button
                        className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "...Loading" : "Send"}
                    </button>
                </div>
                </form>
            </div>
        </div>
    );
};

export default SendNotification;
