import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useRecoilState } from "recoil";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { branchByIdAtom } from "../../../state/branches/branchesState";
import { useFormik } from "formik";
import * as Yup from "yup";

const EditBranchInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBranchById,branchById, updateBranch,loading } = useAllBranch();
  let pincode =  branchById?.servicePinCode?.split(",");
    const [servicePinCode, setServicePincodes] = useState(pincode);
  const [formData, setFormData] = useState({
    branchName: "",
    branchManagerName: "",
    email: "",
    password: "",
    phoneNumber: "",
    fullAddress: "",
    servicePinCode: [""]
  });

  useEffect(() => {
    if(id){
      getBranchById(id);
    }
  }, [id]);
  console.log(branchById);

 const handleFormSubmit = async() => {
    console.log("form submitting");
    const formdata = {
      branchName : formik.values.name || "",
      branchManagerName : formik.values.managerName || "",
      email : formik.values.email || "",
      password : formik.values.password || "",
      phoneNumber : formik.values.phone || "",
      fullAddress : formik.values.address || "",
      servicePinCode : formik.values.pincode || ""
    };
    console.log(id,formdata);
    try{
      await updateBranch(id,formdata);
      navigate("/branch")
    }catch(err){
      console.log(err);
    }

  }
 
 const formik = useFormik({
  initialValues: {
    name: branchById?.branchName  || "",
    managerName: branchById?.branchManagerName  || "",
    email: branchById?.email  || "",
    password: branchById?.password || "",
    phone:branchById?.phoneNumber || "",
    address: branchById?.address ||  "",
    pincode: pincode || []
  },
  validationSchema : Yup.object({
    name: Yup.string().required("Branch Name is Required"),
    managerName: Yup.string().required("Branch Manager Name"),
    email: Yup.string().email("Invalid Email").required("Email is required"),
    password: Yup.string().min(8, "Password must be at least 8 characters")
      .required("Password is required"),
    phone: Yup.string().matches(/^[1-9]\d{9}$/, "It must be 10 Digits, No Character  and Cannot start with 0")
      .required("Mobile number is required"),
    address: Yup.string().required("Address is required"),
    pincode: Yup.array()
    .of(
      Yup.string()
        .required('Required')
    )
    .min(1, 'At least one 6-digit number is required'),
  }),
  onSubmit: handleFormSubmit
 });
console.log(formik.values.pincode[0]?.length)
 const handleAddPincode = () => {
  setServicePincodes([...servicePinCode, ""]);
};

const handleremovePincode = () => {
  console.log(servicePinCode.length);
  formik.setFieldValue(`pincode[${servicePinCode.length - 1}]`,"");
  setServicePincodes(servicePinCode.slice(0, -1));
};

const handlePincodeChange = (index, value) => {
  console.log(formik.values.pincode);
  formik.setFieldValue(`pincode[${index}]`,value);
};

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

  return (
    <div className="grid gap-6">
      <Navigator to="/branch" title="Edit Branch Info" />

      <div className="w-full p-6 rounded-lg mx-auto overflow-y-auto bg-[#FFFFFF]">
        <form onSubmit={formik.handleSubmit} className="rounded-md grid gap-6">
          {/* Branch Name */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Branch Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter Branch Name"
              {...formik.getFieldProps('name')}
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
            {formik.touched.name && formik.errors.name && (
                  <span className="text-red-400 text-sm">{formik?.errors?.name}</span>
             )}
          </div>

          {/* Branch Manager Name */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Branch Manager Name
            </label>
            <input
              type="text"
              id="managerName"
              placeholder="Enter Full Name"
              {...formik.getFieldProps('managerName')}
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
            {formik.touched.managerName && formik.errors.managerName && (
                  <span className="text-red-400 text-sm">{formik?.errors?.managerName}</span>
            )}
          </div>

          {/* Email Address */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              {...formik.getFieldProps('email')}
              placeholder="Enter Email"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
            {formik.touched.email && formik.errors.email && (
                  <span className="text-red-400 text-sm">{formik?.errors?.email}</span>
            )}
          </div>

          {/* Password */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Password
            </label>
            <input
              
              id="password"
              {...formik.getFieldProps('password')}
              placeholder="Create Password"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
            {formik.touched.password && formik.errors.password && (
                  <span className="text-red-400 text-sm">{formik?.errors?.password}</span>
             )}
          </div>

          {/* Phone Number */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Phone Number
            </label>
            <input
              type="text"
              id="phone"
              {...formik.getFieldProps('phone')}
              placeholder="Enter Phone Number"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
            {formik.touched.phone && formik.errors.phone && (
                  <span className="text-red-400 text-sm">{formik?.errors?.phone}</span>
            )}
          </div>

          {/* Full Address */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Full Address
            </label>
            <input
              type="text"
              id="address"
              {...formik.getFieldProps('address')}
              placeholder="Enter Full Address"
              className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
            />
            {formik.touched.address && formik.errors.address && (
                  <span className="text-red-400 text-sm">{formik?.errors?.address}</span>
               )}
          </div>
            
          {/* Service Pin Codes - Dynamic */}
          <div className="grid gap-2">
            <label className="text-base md:text-lg lg:text-xl font-medium text-[#262626]">
              Service Pin Code
            </label>
            {servicePinCode?.map((code, index) => (
              <input
                key={index}
                type="text"
                id="pincode"
                value={formik.values.pincode[index]}
                onChange={(e) =>handlePincodeChange(index,e.target.value)}
                placeholder="Enter Pin Code"
                className="w-full border border-[#EEEEEE] p-3 lg:p-5 font-poppins text-sm md:text-base text-[#262626] focus:outline-none focus:ring-2 focus:ring-pink-500 rounded"
              />
            ))}
            <p
              onClick={handleAddPincode}
              className="cursor-pointer text-base font-normal text-[#FF6584]"
            >
              + Add More Pin Code
            </p>
            {servicePinCode?.length > 1 && (
              <p
                className="h-6 text-base font-normal font-poppins text-[#FF6584] cursor-pointer"
                onClick={() => handleremovePincode()}
              >
                - Remove
              </p>
            )}
                {formik.touched.pincode && formik.errors.pincode && (
                  <span className="text-red-400 text-sm">{formik?.errors?.pincode}</span>
               )}
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled ={loading}
              className="bg-[#FF6584] text-white px-14 py-2 rounded-lg"
            >
              {loading ? "Loading.." : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBranchInfo;
