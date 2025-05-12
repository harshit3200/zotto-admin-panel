import { useState, useRef, useEffect } from "react";
import JoditEditor from "jodit-react";
import { useNavigate } from "react-router-dom";
import useAboutUs from "../../../hooks/setting/aboutUs/useAboutUs";
import PagePath from "../../../components/PagePath";

const AboutUs = () => {
  const { fetchAboutUs, updateAboutUs, aboutUs, loading } = useAboutUs();
  const [editorContent, setEditorContent] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [imagesToDelete, setImagesToDelete] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  console.log("aboutUs", aboutUs)

  useEffect(() => {
    fetchAboutUs();
  }, []);

  useEffect(() => {
    if (aboutUs) {
      setEditorContent(aboutUs?.description || "");
      setExistingImages(aboutUs?.images || []);
    }
  }, [aboutUs]);

  const joditConfig = {
    readonly: false,
    height: "500px",
    color: "#000000",
    toolbar: true,
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      setImageFiles(prev => [...prev, ...files]);
    }
  };

  const handleDeleteExistingImage = (imageUrl) => {
    setImagesToDelete([...imagesToDelete, imageUrl]);
    setExistingImages(existingImages.filter(img => img !== imageUrl));
  };

  const handleDeleteNewImage = (index) => {
    setImageFiles(imageFiles.filter((_, i) => i !== index));
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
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

      imageFiles.forEach((file, index) => {
        formData.append(`image`, file);
      });
      // Append images to delete
      imagesToDelete.forEach((imageUrl, index) => {
        formData.append(`imagesToDelete[${index}]`, imageUrl);
      });

      // Append existing images that we're keeping
      existingImages.forEach((imageUrl, index) => {
        formData.append(`existingImages[${index}]`, imageUrl);
      });
      await updateAboutUs(formData);
      navigate('/app-setting')
    } catch (error) {
      console.error("Update failed:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading && !aboutUs) return <div>Loading...</div>;

  return (
    <div className="">
      <PagePath text="Edit About Us" path="/app-setting" />
      <div className="bg-white rounded-lg shadow-sm p-6 min-h-[70vh] mt-4">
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

            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm text-gray-600 mb-2">Current Images:</h3>
                <div className="flex flex-wrap gap-4">
                  {existingImages.map((imageUrl, index) => (
                    <div key={`existing-${index}`} className="relative group">
                      <img
                        src={imageUrl}
                        alt={`Existing ${index}`}
                        className="w-32 h-32 object-cover rounded-md border"
                      />
                      <button
                        onClick={() => handleDeleteExistingImage(imageUrl)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete image"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div>
              <h3 className="text-sm text-gray-600 mb-2">Add New Images:</h3>
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleImageUpload}
                className="my-6 px-2"
                ref={fileInputRef}
                multiple
              />
              {/* <button
                onClick={triggerFileInput}
                className="px-4 py-2 bg-blue-500 text-white rounded-md mb-4"
              >
                Select Images
              </button> */}

              {imageFiles.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm text-gray-600 mb-2">New Images to Upload:</h4>
                  <div className="flex flex-wrap gap-4">
                    {imageFiles.map((file, index) => (
                      <div key={`new-${index}`} className="relative group">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`New upload ${index}`}
                          className="w-32 h-32 object-cover rounded-md border"
                        />
                        <button
                          onClick={() => handleDeleteNewImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove image"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Buttons section */}
        <div className="w-full flex justify-start mt-4 space-x-2">
          <div className="space-x-2">
            <button
              onClick={handleUpdate}
              disabled={isUpdating}
              className="bg-[#FF6584] text-white rounded-md px-17 text-md tracking-wide py-2"
            >
              {isUpdating ? "Updating..." : "Save"}
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutUs;
