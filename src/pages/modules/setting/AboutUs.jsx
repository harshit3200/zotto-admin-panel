import { useState, useRef, useEffect } from "react";
import JoditEditor from "jodit-react";
import LeftArrow from "../../../assets/LeftArrow.svg";
import { useNavigate } from "react-router-dom";
import useAboutUs from "../../../hooks/setting/aboutUs/useAboutUs";

const AboutUs = () => {
  const { fetchAboutUs, updateAboutUs, aboutUs, loading } = useAboutUs();
  const [editorContent, setEditorContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);  
  const editorRef = useRef(null);
  const navigate = useNavigate();
  console.log("aboutUs", aboutUs)

  useEffect(() => {
    fetchAboutUs();
  }, []);

  useEffect(() => {
    if (aboutUs) {
      setEditorContent(aboutUs?.description || "");
      if (aboutUs?.images?.length > 0) {
        setPreview(aboutUs.images[0]);
      }
    }
  }, [aboutUs]);

  const joditConfig = {
    readonly: false,
    height: "500px",
    color: "#000000",
    toolbar: true,
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file); 
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdate = async () => {
    if (!editorContent.trim()) {
      alert("Content cannot be empty");
      return;
    }
    setIsUpdating(true);
    try {
      const formData = new FormData();
      formData.append("description", editorContent);
      if (imageFile) {
        formData.append("image", imageFile);
      }
      await updateAboutUs(formData);
      navigate('/app-setting')
    } catch (error) {
      console.error("Update failed:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    navigate('/app-setting')
  };

  if (loading && !aboutUs) return <div>Loading...</div>;

  return (
    <div className=" mx-auto px-4">
      <div onClick={handleCancel} className="flex gap-4 items-center bg-white py-4 px-4 my-2">
        <img src={LeftArrow} alt="Back" className="w-9 h-9 cursor-pointer" />
        <h1 className="text-2xl font-semibold my-4">Edit About Us</h1>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6 min-h-[70vh]">
        <div className="flex items-center mb-5">
          <div className="ps-0">
            <b className="text-black font-semibold text-xl">
              About Us
            </b>
          </div>
        </div>
        <div id="base_content">
          <div id="content-container" className="w-full">
            {/* Always show Jodit Editor */}
            <JoditEditor
              ref={editorRef}
              value={editorContent}
              config={joditConfig}
              onBlur={(newContent) => setEditorContent(newContent)}
            />
          </div>
        </div>
        {/* Image */}
        <div className="flex flex-wrap items-center justify-between my-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Image(Optional)</h2>
            <div className="relative w-full">
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleImageUpload}
                className="px-4 py-5 border border-gray-400 rounded-sm w-[75vw]"
              />
            </div>

             {/* Preview */}
             {preview && (
              <div className="flex items-center mt-4">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-16 h-16 object-cover rounded-md"
                />
              </div>
            )}
          </div>
        </div>
        {/* Buttons section */}
        <div className="w-full flex justify-start mt-4 space-x-2">
          <div className="space-x-2">
            <button
              onClick={handleUpdate}
              disabled={isUpdating}
              className="bg-[#FF6584] text-white rounded-md px-14 text-md tracking-wide py-3"
            >
              {isUpdating ? "Updating..." : "Update"}
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutUs;
