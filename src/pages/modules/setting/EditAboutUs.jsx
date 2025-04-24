import React, { useState } from "react";
import RichTextEditor from "../../../components/RichTextEditor";

const EditAboutUs = () => {
  const [content, setContent] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles((prev) => [...prev, ...files]);
  };

  const handleSave = () => {
    console.log("Content:", content);
    console.log("Files:", uploadedFiles);
    alert("Content saved successfully.");
  };

  return (
    <div className="grid gap-6 bg-[#FFFFFF]">
      <h2 className="text-xl font-medium font-poppins">About Us</h2>

      <div className="w-full bg-white rounded p-4">
        <RichTextEditor value={content} onChange={setContent} />
      </div>

      <div className="grid gap-2">
        <label className="text-xl font-poppins font-medium text-[#262626]">
          Image (Optional)
        </label>

        <div className="flex gap-2 items-center border border-[#EEEEEE] p-4 w-full">
          <label className="bg-[#EEEEEE] border text-[#262626] px-5 py-1 cursor-pointer rounded-sm">
            Choose File
            <input type="file" multiple className="hidden" onChange={handleFileChange} />
          </label>
          <span className="text-base text-[#666] font-poppins">
            {uploadedFiles.length ? `${uploadedFiles.length} file(s) selected` : "No File Uploaded"}
          </span>
        </div>

        <button className="text-[#FF6584] text-start text-base font-poppins">
          + Add More Image
        </button>
      </div>

      <button
        onClick={handleSave}
        className="w-48 h-10 rounded-lg bg-[#FF6584] text-white text-base font-poppins font-medium"
      >
        Save
      </button>
    </div>
  );
};

export default EditAboutUs;
