import { useRef, useState } from "react";
import Editicon from "../../../assets/logo.png";
import Navigator from "../../../components/Navigator";
import useAdminProfile from "../../../hooks/auth/useAdminProfile";
const AdminProfile = () => {
  const fileInputRef = useRef(null);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const {
    fetchAdminProfile,
    loading,
    errors,
    adminProfile,
    updateAdminProfile,
  } = useAdminProfile();
  const handleEditClick = () => fileInputRef.current.click();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("Selected file:", file);
      // Add image upload or preview logic here
    }
  };

  const id = sessionStorage.getItem.superAdminId;

  const openPasswordModal = () => setIsPasswordModalOpen(true);
  const closePasswordModal = () => {
    setIsPasswordModalOpen(false);
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSavePassword = () => {
    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }
    console.log("New Password:", newPassword);
    // Add password update logic here
    closePasswordModal();
  };

  return (
    <div className="grid gap-6 p-6 bg-[#FFFFFF]">
      <Navigator to="/dashboard" title="Admin Profile" />

      <div className="w-full grid gap-6 p-6">
        {/* Profile Image */}
        <div className="relative w-[150px] h-[150px]">
          <img
            src="https://s3-alpha-sig.figma.com/img/0503/45ad/68b7512cbe8681709608cdc535490f1b"
            alt="Admin"
            className="w-full h-full rounded-full border-4 border-[#FF6584] object-cover"
          />
          <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4">
            <div
              className="w-10 h-10 bg-[#FF6584] rounded-full flex items-center justify-center shadow-lg cursor-pointer"
              onClick={handleEditClick}
            >
              <img src={Editicon} alt="Edit" className="w-5 h-5" />
            </div>
          </div>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Info */}
        <dl className="flex items-center gap-2 rounded">
          <dt className="text-xl font-medium font-poppins">Full Name:</dt>
          <dd className="p-4 text-base font-normal font-poppins">
            Marvin McKinney
          </dd>
        </dl>

        <dl className="flex items-center gap-2 rounded">
          <dt className="text-xl font-medium font-poppins">Email ID:</dt>
          <dd className="p-4 text-base font-normal font-poppins">
            example@company.com
          </dd>
        </dl>

        {/* Password Section */}
        <div className="flex justify-between items-center">
          <dl className="flex items-center gap-2 rounded w-full">
            <dt className="text-xl font-medium font-poppins">Password:</dt>
            <dd className="p-4 text-base font-normal font-poppins">********</dd>
          </dl>
          <button
            className="text-base h-10 font-medium w-[200px] p-2 rounded-lg border border-[#FF6584] text-[#FF6584]"
            onClick={openPasswordModal}
          >
            Change Password
          </button>
        </div>

        {/* Update Profile Button */}
        <button className="text-base h-10 font-medium w-48 p-2 rounded-lg bg-[#FF6584] text-[#FFFFFF]">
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
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full border rounded p-2"
                  />
                </div>

                <div className="">
                  <label className="block text-lg font-medium">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border rounded p-2"
                  />
                </div>
              </div>

              <div className="flex gap-8">
                <button
                  className="w-48 p-2 text-[#FF6584] rounded-lg border border-[#FF6584]"
                  onClick={closePasswordModal}
                >
                  Cancel
                </button>
                <button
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
    </div>
  );
};

export default AdminProfile;
