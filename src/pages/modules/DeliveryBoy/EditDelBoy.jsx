import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import NextProfile2 from "../../../assets/NextProfile2.svg";
import useDeliveryBoy from "../../../hooks/deliveryBoy/deliveryBoy";
import { useFormik } from "formik";
import * as Yup from "yup"

const EditDelBoy = () => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);

    const { fetchDeliveryBoyDetails, deliveryBoyDetails, updateDeliveryBoy } = useDeliveryBoy()

    // State to track input values
    // const [formData, setFormData] = useState({
    //     FullName: "Robert Fox",
    //     Email: "example@gmail.com",
    //     PhoneNumber: "+9876543210",
    //     UserID: "UK_RIDER",
    //     Password: "Password@123",
    //     Address: "4157 Washington Ave. Manchester, KY 39595",
    //     Branch: "Supply Wing",
    //     Image: null,
    // });

    // console.log("deliveryboy", deliveryBoyDetails)
    const { id } = useParams();

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            FullName: deliveryBoyDetails?.deliveryBoy?.fullName || "",
            Image: deliveryBoyDetails?.deliveryBoy?.image || "",
            Email: deliveryBoyDetails?.deliveryBoy?.email || "",
            Address: deliveryBoyDetails?.deliveryBoy?.address || "",
            UserId: deliveryBoyDetails?.deliveryBoy?.userId || "",
            Branch: deliveryBoyDetails?.deliveryBoy?.branch || "",
            PhoneNumber: deliveryBoyDetails?.deliveryBoy?.phoneNumber || "",
            Password: "*******"

        },
        validationSchema: Yup.object({
            FullName: Yup.string().required("Name is required"),
            PhoneNumber: Yup.string()
                .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
                .required("Mobile number is required"),
            Email: Yup.string().email("Invalid email").required("Email is required"),
            UserId: Yup.string().required("UserId is required"),
            Password: Yup.string().required("Password is required"),
            Address: Yup.string()
                .min(10, "Address must be at least 10 characters")
                .required("Address is required"),
            Branch: Yup.string().required("Branch is required"),
            Image: Yup.mixed().required("Image is required")
        }),
        onSubmit: async (values) => {
            try {
                const formData = new FormData();
                formData.append('fullName', values.FullName);
                formData.append('email', values.Email);
                formData.append('phoneNumber', values.PhoneNumber);
                formData.append('userId', values.UserId);
                formData.append('address', values.Address);
                formData.append('branch', values.Branch);
                if (values.Password && values.Password !== "*******") {
                    formData.append('password', values.Password);
                }
                if (values.Image) {
                    formData.append('image', values.Image); // ✅ use values.Image
                }
                await updateDeliveryBoy(id, formData);
                navigate("/deliveryBoy");
            } catch (error) {
                throw new Error("Something went wrong: " + error.message);
            }
        }
    });

    // console.log("deliveryDetails", deliveryBoyDetails)

    useEffect(() => {
        fetchDeliveryBoyDetails(id)
    }, [id])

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
            <form onSubmit={formik.handleSubmit}>
                <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
                    <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                        <div className="flex flex-col gap-2">
                            <h2 className="font-medium text-lg capitalize">Image (Optional)</h2>
                            <div className="relative w-full">
                                <input
                                    type="file"
                                    id="Image"
                                    name="Image"
                                    className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                    onChange={(event) => {
                                        formik.setFieldValue("Image", event.currentTarget.files[0]);
                                    }}
                                    onBlur={formik.handleBlur}
                                />
                            </div>
                            <div className="flex items-center my-3  gap-2">
                                {formik.values.Image && (
                                    <img
                                        src={typeof formik.values.Image === "string" ? formik.values.Image : URL.createObjectURL(formik.values.Image)}
                                        alt="Delivery Boy"
                                        className="size-28 font-bold cursor-pointer"
                                    />
                                )}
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
                                    name="FullName"
                                    className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                    placeholder="Enter Full Name"
                                    value={formik.values.FullName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}

                                />
                            </div>
                            {formik.touched.FullName && formik.errors.FullName && (
                                <div className="text-red-500">{formik.errors.FullName}</div>
                            )}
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
                                    name="Email"
                                    className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                    placeholder="Enter Email Address"
                                    value={formik.values.Email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}

                                />
                            </div>
                            {formik.touched.Email && formik.errors.Email && (
                                <div className="text-red-500">{formik.errors.Email}</div>
                            )}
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
                                    name="PhoneNumber"
                                    className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                    placeholder="Enter Phone Number"
                                    value={formik.values.PhoneNumber}
                                    onChange={formik.handleChange} 
                                    onBlur={formik.handleBlur}
                                    />
                            </div>
                            {formik.touched.PhoneNumber && formik.errors.PhoneNumber && (
                                <div className="text-red-500">{formik.errors.PhoneNumber}</div>
                            )}
                        </div>
                    </div>

                    {/* User ID */}
                    <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                        <div className="flex flex-col gap-2">
                            <h2 className="font-medium text-lg capitalize">User ID</h2>
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    id="UserId"
                                    name="UserId"
                                    className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                    placeholder="Enter User ID"
                                    value={formik.values.UserId}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}

                                />
                            </div>
                            {formik.touched.UserId && formik.errors.UserId && (
                                <div className="text-red-500">{formik.errors.UserId}</div>
                            )}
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
                                    name="Password"
                                    className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                    placeholder="Enter Password"
                                    value={formik.values.Password}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}

                                />
                            </div>
                            {formik.touched.Password && formik.errors.Password && (
                                <div className="text-red-500">{formik.errors.Password}</div>
                            )}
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
                                    name="Address"
                                    className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                    placeholder="Enter Address"
                                    value={formik.values.Address}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}

                                />
                            </div>
                            {formik.touched.Address && formik.errors.Address && (
                                <div className="text-red-500">{formik.errors.Address}</div>
                            )}
                        </div>
                    </div>

                    {/* Select Branch */}
                    <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                        <div className="flex flex-col gap-2">
                            <h2 className="font-medium text-lg capitalize">Select Branch</h2>
                            <div className="relative w-full">
                                <button
                                    type="button"
                                    onClick={() => toggleDropdown("Branch")}
                                    onBlur={formik.handleBlur}

                                    className="w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
                                >
                                    <span className="px-3">{formik.values.Branch || "Select Branch"}</span>
                                    <img src={dropDown} alt="Dropdown Icon" />
                                </button>
                                {dropdowns.Branch && (
                                    <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                                        {dropdownItems.Branch.map((item) => (
                                            <div
                                                key={item}
                                                className="w-full p-2 hover:bg-gray-100 cursor-pointer text-center"
                                                onClick={() => {
                                                    formik.setFieldValue("Branch", item);
                                                    toggleDropdown("Branch");
                                                }}
                                            >
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                )}

                            </div>
                            {formik.touched.Branch && formik.errors.Branch && (
            <div className="text-red-500 text-sm">{formik.errors.Branch}</div>
        )}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-24 my-2 items-center w-full mx-6">
                        <button
                            type="submit"
                            className="bg-[#FF6584] text-[#ffffff] px-20 py-2 rounded-md font-[500] text-lg"
                        >
                            Update
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default EditDelBoy;
