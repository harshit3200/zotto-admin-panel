import { useNavigate } from "react-router-dom";
import Table from "../../../components/Table";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { useEffect, useState } from "react";
import { useRecoilState } from "recoil";
import { branchByIdAtom } from "../../../state/branches/branchesState";
import { useParams } from "react-router-dom";

const productColumns = [
  "Sr.No",
  "Product Code",
  "Brand",
  "Product Name",
  "Size",
  "Available Quantity",
  "Price"
];

const productRows = [
  {
    id: 1,
    code: "WH8746",
    brand: "Whisper",
    name: "Whisper Ultra Soft",
    size: "XL",
    qty: 905,
    price: "₹123"
  },
  {
    id: 2,
    code: "WH8745",
    brand: "Whisper",
    name: "Whisper Ultra Soft",
    size: "L",
    qty: 850,
    price: "₹115"
  },
  {
    id: 3,
    code: "WH8747",
    brand: "Whisper",
    name: "Whisper Ultra Soft",
    size: "XXL",
    qty: 920,
    price: "₹130"
  },
  {
    id: 4,
    code: "WH8748",
    brand: "Whisper",
    name: "Whisper Ultra Nights",
    size: "XL",
    qty: 700,
    price: "₹140"
  },
  {
    id: 5,
    code: "WH8749",
    brand: "Whisper",
    name: "Whisper Bindaz Nights",
    size: "M",
    qty: 600,
    price: "₹110"
  },
  {
    id: 6,
    code: "WH8750",
    brand: "Whisper",
    name: "Whisper Regular",
    size: "S",
    qty: 750,
    price: "₹100"
  },
  {
    id: 7,
    code: "WH8751",
    brand: "Whisper",
    name: "Whisper Fresh Feel",
    size: "L",
    qty: 980,
    price: "₹120"
  },
  {
    id: 8,
    code: "WH8752",
    brand: "Whisper",
    name: "Whisper Dry Comfort",
    size: "M",
    qty: 870,
    price: "₹118"
  },
  {
    id: 9,
    code: "WH8753",
    brand: "Whisper",
    name: "Whisper Max Comfort",
    size: "XXL",
    qty: 640,
    price: "₹135"
  },
  {
    id: 10,
    code: "WH8754",
    brand: "Whisper",
    name: "Whisper Super Clean",
    size: "XL",
    qty: 910,
    price: "₹125"
  }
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
  const { SearchByBranch } = useAllBranch();
  const [branchData] = useRecoilState(branchByIdAtom);

  useEffect(() => {
    if (id) {
      SearchByBranch(id);
    }
  }, [id]);

  const { branch, availableDeliveryBoys, availableProductDetails } =
    branchData || {};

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
              onClick={() => {
                navigate(`/branch/viewbranchinfo/${id}/avaiableproductdetails`);
              }}
              className="text-base underline text-[#FF6584] font-medium cursor-pointer"
            >
              see all
            </p>
          )}
        </div>

        <div
          className={`${tableContainerClass} border border-[#262626] w-full`}
        >
          <Table
            columns={productColumns}
            rows={availableProductDetails}
            tableClass="text-start"
            headerRowClass="bg-[#EEEEEE] text-[#262626] border-b border-[#EEEEEE]"
            thClass="py-3 px-6"
            thTypoClass="text-base text-start"
            rowClass="text-sm border-b border-[#EEEEEE]"
            renderRow={(row, i) => (
              <>
                <td className="py-3 px-6 text-[#262626]">{row.id}</td>
                <td className="py-3 px-6 text-[#262626]">{row.productCode}</td>
                <td className="py-3 px-6 text-[#262626]">{row.brand}</td>
                <td className="py-3 px-6 text-[#262626]">{row.productName}</td>
                <td className="py-3 px-6 text-[#262626]">{row.size}</td>
                <td className="py-3 px-4 flex gap-4 text-[#262626]">
                  {row.availableQuantity}
                  <span className="cursor-pointer text-[#FF6584]">+ Add</span>
                  <span className="cursor-pointer text-[#FF6584]">
                    - Remove
                  </span>
                </td>
                <td className="py-3 px-6 text-[#262626]">{row.price}</td>
              </>
            )}
          />
        </div>

        {/* <Pagination/> */}
        {paginationWrapperClass !== "hidden" && (
          <div className="flex justify-between items-center text-xl text-gray-700 mt-10">
            <span>Showing 1 to 10 of 100 entries</span>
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
