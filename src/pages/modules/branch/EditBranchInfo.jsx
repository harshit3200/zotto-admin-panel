import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useRecoilState } from "recoil";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { branchByIdAtom } from "../../../state/branches/branchesState";

const EditBranchInfo = () => {
  const { id } = useParams();
  const { SearchByBranch, updateBranch } = useAllBranch();
  const [branchData, setBranchData] = useRecoilState(branchByIdAtom);
  const [formData, setFormData] = useState({
    branchName: "",
    branchManagerName: "",
    email: "",
    password: "",
    phoneNumber: "",
    fullAddress: "",
    servicePinCode: [""]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchBranch = async () => {
      try {
        const data = await SearchByBranch(id);
        if (data) {
          setBranchData(data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBranch();
    // ❗ Only depend on id, not SearchByBranch
  }, [id]);

  useEffect(() => {
    if (
      branchData &&
      branchData.branch &&
      Object.keys(branchData.branch).length > 0
    ) {
      setFormData({
        branchName: branchData.branch.branchName || "",
        branchManagerName: branchData.branch.branchManagerName || "",
        email: branchData.branch.email || "",
        password: "", // Password always blank
        phoneNumber: branchData.branch.phoneNumber || "",
        fullAddress: branchData.branch.address || "",
        servicePinCode:
          branchData.branch.servicePincode?.length > 0
            ? branchData.branch.servicePinCode
            : [""]
      });
    }
  }, [branchData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePinCodeChange = (index, value) => {
    const updatedPinCodes = [...formData.servicePinCode];
    updatedPinCodes[index] = value;
    setFormData((prev) => ({
      ...prev,
      servicePinCode: updatedPinCodes
    }));
  };

  const removePincode = () => {
    setFormData((prev) => ({
      ...prev,
      servicePinCode: prev.servicePinCode.slice(0, -1)
    }));
  };

  const addMorePinCode = () => {
    setFormData((prev) => ({
      ...prev,
      servicePinCode: [...prev.servicePinCode, ""]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!id) return;
    await updateBranch(id, formData);
    // Show success message optionally
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-medium">
        Loading branch details...
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <Navigator to="/branch" title="Edit Branch Info" />

      <div className="w-full overflow-y-auto rounded-lg p-6 mx-auto bg-[#FFFFFF]">
        <form className="rounded-md grid gap-6" onSubmit={handleSubmit}>
          <InputField
            label="Branch Name"
            name="branchName"
            value={formData.branchName}
            onChange={handleChange}
            placeholder="Enter Branch Name"
          />

          <InputField
            label="Branch Manager Name"
            name="branchManagerName"
            value={formData.branchManagerName}
            onChange={handleChange}
            placeholder="Enter Full Name"
          />

          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
          />

          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create Password"
          />

          <InputField
            label="Phone Number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter Phone Number"
          />

          <InputField
            label="Full Address"
            name="fullAddress"
            value={formData.fullAddress}
            onChange={handleChange}
            placeholder="Enter Full Address"
          />

          {/* Service Pin Codes */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Service Pin Code
            </label>

            {formData.servicePinCode.map((pin, index) => (
              <input
                key={index}
                type="text"
                value={pin}
                onChange={(e) => handlePinCodeChange(index, e.target.value)}
                placeholder="Enter Service Pin Code"
                className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
              />
            ))}

            <p
              className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
              onClick={addMorePinCode}
            >
              + Add More Pin Code
            </p>
            {formData.servicePinCode.length > 1 && (
              <p
                className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
                onClick={removePincode}
              >
                - Remove
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="bg-[#FF6584] text-white font-medium px-6 py-3 rounded font-poppins transition duration-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text"
}) => (
  <div className="grid gap-2">
    <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border border-[#EEEEEE] p-3 lg:p-4 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
    />
  </div>
);

export default EditBranchInfo;
