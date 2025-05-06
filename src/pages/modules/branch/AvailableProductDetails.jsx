// import { useNavigate } from "react-router-dom";
// import Table from "../../../components/Table";
// import Navigator from "../../../components/Navigator";
// import useAllBranch from "../../../hooks/Branch/useAllBranch";
// import { useEffect, useState } from "react";
// import { useRecoilState } from "recoil";
// import { branchByIdAtom } from "../../../state/branches/branchesState";
// import { useParams } from "react-router-dom";
// import { ProductDetailsAtom } from "../../../state/branches/branchesState";

// import { productByIdAtom } from "../../../state/branches/branchesState";
// import ProductConfirmationDialog from "../../../utils/ProductConfirmationDialog";

// const productColumns = [
//   "Sr.No",
//   "Product Code",
//   "Brand",
//   "Product Name",
//   "Size",
//   "Available Quantity",
//   "Price"
// ];

// const productRows = [
//   {
//     id: 1,
//     code: "WH8746",
//     brand: "Whisper",
//     name: "Whisper Ultra Soft",
//     size: "XL",
//     qty: 905,
//     price: "₹123"
//   },
//   {
//     id: 2,
//     code: "WH8745",
//     brand: "Whisper",
//     name: "Whisper Ultra Soft",
//     size: "L",
//     qty: 850,
//     price: "₹115"
//   },
//   {
//     id: 3,
//     code: "WH8747",
//     brand: "Whisper",
//     name: "Whisper Ultra Soft",
//     size: "XXL",
//     qty: 920,
//     price: "₹130"
//   },
//   {
//     id: 4,
//     code: "WH8748",
//     brand: "Whisper",
//     name: "Whisper Ultra Nights",
//     size: "XL",
//     qty: 700,
//     price: "₹140"
//   },
//   {
//     id: 5,
//     code: "WH8749",
//     brand: "Whisper",
//     name: "Whisper Bindaz Nights",
//     size: "M",
//     qty: 600,
//     price: "₹110"
//   },
//   {
//     id: 6,
//     code: "WH8750",
//     brand: "Whisper",
//     name: "Whisper Regular",
//     size: "S",
//     qty: 750,
//     price: "₹100"
//   },
//   {
//     id: 7,
//     code: "WH8751",
//     brand: "Whisper",
//     name: "Whisper Fresh Feel",
//     size: "L",
//     qty: 980,
//     price: "₹120"
//   },
//   {
//     id: 8,
//     code: "WH8752",
//     brand: "Whisper",
//     name: "Whisper Dry Comfort",
//     size: "M",
//     qty: 870,
//     price: "₹118"
//   },
//   {
//     id: 9,
//     code: "WH8753",
//     brand: "Whisper",
//     name: "Whisper Max Comfort",
//     size: "XXL",
//     qty: 640,
//     price: "₹135"
//   },
//   {
//     id: 10,
//     code: "WH8754",
//     brand: "Whisper",
//     name: "Whisper Super Clean",
//     size: "XL",
//     qty: 910,
//     price: "₹125"
//   }
// ];

// const AvailableProductDetails = ({
//   containerClass = "",
//   tableContainerClass = "",
//   paginationWrapperClass = "",
//   NavigatorWrapperClass = "",
//   seeAllWrapperClass = ""
// }) => {
//   const navigate = useNavigate();

//   const { id } = useParams();
//   const { getBranchById, getAvailableProductDetails } = useAllBranch();
//   const [productDetails, setProductDetails] =
//     useRecoilState(ProductDetailsAtom);

//   const [productIdAtom, setProductById] = useRecoilState(productByIdAtom);

//   const [showQuantityDialog, setShowQuantityDialog] = useState(false);
//   const [quantityAction, setQuantityAction] = useState(null); // 'add' or 'remove'
//   const [quantityProduct, setQuantityProduct] = useState(null);

//   useEffect(() => {
//     if (id) {
//       getBranchById(id);
//       getAvailableProductDetails(id).then((res) => {
//         // setProductDetails(res);
//         setProductById(res?.products);
//         console.log(res);

