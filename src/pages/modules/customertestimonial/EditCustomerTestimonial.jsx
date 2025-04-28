import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import profileImg from "../../../assets/profileImg.png";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import UseTestimonial from "../../../hooks/testimonial/useTestimonial";
import { useFormik } from "formik";
import * as Yup from 'yup';
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";

const EditCustomerTestimonial = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { loading, fetchTestimonialById, testimonialDetails, updateTestimonial,
     testimonialStatus, status, resetTestimonial } = UseTestimonial();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedfile, setSelectedFile] = useState(testimonialDetails?.image[0] || "");
  const [previewUrls, setPreviewUrls] = useState({  image: null  });

  useEffect(() => {
    if(id){
      fetchTestimonialById(id);
    }
    testimonialStatus();
  },[id])

  console.log(id);
  console.log(testimonialDetails);

  const formHandleSubmit = async(values) => {
    console.log("submitting");
    try{
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("subtitle", values.subtitle);
      formData.append("status", values.status);
      formData.append("feedback", values.feedback);
      formData.append("image", selectedfile);
      await updateTestimonial(formData,id);
        }catch (error) {
          console.log("Error submitting form:", error);
        }
        navigate("/customer-testimonial"); 
  }

  const formik = useFormik({
            initialValues: {
                image:id ? testimonialDetails?.image[0] : "",
                name: id ? testimonialDetails?.name : "",
                subtitle: testimonialDetails?.subtitle || "",
                feedback : testimonialDetails?.feedback || "",
                status: testimonialDetails?.status || ""
            },
            enableReinitialize: true,
            validationSchema: Yup.object({
                name: Yup.string()
                  .max(15, 'Must be 15 characters or less')
                  .required('name is Required'),
                subtitle: Yup.string()
                    .required("subtitle is Required"),
                feedback: Yup.string()
                    .required("FeedBack is Required"),
                status: Yup.string()
                  .required("This field is Required"),
                image: Yup.string().required("Image is Required")
              }),
            onSubmit: formHandleSubmit
        });

  const handleFileChange = (e) => {
    console.log(e.target.files[0]);
    const file = e.target.files[0];
    if(file){
      formik.setFieldValue("image",file);
      console.log(formik.values.image)
      setSelectedFile(file);
    }
  // Create preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrls(prev => ({ ...prev, ["image"]: reader.result }));
    };
    reader.readAsDataURL(file);
    console.log(previewUrls);
};

const handleSelect = (state) => {
  formik.setFieldValue("status",state);
  setIsOpen(!isOpen);
};

  return (
    <div className="">
      {/* Header */}
      <div className="p-4 bg-white shadow-xs rounded-sm  items-center mb-3 flex gap-2 py-3">
        
          <Link to="/customer-testimonial">
          <button onClick={() => resetTestimonial()}>
            <IoArrowBackCircleOutline
              className="mr-2 cursor-pointer"
              size={36}
            />
            </button>
          </Link>

        <p className="lg:text-2xl md:text-xl text-sm font-semibold">
          Edit Customer Testimonial
        </p>
      </div>
      <div className="bg-white p-4">
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Image
            </label>
            <input
              type="file"
              name="image"
              placeholder="Enter Full Name"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
            />
          </div>
          {previewUrls?.image ? (
            <img
            src={previewUrls.image}
            alt=""
            className="lg:size-40 md:size-30 size-25 my-5 mx-4"
          />
          ):
          (
            <img
            src={formik.values.image}
            alt=""
            className="lg:size-40 md:size-30 size-25 my-5 mx-4"
          />
          )}

          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              {...formik.getFieldProps("name")}
              className="w-full p-4 border lg:text-lg md:text-lg text-sm border-gray-300 rounded"
            />
            {formik.touched.name && formik.errors.name && (
              <span className="text-red-400 text-sm">{formik?.errors?.name}</span>
            )}
          </div>

          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Sub Title
            </label>
            <input
              type="text"
              id="subtitle"
              placeholder="Enter Subtitle"
              {...formik.getFieldProps("subtitle")}
              className="w-full p-4 border lg:text-lg md:text-lg text-sm border-gray-300 rounded"
            />
            {formik.touched.subtitle && formik.errors.subtitle && (
              <span className="text-red-400 text-sm">{formik?.errors?.subtitle}</span>
            )}
          </div>
          <div>
            <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">
              Feed Back
            </label>
            <textarea
              type="text"
              id="feedback"
              placeholder="Enter Feeback"
             {...formik.getFieldProps("feedback")}
              className="w-full p-4 border lg:text-lg md:text-lg text-sm border-gray-300 rounded"
            >
            </textarea>
            {formik.touched.feedback && formik.errors.feedback && (
              <span className="text-red-400 text-sm">{formik?.errors?.feedback}</span>
            )}
          </div>

          <div className="block font-medium text-lg mb-5 bg-white">
                        <h2 className="font-medium lg:text-xl md:text-xl text-sm mb-2 text-black capitalize">Status</h2>
          
                        <div className="max-w-full my-2  border-gray-400 border rounded-md bg-white">
                            <div
                                onClick={() => setIsOpen(!isOpen)}
                                id= "userType"
                                className="w-full px-4 py-3 lg:text-md md:text-xl text-sm text-left font-normal text-gray-800 flex justify-between items-center"
                            >
                                {formik.values.status || "Select"}
                                <span className="text-lg">{isOpen ? (<MdOutlineKeyboardArrowUp className="size-6"/>) : (<IoIosArrowDown />)}</span>
                            </div>
          
                            {isOpen && (
                                <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                                    {status?.map((state) => (
                                        <p
                                            key={state}
                                            className="hover:text-[#ff6584] cursor-pointer"
                                            onClick={() => handleSelect(state)}
                                        >
                                            {state}
                                        </p>
                                    ))}
                                </div>
                            )}
                            
                        </div>
                        {formik.touched.status && formik.errors.status && (
                            <span className="text-red-400 text-sm">{formik?.errors.status}</span>
                          )}
                      </div>

          <button
            type="submit"
            className="w-[200px] cursor-pointer bg-[#FF6584] text-white py-2 rounded"
            disabled={loading}
          >
            {loading ? "Loading.." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditCustomerTestimonial;
