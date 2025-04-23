import React, { useRef, useState } from "react";
import JoditEditor from "jodit-react";

const RichTextEditor = ({ value = "", onChange }) => {
  const editor = useRef(null);

  const config = {
    readonly: false,
    height: 400,
    placeholder: "Start writing here...",
    toolbarSticky: false,
    showCharsCounter: false,
    showWordsCounter: false,
    buttons: [
      "bold", "italic", "underline", "strikethrough",
      "ul", "ol", "outdent", "indent",
      "font", "fontsize", "paragraph", "lineHeight",
      "superscript", "subscript",
      "image", "video", "link", "table", "hr",
      "left", "center", "right",
      "undo", "redo", "preview", "source", "fullsize",
    ],
  };

  return (
    <JoditEditor
      ref={editor}
      value={value}
      config={config}
      onBlur={(newContent) => onChange(newContent)}
      tabIndex={1}
    />
  );
};

export default RichTextEditor;