//         // setQuantityProduct(res.availableQuantity);
//       });
//     }
//   }, [id]);
//   console.log("pid", productDetails?.availableQuantity);
//   console.log("productDetails", productDetails);

//   const closeQuantityDialog = () => {
//     setShowQuantityDialog(false);
//     setQuantityProduct(null);
//     setQuantityAction(null);
//   };
//   // const { branch, availableDeliveryBoys, availableProductDetails } =
//   //   branchData || {};

//   return (
//     <div className="grid gap-6 bg-[#FFFFFF]">
//       {NavigatorWrapperClass !== "hidden" && (
//         <Navigator
//           to={`/branch/viewbranchinfo/${id}`}
//           title="View Branch Info"
//         />
//       )}

//       <div className={`${containerClass} w-full grid gap-2`}>
//         <div className="flex justify-between">
//           <h1 className="text-xl font-medium font-poppins">
//             Available Product Details:
//           </h1>
//           {seeAllWrapperClass === "block" && (
//             <p
//               onClick={() => {
//                 navigate(`/branch/viewbranchinfo/${id}/avaiableproductdetails`);
//               }}
//               className="text-base underline text-[#FF6584] font-medium cursor-pointer"
//             >
//               see all
//             </p>
//           )}
//         </div>

//         <div
//           className={`${tableContainerClass} border border-[#262626] w-full`}
//         >
//           {productDetails?.length > 0 ? (
//             <Table
//               columns={productColumns}
//               rows={productDetails?.length > 0 ? productDetails : productRows}
//               tableClass="text-start"
//               headerRowClass="bg-gray-300 text-[#262626] border-b border-[#EEEEEE]"
//               thClass="py-3 px-6"
//               thTypoClass="text-base text-start"
//               rowClass="text-sm border-b  border-[#EEEEEE]"
//               renderRow={(row, i) => (
//                 <>
//                   <td className="py-3 px-6 text-[#262626]">{i + 1}</td>
//                   <td className="py-3 px-6 text-[#262626]">
//                     {row.productCode}
//                   </td>
//                   <td className="py-3 px-6 text-[#262626]">{row.brand}</td>
//                   <td className="py-3 px-6 text-[#262626]">
//                     {row.productName}
//                   </td>
//                   <td className="py-3 px-6 text-[#262626]">{row.size}</td>

//                   <td className="py-3 px-4  gap-4 text-[#262626]">
//                     {row.availableQuantity}
//                     {/* <button className=" py-3 px-2 gap-4 cursor-pointer text-[#FF6584]">
//                       +Add
//                     </button>

//                     <button className="py-3 px-2 gap-4 cursor-pointer text-[#FF6584]">
//                       -Remove
//                     </button> */}

//                     <span
//                       onClick={() =>
//                         console.log("code", row.productName, row.id)
//                       }
//                       className="cursor-pointer text-[#FF6584]"
//                     >
//                       + Add
//                     </span>

//                     <span
//                       onClick={() => handleQuantityClick(row, "remove")}
//                       className="cursor-pointer text-[#FF6584]"
//                     >
//                       - Remove
//                     </span>
//                   </td>

//                   <td className="py-3 px-6 text-[#262626]">{row.price}</td>
//                   <ProductConfirmationDialog
//                     isOpen={showQuantityDialog}
//                     onClose={closeQuantityDialog}
//                     onConfirm={async (quantity) => {
//                       if (quantityAction === "add") {
//                         await addProductQuantityById(row?.id, {
//                           quantity: quantity
//                         });
//                       } else if (quantityAction === "remove") {
//                         if (
//                           quantity > quantityProduct?.availableProductQuantity
//                         ) {
//                           toast.error(
//                             "Cannot remove more than available quantity!"
//                           );
//                           return;
//                         }
//                         await removeProductQuantityById(row?.id, {
//                           quantity: quantity
//                         });
//                       }

