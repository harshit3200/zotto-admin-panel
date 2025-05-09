import { Link, useNavigate } from "react-router-dom";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import useTestimonial from "../../../hooks/testimonial/useTestimonial";
import { useFormik } from "formik";
import * as Yup from 'yup';
import { useEffect, useRef, useState } from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import PagePath from "../../../components/PagePath";

const AddCustomerTestimonial = () => {
  const { addTestimonial, status, testimonialStatus, loading } = useTestimonial();
  const [isOpen, setIsOpen] = useState(false);
  const [previewUrls, setPreviewUrls] = useState({  image: null  });
  const [selectedFile,  setSelectedFile] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate()

  useEffect(() => {
    testimonialStatus();
    console.log("hello")
  },[])

  console.log(status);

  const formHandleSubmit = async(values) => {
    console.log("formsubmitting");
    try{
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("subtitle", values.subtitle);
    formData.append("status", values.status);
    formData.append("feedback", values.feedback);
    formData.append("image", selectedFile);
    await addTestimonial(formData);
      }catch (error) {
        console.log("Error submitting form:", error);
      }
      navigate("/customer-testimonial"); 
};

   const formik = useFormik({
          initialValues: {
              image: "",
              name: "",
              subtitle: "",
              feedback : "",
              status: ""
          },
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
      };

      const handleSelect = (state) => {
        formik.setFieldValue("status",state);
        setIsOpen(!isOpen);
      };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <PagePath text="Add Customer Testimonail" path="/customer-testimonial" />

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs  py-4 flex flex-col gap-6">
        {/* First row */}
    <form onSubmit={formik.handleSubmit}>
        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Image</h2>
            <div className="relative w-full">
              <input
                type="file"
                id="image"
                ref={fileInputRef}
                accept="image/*"
                className="px-4 py-3 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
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
              {formik.touched.image && formik.errors.image && (
                  <span className="text-red-400 text-sm">{formik?.errors.image}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize mt-5">Name</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="name"
                className="px-4 py-3 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Name"
                {...formik.getFieldProps('name')}
              />
              {formik.touched.name && formik.errors.name && (
                  <span className="text-red-400 text-sm">{formik?.errors.name}</span>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize mt-5">Sub-title</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="subtitle"
                className="px-4 py-3 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Sub-title"
                {...formik.getFieldProps('subtitle')}
              />
              {formik.touched.subtitle && formik.errors.subtitle && (
                  <span className="text-red-400 text-sm">{formik?.errors?.subtitle}</span>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize mt-5">Feedback</h2>
            <div className="relative w-full">
              <textarea
                type="text"
                id="feedback"
                className="px-4 py-3 h-[20vh] placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Feedback"
                {...formik.getFieldProps('feedback')}
              />
              {formik.touched.feedback && formik.errors.feedback && (
                  <span className="text-red-400 text-sm">{formik?.errors?.feedback}</span>
                )}
            </div>
          </div>
        </div>

         <div className="bg-white p-6 pe-12 gap-4 text-gray-600 font-semibold ">
              <h2 className="font-medium text-lg text-black capitalize">Status</h2>

              <div className="max-w-full my-2 border-gray-400 border rounded-md bg-white">
                  <div
                      onClick={() => setIsOpen(!isOpen)}
                      id= "userType"
                      className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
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
        {/* Buttons Here */}
        <div className="flex gap-24 my-2 items-center mx-6">
            <button className="bg-[#FF6584] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
              type="submit"
              disabled= {loading}
            >
              {loading ? "Loading..." : "Add"}
            </button>
        </div>
      </form>
      </div>
    </div>
  );
};

export default AddCustomerTestimonial;