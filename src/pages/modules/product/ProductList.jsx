import React, { useState, useEffect } from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import productImg from "../../../assets/product.png";
import { Link } from "react-router-dom";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
import useProduct from "../../../hooks/product/useProduct";
import PagePath2 from "../../../components/PagePath2";
import Pagination from "../../../components/Pagination";
import ProductConfirmationDialog from "../../../utils/ProductConfirmationDialog";
import { toast } from "react-toastify";
const ProductList = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");

  const {
    fetchAllProducts,
    allProducts,
    deleteProductById,
    addProductQuantityById,
    removeProductQuantityById,
  } = useProduct();

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showQuantityDialog, setShowQuantityDialog] = useState(false);
  const [quantityAction, setQuantityAction] = useState(null); // 'add' or 'remove'
  const [quantityProduct, setQuantityProduct] = useState(null);

  useEffect(() => {
    fetchAllProducts(limit, page, search);
  }, [limit, page, search]);

  const onPageChange = (data) => {
    setPage(data);
    fetchAllProducts(limit, data, search);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchAllProducts(data, page, search);
  };

  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setShowDeleteDialog(true);
  };

  const handleQuantityClick = (product, action) => {
    setQuantityProduct(product);
    setQuantityAction(action);
    setShowQuantityDialog(true);
  };

  const confirmDelete = async () => {
    if (selectedProduct) {
      try {
        await deleteProductById(selectedProduct.id);
        fetchAllProducts(limit, page, search);
      } catch (error) {
        console.error("Error deleting product:", error);
      }
      setShowDeleteDialog(false);
    }
  };

  const closeQuantityDialog = () => {
    setShowQuantityDialog(false);
    setQuantityProduct(null);
    setQuantityAction(null);
  };

  const handleSearch = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);
    fetchAllProducts(limit, page, newSearch);
  };

  return (
    <div className="w-full">
      <PagePath2
        title="Product List"
        showSearch={true}
        searchTerm={search}
        handleSearchTerm={handleSearch}
        addButtonLink="/products/addProduct"
        addButtonText="Add"
      />
      
      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title={`Are you sure you want to delete ${selectedProduct?.productName}?`}
        confirmText="Delete"
      />
      <ProductConfirmationDialog
        isOpen={showQuantityDialog}
        onClose={closeQuantityDialog}
        onConfirm={async (quantity) => {
          if (quantityAction === "add") {
            await addProductQuantityById(quantityProduct?.id, {
              quantity: quantity,
            });
          } else if (quantityAction === "remove") {
            if (quantity > quantityProduct?.availableProductQuantity) {
              toast.error("Cannot remove more than available quantity!");
              return;
            }
            await removeProductQuantityById(quantityProduct?.id, {
              quantity: quantity,
            });
          }

          fetchAllProducts(limit, page, search);
          closeQuantityDialog();
        }}
        title={
          quantityAction === "add"
            ? `Add Product Quantity`
            : `Remove Product Quantity`
        }
        confirmText={quantityAction === "add" ? "Add" : "Remove"}
        cancelText="Cancel"
        confirmColor="#FF6584"
        totalAvailableQuantity={quantityProduct?.availableProductQuantity || 0}
        branchQuantity={quantityProduct?.branchQuantity || 0}
        operation={quantityAction}
      />

      {/* Product List Table */}
      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full">
        <div className="w-full max-h-[500px] overflow-auto scrollbar-hide">
          <table className="w-full rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4 text-left w-[20%]">Product Name</th>
                <th className="p-4">Available Product Quantity</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {allProducts?.products?.map((product, index) => (
                <tr
                  key={product.id}
                  className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF]"
                >
                  <td className="p-4 text-center">
                    {index + 1 + (page - 1) * limit}
                  </td>
                  <td className="py-4">
                    <td className="py-4 text-center">
                      <div className="flex items-center gap-4">
                        <img
                          src={product?.image || productImg}
                          alt={product?.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <span className="text-left">{product?.productName}</span>
                      </div>
                    </td>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2 justify-center items-center">
                      {product.availableProductQuantity}
                      <p
                        className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]"
                        onClick={() => handleQuantityClick(product, "add")}
                      >
                        +Add
                      </p>
                      <p
                        className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]"
                        onClick={() => handleQuantityClick(product, "remove")}
                      >
                        -Remove
                      </p>
                    </div>
                  </td>
                  <td className="p-4 mt-8 flex justify-center  gap-3">
                    <Link to={`/products/assignBranch/${product.id}`}>
                      <p className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        Assign to Branch
                      </p>
                    </Link>
                    <Link to={`/products/viewProduct/${product.id}`}>
                      <button className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        <VscEye />
                      </button>
                    </Link>
                    <Link to={`/products/editProduct/${product.id}`}>
                      <button className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        <FaEdit />
                      </button>
                    </Link>
                    <button
                      className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]"
                      onClick={() => handleDeleteClick(product)}
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {allProducts?.currentPage && allProducts?.totalProducts ? (
              <>
                Showing {(page - 1) * limit + 1} to{" "}
                {Math.min(page * limit, allProducts.totalProducts)} of{" "}
                {allProducts.totalProducts} Entries
              </>
            ) : (
              "Loading..."
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={allProducts?.currentPage}
              totalPage={allProducts?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
