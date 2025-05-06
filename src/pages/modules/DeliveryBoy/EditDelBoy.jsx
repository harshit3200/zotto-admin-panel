import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import NextProfile2 from "../../../assets/NextProfile2.svg";
import useDeliveryBoy from "../../../hooks/deliveryBoy/deliveryBoy";
import { useFormik } from "formik";
import * as Yup from "yup"
import useDashboard from "../../../hooks/dashboard/useDashboard";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import PagePath from "../../../components/PagePath";
import { FiEye, FiEyeOff } from "react-icons/fi";

const EditDelBoy = () => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedBranch, setSelectedBranch] = useState("");
    const { fetchBranchNames, branchNameDetails } = useDashboard();
    const { fetchDeliveryBoyList, resetSuppliers } = useDeliveryBoy()


    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [limit, setLimit] = useState(10);
    const [branch, setBranch] = useState("")

    const { fetchDeliveryBoyDetails, deliveryBoyDetails, updateDeliveryBoy, } = useDeliveryBoy()
    const { id } = useParams();
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            FullName: deliveryBoyDetails?.data?.fullName || "",
            Image: deliveryBoyDetails?.data?.image || "",
            Email: deliveryBoyDetails?.data?.email || "",
            Address: deliveryBoyDetails?.data?.address || "",
            UserId: deliveryBoyDetails?.data?.userId || "",
            Branch: deliveryBoyDetails?.data?.branch || "",
            PhoneNumber: deliveryBoyDetails?.data?.phoneNumber || "",
            Password: "**********" || ""

        },
        validationSchema: Yup.object({
            FullName: Yup.string().required("Name is required"),
            PhoneNumber: Yup.string()
                .matches(/^[1-9][0-9]{9}$/, "Mobile number must be 10 digits and cannot start from 0")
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

    useEffect(() => {
        fetchDeliveryBoyList(limit, page, search, branch);
        fetchBranchNames()
    }, [limit, page, search, branch]);
    const handleSelect = (branch) => {
        setSelectedBranch(branch);
        setIsOpen(false);
        formik.setFieldValue("Branch", branch);
        fetchDeliveryBoyList(limit, page, search, branch);
    };

    return (
        <div className="min-w-[75vw] container mx-auto flex flex-col gap-4">
            <PagePath text="Edit Delivery Boy" path="/deliveryboy" />
            {deliveryBoyDetails ? (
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
                                <div className="relative">
                                    <input
                                        type={"password"} // Toggle visibility
                                        id="Password"
                                        name="Password"
                                        className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                                        placeholder="Enter Password"
                                        value={formik.values.Password}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)} // Toggle password visibility
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                                    >
                                         </button>
                                </div>
                                {formik.errors.Password && formik.touched.Password && (
                                    <p className="text-red-500">{formik.errors.Password}</p>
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
                        <div className="flex flex-wrap items-center w-full justify-between gap-11 px-6">
                            <div className="flex flex-col gap-2 w-full">
                                <h2 className="font-medium text-lg capitalize">Select Branch</h2>
                                <div className="relative w-[70vw] border border-gray-400">
                                    <button
                                        type="button"
                                        id="Branch"
                                        name="Branch"

                                        onClick={() => setIsOpen(!isOpen)}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="w-[70vw] px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center hover:bg-gray-100"
                                    >
                                        {selectedBranch || formik.values.Branch}
                                        <span className="text-lg">
                                            {isOpen ? (
                                                <MdOutlineKeyboardArrowUp className="size-6" />
                                            ) : (
                                                <IoIosArrowDown />
                                            )}
                                        </span>
                                    </button>
                                    {isOpen && (
                                        <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                                            {branchNameDetails?.map((branch) => (
                                                <p
                                                    key={branch._id}
                                                    className="hover:text-pink-500 cursor-pointer"
                                                    onClick={() => handleSelect(branch.branchName)}
                                                >
                                                    {branch.branchName}
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                {formik.touched.Branch && formik.errors.Branch && (
                                    <p className="text-red-500 text-sm mt-1">{formik.errors.Branch}</p>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex gap-24 my-2 items-center w-full mx-6">
                            <button
                                type="submit"
                                className="bg-[#FF6584] text-[#ffffff] px-20 py-2 rounded-md font-[500] text-lg"
                                disabled={formik.isSubmitting}
                            >
                                {formik.isSubmitting ? "Updating..." : "Update Delivery Boy"}
                            </button>
                        </div>
                    </div>
                </form>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
};

export default EditDelBoy;
