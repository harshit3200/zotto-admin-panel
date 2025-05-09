import React, { useState } from "react";

const ProductConfirmationDialog = ({
  isOpen,
  onClose,
  onConfirm,
  totalAvailableQuantity,
  title = "Add Product Quantity",
  confirmText = "Add",
  cancelText = "Cancel",
  confirmColor = "#FF6584",
  cancelColor = "#FF6584",
}) => {
  const [inputQuantity, setInputQuantity] = useState("");

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (inputQuantity !== "") {
      onConfirm(inputQuantity);
    }
  };

  const operationSymbol = title.toLowerCase().includes("remove") ? "-" : "+";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-opacity-30 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Dialog Box */}
      <div className="relative z-50 bg-white w-[470px] h-[205px] rounded-2xl shadow-lg p-6 flex flex-col items-center gap-6">
        <h1 className="font-semibold text-2xl text-[#FF6584]">{title}</h1>

        {/* Quantity Inputs */}
        <div className="flex items-center gap-4 w-full justify-center">
          <label className="text-gray-700 font-medium text-sm">
            Available Product Quantity:
          </label>
          <input
            type="text"
            value={totalAvailableQuantity}
            disabled
            className="w-20 px-2 py-1 border rounded-md bg-gray-100 text-center text-black"
          />
          <span className="text-pink-500 font-bold text-lg">
            {operationSymbol}
          </span>
          <input
            type="number"
            value={inputQuantity}
            onChange={(e) => setInputQuantity(e.target.value)}
            placeholder="Enter Qn"
            className="w-24 px-2 py-1 border rounded-md text-center"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-6 mt-2 ">
          <button
            onClick={onClose}
            style={{ color: cancelColor, borderColor: cancelColor }}
            className="px-18 py-1.5  border-2 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            style={{ backgroundColor: confirmColor }}
            className="px-20 py-1.5 text-white rounded-xl font-medium hover:bg-opacity-90 transition-colors"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductConfirmationDialog;
