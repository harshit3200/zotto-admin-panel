// import Pagination from "../../../Components/Pagination";
import Navigator from "../../../components/Navigator";
import Table from "../../../components/Table";
import { useNavigate } from "react-router-dom";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { deliveryboyListAtom } from "../../../state/branches/branchesState";
import { useEffect } from "react";
import { useRecoilState } from "recoil";
import { toast } from "react-toastify";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Pagination from "../../../components/Pagination";

const deliveryColumns = [
  "Sr.No",
  "User ID",
  "Delivery Boy Name",
  "Email Address",
  "Phone Number",
  "Address"
];


const AvailableDeliveryBoy = ({
  containerClass = "",
  tableContainerClass = "",
  paginationWrapperClass = "",
  NavigatorWrapperClass = "",
  seeAllWrapperClass = ""
}) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getBranchById, getAvailableDeliveryBoys,deliveryBoys } = useAllBranch();
  const [page, setPage] = useState("1");
  const [limit, setLimit] = useState("10");

  useEffect(() => {
    if (id) {
      getBranchById(id);
      getAvailableDeliveryBoys(id);
    }
  }, [id]);
console.log(deliveryBoys);


  const onPageChange = (data) => {
    setPage(data);
    getAvailableDeliveryBoys(id,limit, data);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    getAvailableDeliveryBoys(id,data, page);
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
            Available Delivery Boy:
          </h1>
          {seeAllWrapperClass === "block" && (
            <p
              onClick={() => {
                navigate(
                  `/branch/viewbranchinfo/${id}/avaiabledeliverydetails`
                );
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
          {deliveryBoys?.deliveryBoys?.length > 0 && (
            <Table
              columns={deliveryColumns}
              rows={deliveryBoys?.deliveryBoys}
              tableClass="text-start"
              headerRowClass="bg-gray-300 text-[#262626] border-b border-[#EEEEEE]"
              thClass="py-3 px-6"
              thTypoClass="text-base text-start"
              rowClass="text-sm border-b border-[#EEEEEE]"
              renderRow={(row, i) => (
                <>
                  <td className="py-3 px-6 text-[#262626]">{i + 1}</td>
                  <td className="py-3 px-6 text-[#262626]">{row.userId}</td>
                  <td className="py-3 px-6 text-[#262626]">
                    {row?.deliveryBoyName}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">
                    {row?.emailAddress}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">
                    {row?.phoneNumber}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">{row?.address}</td>
                </>
              )}
            />
          )}
          {deliveryBoys?.deliveryBoys?.length === 0 && (
            <div className="flex justify-center items-center h-[100px]">
              <h1 className="text-xl font-medium font-poppins">
                No Delivery Boy Found
              </h1>
            </div>
          )}
        </div>
        <div>
          {/* <Pagination/> */}
          {paginationWrapperClass !== "hidden" && 
          (
           <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {deliveryBoys?.currentPage && deliveryBoys?.totalCount ? (
              <>
                Showing {(deliveryBoys?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  deliveryBoys?.currentPage * limit,
                  deliveryBoys?.totalCount
                )}{" "}
                of {deliveryBoys?.totalCount} Entries
              </>
            ) : (
              "result not found"
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={deliveryBoys?.currentPage}
              totalPage={deliveryBoys?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AvailableDeliveryBoy;
