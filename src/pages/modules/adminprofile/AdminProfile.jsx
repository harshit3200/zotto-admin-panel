/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import Editicon from "../../../assets/logo.png";
import Navigator from "../../../components/Navigator";
import useAdminProfile from "../../../hooks/auth/useAdminProfile";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PagePath from "../../../components/PagePath";

const validationSchema = Yup.object({
  fullName: Yup.string().required("First name is required"),
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email format")
    .matches(
      /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|icloud\.com|aol\.com|zoho\.com|[a-zA-Z0-9.-]+\.edu\.in)$/i,
      "Email must be from a valid domain (e.g., gmail.com, yahoo.com, outlook.com, hotmail.com, icloud.com, aol.com, zoho.com or a valid .edu.in domain)"
    ),
  // password: Yup.string()
  //   .trim("Password cannot have leading or trailing spaces")
  //   .required("Password is required"),
});
const AdminProfile = () => {
  const fileInputRef = useRef(null);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const id = sessionStorage.getItem("superAdminId");
  const navigate = useNavigate();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    fetchAdminProfile,
    loading,
    errors,
    adminProfile,
    updateAdminProfile,
  } = useAdminProfile();

  useEffect(() => {
    fetchAdminProfile(id);
    console.log("adminProfile:", adminProfile);
  }, []);

  useEffect(() => {
    if (adminProfile?.profileImage) {
      setProfileImage(adminProfile?.profileImage);
    }
  }, [adminProfile]);
  useEffect(() => {
    if (adminProfile) {
      formik.setValues({
        fullName: adminProfile?.fullName || "",
        email: adminProfile?.email || "",
        profileImage: adminProfile?.profileImage || "",
        newPassword: "",
        confirmNewPassword: "",
      });
    }
  }, [adminProfile]);

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      newPassword: "",
      confirmNewPassword: "",
      profileImage: null,
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      console.log("formData:", values);
      try {
        const updatedValues = {};
        for (const key in values) {
          if (values[key] !== formik.initialValues[key]) {
            updatedValues[key] = values[key];
          }
        }
        const formData = new FormData();
        // Append image if it's changed
        // if (values.profileImage instanceof File) {
        //   formData.append("profileImage", values.profileImage);
        // }
        Object.keys(values).forEach((key) => {
          formData.append(key, values[key]);
        });
        // console.log("formdata:", values);
        await updateAdminProfile(id, formData);
      } catch (error) {
        console.log("Error During Update Profile", error);
      }
    },
  });

  // const handleEditClick = () => fileInputRef.current.click();
  const triggerFileInput = () => {
    document.getElementById("profileImage").click();
  };
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
      formik.setFieldValue("profileImage", file);
    }
  };

  const openPasswordModal = () => setIsPasswordModalOpen(true);
  const closePasswordModal = () => {
    setIsPasswordModalOpen(false);
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSavePassword = () => {
    if (formik.values.newPassword !== formik.values.confirmNewPassword) {
      toast.error("New password and confirm password do not match.");
      return;
    }
    console.log("New Password:", formik.values.newPassword);
    // Add password update logic here
    closePasswordModal();
  };

  return (
    <div className="grid gap-2 p-3 ">
      {/* <Navigator to="/dashboard" /> */}
      <div>
        <PagePath text="Admin Profile" path="/dashboard" />
      </div>
      <div className=" bg-[#FFFFFF]">
        <form onSubmit={formik.handleSubmit}>
          <div className="w-full grid gap-6 p-6">
            {/* Profile Image */}
            <div className="relative w-[150px] h-[150px]">
              <img
                src={profileImage}
                alt="Admin"
                className="w-full h-full rounded-full border-4 border-[#FF6584] object-cover"
              />

              <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4">
                <div
                  className="w-10 h-10 bg-[#FF6584] rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                  onClick={triggerFileInput}
                >
                  <img src={Editicon} alt="Edit" className="w-5 h-5" />
                </div>
              </div>
              <input
                id="profileImage"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>

            {/* Info */}
            <dl className=" w-full flex items-center gap-2 rounded">
              <dt className="w-1/8 text-xl font-medium font-poppins ">
                Full Name:
              </dt>
              <dd className="w-2/3 p-4 text-base font-normal font-poppins">
                <input
                  type="text"
                  name="fullName"
                  className="w-full  p-2 rounded-md outline-none hover:border-1"
                  value={formik.values.fullName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.fullName && formik.errors.fullName ? (
                  <div className="text-red-500">{formik.errors.fullName}</div>
                ) : null}
              </dd>
            </dl>

            <dl className="w-full flex items-center gap-2 rounded">
              <dt className="w-1/8 text-xl font-medium font-poppins">
                Email ID:
              </dt>
              <dd className="w-2/3 p-4 text-base font-normal font-poppins">
                <input
                  type="email"
                  name="email"
                  className="w-full p-2 rounded-md outline-none hover:border-1"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email ? (
                  <div className="text-red-500">{formik.errors.email}</div>
                ) : null}
              </dd>
            </dl>

            {/* Password Section */}
            <div className="flex justify-between items-center">
              <dl className="w-full flex items-center gap-2 rounded w-full">
                <dt className="w-1/8 text-xl font-medium font-poppins">
                  Password:
                </dt>
                <dd className="w-2/3 p-4 text-base font-normal font-poppins">
                  <input
                    type="password"
                    name="password"
                    className="w-full p-2 rounded-md outline-none"
                    value={adminProfile?.password}
                    //
                    disabled
                  />
                </dd>
              </dl>
              <button
                type="button"
                className="text-base h-10 font-medium w-[200px] p-2 rounded-lg border border-[#FF6584] text-[#FF6584] cursor-pointer"
                onClick={openPasswordModal}
              >
                Change Password
              </button>
            </div>

            {/* Update Profile Button */}
            <button
              type="submit"
              className="text-base h-10 font-medium w-48 p-2 rounded-lg bg-[#FF6584] text-[#FFFFFF] cursor-pointer"
            >
              Update Profile
            </button>

            {/* Password Change Modal */}
            {isPasswordModalOpen && (
              <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white border grid gap-14 py-12 px-6 rounded-3xl shadow-xl">
                  <h2 className="text-2xl font-semibold text-[#262626]">
                    Change Password
                  </h2>

                  <div className="grid gap-4">
                    <div className="">
                      <label className="block text-lg font-medium">
                        New Password
                      </label>
                      <input
                        type="password"
                        name="newPassword"
                        value={formik.values.newPassword}
                        onChange={(e) =>
                          formik.setFieldValue("newPassword", e.target.value)
                        }
                        className="w-full border rounded p-2"
                        placeholder="Enter New Password"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? (
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                            ></path>
                          </svg>
                        ) : (
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            ></path>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            ></path>
                          </svg>
                        )}
                      </button>
                      {formik.touched.newPassword &&
                      formik.errors.newPassword ? (
                        <div
                          className="text-red-500"
                          style={{
                            color: "red",
                            fontSize: "14px",
                            marginTop: "5px",
                          }}
                        >
                          {formik.errors.newPassword}
                        </div>
                      ) : null}
                    </div>

                    <div className="">
                      <label className="block text-lg font-medium">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        name="confirmNewPassword"
                        value={formik.values.confirmNewPassword}
                        onChange={(e) =>
                          formik.setFieldValue(
                            "confirmNewPassword",
                            e.target.value
                          )
                        }
                        className="w-full border rounded p-2"
                        placeholder="Enter Confirm Password"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? (
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                            ></path>
                          </svg>
                        ) : (
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            ></path>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            ></path>
                          </svg>
                        )}
                      </button>
                      {formik.touched.confirmNewPassword &&
                      formik.errors.confirmNewPassword ? (
                        <div
                          className="text-red-500"
                          style={{
                            color: "red",
                            fontSize: "14px",
                            marginTop: "5px",
                          }}
                        >
                          {formik.errors.confirmNewPassword}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex gap-8">
                    <button
                      type="button"
                      className="w-48 p-2 text-[#FF6584] rounded-lg border border-[#FF6584]"
                      onClick={closePasswordModal}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="w-48 p-2 rounded-lg bg-[#FF6584] text-[#FFFFFF]"
                      onClick={handleSavePassword}
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminProfile;
