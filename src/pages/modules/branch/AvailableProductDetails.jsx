import { useNavigate, useParams } from "react-router-dom";
import Table from "../../../components/Table";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { useEffect, useState } from "react";
import { useRecoilState } from "recoil";
import {
  branchByIdAtom,
  ProductDetailsAtom,
  productByIdAtom
} from "../../../state/branches/branchesState";
import ProductConfirmationDialog from "../../../utils/ProductConfirmationDialog";
import { toast } from "react-toastify";
import Pagination from "../../../components/Pagination";

const productColumns = [
  "Sr.No",
  "Product Code",
  "Brand",
  "Product Name",
  "Size",
  "Available Quantity",
  "Price"
];

const AvailableProductDetails = ({
  containerClass = "",
  tableContainerClass = "",
  paginationWrapperClass = "",
  NavigatorWrapperClass = "",
  seeAllWrapperClass = ""
}) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    getBranchById,
    getAvailableProductDetails,
    productDetails,
    addProductQuantityById,
    removeProductQuantityById
  } = useAllBranch();

  const [showQuantityDialog, setShowQuantityDialog] = useState(false);
  const [quantityAction, setQuantityAction] = useState(null); 
  const [quantityProduct, setQuantityProduct] = useState(null);
    const [page, setPage] = useState("1");
    const [limit, setLimit] = useState("10");

  useEffect(() => {
    if (id) {
      getBranchById(id);
     getAvailableProductDetails(id);
    }
  }, [id]);
  console.log(productDetails);

  const handleQuantityClick = (product, action) => {
    setQuantityProduct(product);
    setQuantityAction(action);
    setShowQuantityDialog(true);
  };

  const closeQuantityDialog = () => {
    setShowQuantityDialog(false);
    setQuantityProduct(null);
    setQuantityAction(null);
  };

   const onPageChange = (data) => {
    setPage(data);
    getAvailableProductDetails(id,limit, data);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    getAvailableProductDetails(id,data, page);
  };

  return (
    <div className="grid gap-6 bg-[#FFFFFF]">
      {NavigatorWrapperClass !== "hidden" && (
        <Navigator
          to={`/branch/viewbranchinfo/${id}`}
          title="View Branch Info"
        />
      )}

      <div className={`${containerClass} w-full grid gap-2`}>
        <div className="flex justify-between">
          <h1 className="text-xl font-medium font-poppins">
            Available Product Details:
          </h1>
          {seeAllWrapperClass === "block" && (
            <p
              onClick={() =>
                navigate(`/branch/viewbranchinfo/${id}/avaiableproductdetails`)
              }
              className="text-base underline text-[#FF6584] font-medium cursor-pointer"
            >
              see all
            </p>
          )}
        </div>

        {/* Confirmation Dialog Outside the Table Row */}
        <ProductConfirmationDialog
          isOpen={showQuantityDialog}
          onClose={closeQuantityDialog}
          onConfirm={async (quantity) => {
            if (quantityAction === "add") {
              await addProductQuantityById(quantityProduct?.id, { quantity });
               closeQuantityDialog();
            } else if (quantityAction === "remove") {
              if (quantity > quantityProduct?.availableQuantity) {
                toast.error("Cannot remove more than available quantity!");
                closeQuantityDialog();
                return;
              }
              await removeProductQuantityById(quantityProduct?.id, {
                quantity
              })
              closeQuantityDialog();
            }

            await getAvailableProductDetails(id).then((data) => {
              setProductById(data?.products);
            });
           
          }}
          title={
            quantityAction === "add"
              ? `Add Product Quantity`
              : `Remove Product Quantity`
          }
          confirmText={quantityAction === "add" ? "Add" : "Remove"}
          cancelText="Cancel"
          confirmColor="#FF6584"
          totalAvailableQuantity={quantityProduct?.availableQuantity || 0}
          branchQuantity={quantityProduct?.branchQuantity || 0}
          operation={quantityAction}
        />

        <div
          className={`${tableContainerClass} border border-[#262626] w-full`}
        >
          {productDetails?.products?.length > 0 ? (
            <Table
              columns={productColumns}
              rows={productDetails?.products}
              tableClass="text-start"
              headerRowClass="bg-[#EEEEEE] text-[#262626] border-b border-[#EEEEEE]"
              thClass="py-3 px-6"
              thTypoClass="text-base text-start"
              rowClass="text-sm border-b border-[#EEEEEE]"
              renderRow={(row, i) => (
                <>
                  <td className="py-3 px-6 text-[#262626]">{i + 1}</td>
                  <td className="py-3 px-6 text-[#262626]">
                    {row.productCode}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">{row.brand}</td>
                  <td className="py-3 px-6 text-[#262626]">
                    {row.productName}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">{row.size}</td>
                  <td className="py-3 px-4 flex gap-4 text-[#262626]">
                    {row.availableQuantity}
                    <span
                      onClick={() => handleQuantityClick(row, "add")}
                      className="cursor-pointer text-[#FF6584]"
                    >
                      + Add
                    </span>
                    <span
                      onClick={() => handleQuantityClick(row, "remove")}
                      className="cursor-pointer text-[#FF6584]"
                    >
                      - Remove
                    </span>
                  </td>
                  <td className="py-3 px-6 text-[#262626]">{row.price}</td>
                </>
              )}
            />
          ) : (
            <div className="text-center mt-5">
              <h1 className="text-xl font-medium">No Product Available</h1>
            </div>
          )}
        </div>

         {paginationWrapperClass !== "hidden" && (
           <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {productDetails.currentPage && productDetails?.totalCount ? (
              <>
                Showing {(productDetails?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  productDetails?.currentPage * limit,
                  productDetails?.totalCount
                )}{" "}
                of {productDetails?.totalCount} Entries
              </>
            ) : (
              "result not found"
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={productDetails?.currentPage}
              totalPage={productDetails?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
        )} 
      </div>
    </div>
  );
};

export default AvailableProductDetails;