//                       products(limit, page, search);
//                       closeQuantityDialog();
//                     }}
//                     title={
//                       quantityAction === "add"
//                         ? `Add Product Quantity`
//                         : `Remove Product Quantity`
//                     }
//                     confirmText={quantityAction === "add" ? "Add" : "Remove"}
//                     cancelText="Cancel"
//                     confirmColor="#FF6584"
//                     totalAvailableQuantity={
//                       quantityProduct?.availableProductQuantity || 0
//                     }
//                     branchQuantity={quantityProduct?.branchQuantity || 0}
//                     operation={quantityAction}
//                   />
//                 </>
//               )}
//             />
//           ) : (
//             <div className="flex justify-center items-center h-[100px]">
//               <h1 className="text-xl font-medium font-poppins">
//                 No Available Products
//               </h1>
//             </div>
//           )}
//         </div>

//         {/* <Pagination/> */}
//         {paginationWrapperClass !== "hidden" && (
//           <div className="flex justify-between items-center text-xl text-gray-700 mt-10">
//             <span>Showing 1 to 10 of 100 entries</span>
//             <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
//               <button
//                 className="px-4 py-2 border border-[#FF6584] rounded-lg"
//                 disabled
//               >
//                 Previous
//               </button>
//               <button className="p-2 border rounded-lg bg-[#FF6584] text-white w-[40px]">
//                 1
//               </button>
//               <button className="px-4 py-2 border border-[#FF6584] rounded-lg">
//                 Next
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AvailableProductDetails;
// import { useNavigate } from "react-router-dom";
// import Table from "../../../components/Table";
// import Navigator from "../../../components/Navigator";
// import useAllBranch from "../../../hooks/Branch/useAllBranch";
// import { useEffect, useState } from "react";
// import { useRecoilState } from "recoil";
// import { branchByIdAtom } from "../../../state/branches/branchesState";
// import { useParams } from "react-router-dom";
// import { ProductDetailsAtom } from "../../../state/branches/branchesState";
// import { productByIdAtom } from "../../../state/branches/branchesState";
// import ProductConfirmationDialog from "../../../utils/ProductConfirmationDialog";

// const productColumns = [
//   "Sr.No",
//   "Product Code",
//   "Brand",
//   "Product Name",
//   "Size",
//   "Available Quantity",
//   "Price"
// ];

// const productRows = [
//   {
//     id: 1,
//     code: "WH8746",
//     brand: "Whisper",
//     name: "Whisper Ultra Soft",
//     size: "XL",
//     qty: 905,
//     price: "₹123"
//   },
//   {
//     id: 2,
//     code: "WH8745",
//     brand: "Whisper",
//     name: "Whisper Ultra Soft",
//     size: "L",
//     qty: 850,
//     price: "₹115"
//   },
//   {
//     id: 3,
//     code: "WH8747",
//     brand: "Whisper",
//     name: "Whisper Ultra Soft",
//     size: "XXL",
//     qty: 920,
//     price: "₹130"
//   },
//   {
//     id: 4,
//     code: "WH8748",
//     brand: "Whisper",
//     name: "Whisper Ultra Nights",
//     size: "XL",
//     qty: 700,
//     price: "₹140"
//   },
//   {
//     id: 5,
//     code: "WH8749",
//     brand: "Whisper",
//     name: "Whisper Bindaz Nights",
//     size: "M",
//     qty: 600,
//     price: "₹110"
//   },
//   {
//     id: 6,
//     code: "WH8750",
//     brand: "Whisper",
//     name: "Whisper Regular",
//     size: "S",
//     qty: 750,
//     price: "₹100"
//   },
//   {
//     id: 7,
//     code: "WH8751",
//     brand: "Whisper",
//     name: "Whisper Fresh Feel",
//     size: "L",
//     qty: 980,
//     price: "₹120"
//   },
//   {
//     id: 8,
//     code: "WH8752",
//     brand: "Whisper",
//     name: "Whisper Dry Comfort",
//     size: "M",
//     qty: 870,
//     price: "₹118"
//   },
//   {
//     id: 9,
//     code: "WH8753",
//     brand: "Whisper",
//     name: "Whisper Max Comfort",
//     size: "XXL",
//     qty: 640,
//     price: "₹135"
//   },
//   {
//     id: 10,
//     code: "WH8754",
//     brand: "Whisper",
//     name: "Whisper Super Clean",
//     size: "XL",
//     qty: 910,
//     price: "₹125"
//   }
// ];

