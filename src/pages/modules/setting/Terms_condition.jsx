import { useState, useRef, useEffect } from "react";
import JoditEditor from "jodit-react";
import LeftArrow from "../../../assets/LeftArrow.svg";
import { useNavigate } from "react-router-dom";
import useTermsCondition from "../../../hooks/setting/termsCondition/useTermsCondition";

const TermsCondition = () => {
  const { terms, loading, fetchTermsConditions, fetchUpdateTerms, } = useTermsCondition();
  const [editorContent, setEditorContent] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const editorRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTermsConditions();
  }, []);

  useEffect(() => {
    if (terms?.content) {
      setEditorContent(terms.content);
    }
  }, [terms]);

  const joditConfig = {
    readonly: false, 
    height: "500px",
    color: "#000000",
    toolbar: true, 
  };

  const handleUpdate = async () => {
    if (!editorContent.trim()) {
      alert("Content cannot be empty");
      return;
    }
    setIsUpdating(true);
    try {
      await fetchUpdateTerms({ content: editorContent });
      // Optionally show success message
      alert("Terms updated successfully");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update terms");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    navigate('/app-setting')
  };

  if (loading && !terms) {
    return <div className="mx-auto px-4">Loading...</div>;
  }

  return (
    <div className="mx-auto px-4">
      <div onClick={handleCancel} className="flex gap-4 items-center bg-white py-4 px-4 my-2">
        <img src={LeftArrow} alt="Back" className="w-9 h-9 cursor-pointer" />
        <h1 className="text-2xl font-semibold my-4">Edit Term & Condition</h1>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6 min-h-[70vh]">
        <div className="flex items-center mb-5">
          <div className="ps-0">
            <b className="text-black font-semibold text-xl">
              Term & Condition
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
      {/* Buttons section */}
      <div className="w-full flex justify-start mt-4 space-x-2">
        <div className="space-x-2">
          <button
            onClick={handleUpdate}
            disabled={isUpdating}
            className="bg-red-700 text-white rounded-md px-14 text-md tracking-wide py-3"
          >
            {isUpdating ? "Updating..." : "Update"}
          </button>
        </div>
      </div>
      </div>

    </div>
  );
};

export default TermsCondition;
