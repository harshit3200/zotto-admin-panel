import { useState, useRef, useEffect } from "react";
import JoditEditor from "jodit-react";
import LeftArrow from "../../../assets/LeftArrow.svg";
import { useNavigate } from "react-router-dom";

const ReferAndEarnEdit = () => {
  const [editorContent, setEditorContent] = useState("  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea quo facilis numquam aliquid eaque nesciunt id dolor qui itaque sed. Odit ut non eaque necessitatibus, saepe voluptatem doloribus alias vitae qui id numquam, cupiditate facilis omnis! Ducimus corporis eum sunt dignissimos quos, alias optio exercitationem tempore aliquam soluta minus repellendus consequatur quidem corrupti vel vero a earum assumenda. Rem eos saepe quo qui soluta pariatur cupiditate doloremque, vero, ex facere tempora obcaecati. Nostrum fugiat incidunt, odit aspernatur quae doloremque quidem deleniti optio eius voluptatum illo dolores enim neque voluptates laborum aliquam debitis deserunt nam voluptate quisquam adipisci placeat error iste.");
  const editorRef = useRef(null);
  const navigate = useNavigate();

  const joditConfig = {
    readonly: false, // Always allow editing
    height: "500px",
    color: "#000000",
    toolbar: true, // You can add more configuration options here
  };

  const handleUpdate = () => {
    // Here, you would typically handle saving or submitting the content.
    console.log("Updated content:", editorContent);
  };

  const handleCancel = () => {
   navigate('/app-setting')
  };

  return (
    <div className="mx-auto px-4">
      <div onClick={handleCancel} className="flex gap-4 items-center bg-white py-4 px-4 my-2">
        <img src={LeftArrow} alt="Back" className="w-9 h-9 cursor-pointer" />
        <h1 className="text-2xl font-semibold my-4">Edit Refer and Earn</h1>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6 min-h-[70vh]">
        <div className="flex items-center mb-5">
          <div className="ps-0">
            <b className="text-black font-semibold text-xl">
            Refer and Earn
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
                className="px-4 py-5 border border-gray-400 rounded-sm md:w-[75vw] w-[100vw]"
              />
            </div>
          </div>
        </div>
      {/* Buttons section */}
      <div className="w-full flex justify-start mt-4 space-x-2">
        <div className="space-x-2">
          <button
            onClick={handleUpdate}
            className="bg-[#FF6584] text-white rounded-md px-14 text-md tracking-wide py-3"
          >
            Update
          </button>
        </div>
      </div>
      </div>

    </div>
  );
};

export default ReferAndEarnEdit;