// const AvailableProductDetails = ({
//   containerClass = "",
//   tableContainerClass = "",
//   paginationWrapperClass = "",
//   NavigatorWrapperClass = "",
//   seeAllWrapperClass = ""
// }) => {
//   const navigate = useNavigate();

//   const { id } = useParams();
//   const {
//     getBranchById,
//     getAvailableProductDetails,
//     addProductQuantityById,
//     removeProductQuantityById
//   } = useAllBranch();

//   const [productdetail, setProductDetail] = useRecoilState(ProductDetailsAtom);
//   const [productById, setProductById] = useRecoilState(productByIdAtom);

//   ///
//   const [showQuantityDialog, setShowQuantityDialog] = useState(false);
//   const [quantityAction, setQuantityAction] = useState(null); // 'add' or 'remove'
//   const [quantityProduct, setQuantityProduct] = useState(null);

//   /////
//   useEffect(() => {
//     if (id) {
//       getBranchById(id);
//       getAvailableProductDetails(id).then((data) => {
//         setProductDetail(data);
//         setProductById(data?.products);
//       });
//     }
//   }, [id]);
//   //////
//   const handleQuantityClick = (product, action) => {
//     setQuantityProduct(product);
//     setQuantityAction(action);
//     setShowQuantityDialog(true);
//   };

//   const closeQuantityDialog = () => {
//     setShowQuantityDialog(false);
//     setQuantityProduct(null);
//     setQuantityAction(null);
//   };

//   //////////
//   return (
//     <div className="grid gap-6 bg-[#FFFFFF]">
//       {NavigatorWrapperClass !== "hidden" && (
//         <Navigator
//           to={`/branch/viewbranchinfo/${id}`}
//           title="View Branch Info"
//         />
//       )}

//       <div className={`${containerClass} w-full grid gap-2`}>
//         <div className="flex justify-between">
//           <h1 className="text-xl font-medium font-poppins">
//             Available Product Details:
//           </h1>
//           {seeAllWrapperClass === "block" && (
//             <p
//               onClick={() => {
//                 navigate(`/branch/viewbranchinfo/${id}/avaiableproductdetails`);
//               }}
//               className="text-base underline text-[#FF6584] font-medium cursor-pointer"
//             >
//               see all
//             </p>
//           )}
//         </div>

//         <div
//           className={`${tableContainerClass} border border-[#262626] w-full`}
//         >
//           {productdetail?.length > 0 ? (
//             <Table
//               columns={productColumns}
//               rows={productdetail?.length > 0 ? productdetail : productRows}
//               tableClass="text-start"
//               headerRowClass="bg-[#EEEEEE] text-[#262626] border-b border-[#EEEEEE]"
//               thClass="py-3 px-6"
//               thTypoClass="text-base text-start"
//               rowClass="text-sm border-b border-[#EEEEEE]"
//               renderRow={(row, i) => (
//                 <>
//                   <ProductConfirmationDialog
//                     isOpen={showQuantityDialog}
//                     onClose={closeQuantityDialog}
//                     onConfirm={async (quantity) => {
//                       if (quantityAction === "add") {
//                         await addProductQuantityById(row?.id, {
//                           quantity: quantity
//                         });
//                         console.log("quantity", quantity);
//                         console.log("id", row?.id);
//                         console.log("quantityAction", quantityAction);
//                       } else if (quantityAction === "remove") {
//                         if (
//                           quantity > quantityProduct?.availableProductQuantity
//                         ) {
//                           toast.error(
//                             "Cannot remove more than available quantity!"
//                           );
//                           return;
//                         }
//                         await removeProductQuantityById(productdetail?.id, {
//                           quantity: quantity
//                         });
//                       }

//                       getAvailableProductDetails(id);
//                       closeQuantityDialog();
//                     }}
//                     title={
//                       quantityAction === "add"
//                         ? `Add Product Quantity`
//                         : `Remove Product Quantity`
//                     }
//                     confirmText={quantityAction === "add" ? "Add" : "Remove"}
//                     cancelText="Cancel"
//                     confirmColor="#FF6584"
//                     totalAvailableQuantity={
//                       quantityProduct?.availableProductQuantity || 0
//                     }
//                     branchQuantity={quantityProduct?.branchQuantity || 0}
//                     operation={quantityAction}
//                   />
//                   <td className="py-3 px-6 text-[#262626]">{row.id}</td>
//                   <td className="py-3 px-6 text-[#262626]">{i + 1}</td>
//                   <td className="py-3 px-6 text-[#262626]">
//                     {row.productCode}
//                   </td>
//                   <td className="py-3 px-6 text-[#262626]">{row.brand}</td>
//                   <td className="py-3 px-6 text-[#262626]">
//                     {row.productName}
//                   </td>
//                   <td className="py-3 px-6 text-[#262626]">{row.size}</td>
//                   <td className="py-3 px-4 flex gap-4 text-[#262626]">
//                     {row.availableQuantity}
//                     <span
//                       onClick={() => handleQuantityClick(row, "add")}
//                       className="cursor-pointer text-[#FF6584]"
//                     >
//                       + Add
//                     </span>
//                     <span className="cursor-pointer text-[#FF6584]">
//                       - Remove
//                     </span>
//                   </td>
//                   <td className="py-3 px-6 text-[#262626]">{row.price}</td>
//                 </>
//               )}
//             />
//           ) : (
//             <div className="text-center text-lg font-medium">
//               No Product Available
//             </div>
//           )}
//         </div>

//         {/* <Pagination/> */}
//         {paginationWrapperClass !== "hidden" && (
//           <div className="flex justify-between items-center text-xl text-gray-700 mt-10">
//             <span>Showing 1 to 10 of 100 entries</span>
//             <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
//               <button
//                 className="px-4 py-2 border border-[#FF6584] rounded-lg"
//                 disabled
//               >
//                 Previous
//               </button>
//               <button className="p-2 border rounded-lg bg-[#FF6584] text-white w-[40px]">
//                 1
//               </button>
//               <button className="px-4 py-2 border border-[#FF6584] rounded-lg">
//                 Next
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AvailableProductDetails;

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
    addProductQuantityById,
    removeProductQuantityById
  } = useAllBranch();

  const [productDetails, setProductDetails] =
    useRecoilState(ProductDetailsAtom);
  const [productById, setProductById] = useRecoilState(productByIdAtom);

  const [showQuantityDialog, setShowQuantityDialog] = useState(false);
  const [quantityAction, setQuantityAction] = useState(null); // 'add' or 'remove'
  const [quantityProduct, setQuantityProduct] = useState(null);

  const currentPage = 1; // for future dynamic pagination
  const itemsPerPage = 10;

  useEffect(() => {
    if (id) {
      getBranchById(id);
      getAvailableProductDetails(id).then((data) => {
        setProductDetails(data);
        setProductById(data?.products);
      });
    }
  }, [id]);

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
            } else if (quantityAction === "remove") {
              if (quantity > quantityProduct?.availableQuantity) {
                toast.error("Cannot remove more than available quantity!");
                return;
              }
              await removeProductQuantityById(quantityProduct?.id, {
                quantity
              });
            }

            await getAvailableProductDetails(id).then((data) => {
              setProductDetails(data);
              setProductById(data?.products);
            });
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
          totalAvailableQuantity={quantityProduct?.availableQuantity || 0}
          branchQuantity={quantityProduct?.branchQuantity || 0}
          operation={quantityAction}
        />

        <div
          className={`${tableContainerClass} border border-[#262626] w-full`}
        >
          {productDetails?.length > 0 ? (
            <Table
              columns={productColumns}
              rows={productDetails}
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
          <div className="flex justify-between items-center text-xl text-gray-700 mt-10">
            <span>
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {currentPage * itemsPerPage} entries
            </span>
            <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
              <button
                className="px-4 py-2 border border-[#FF6584] rounded-lg"
                disabled
              >
                Previous
              </button>
              <button className="p-2 border rounded-lg bg-[#FF6584] text-white w-[40px]">
                1
              </button>
              <button className="px-4 py-2 border border-[#FF6584] rounded-lg">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AvailableProductDetails;
