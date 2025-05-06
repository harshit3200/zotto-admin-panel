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

const deliveryColumns = [
  "Sr.No",
  "User ID",
  "Delivery Boy Name",
  "Email Address",
  "Phone Number",
  "Address"
];

const deliveryRows = [
  {
    id: 1,
    userId: "UK_RIDER",
    name: "Kamal Verma",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "4517 Washington Ave. M..."
  },
  {
    id: 2,
    userId: "B_Kumar",
    name: "Bijak Kumar",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "2118 Thornridge Cir. Syracuse, Connecticut"
  },
  {
    id: 3,
    userId: "Akash_s",
    name: "Akash Sharma",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "6391 Elgin St. Celina, Delaware"
  },
  {
    id: 4,
    userId: "UK_RIDER",
    name: "Kamal Verma",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "4517 Washington Ave. Manchester, Kentucky 39495"
  },
  {
    id: 5,
    userId: "B_Kumar",
    name: "Bijak Kumar",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "2118 Thornridge Cir. Syracuse, Connecticut"
  },
  {
    id: 6,
    userId: "Akash_s",
    name: "Akash Sharma",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "6391 Elgin St. Celina, Delaware"
  },
  {
    id: 7,
    userId: "UK_RIDER",
    name: "Kamal Verma",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "4517 Washington Ave. Manchester, Kentucky 39495"
  },
  {
    id: 8,
    userId: "B_Kumar",
    name: "Bijak Kumar",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "2118 Thornridge Cir. Syracuse, Connecticut"
  },
  {
    id: 9,
    userId: "Akash_s",
    name: "Akash Sharma",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "6391 Elgin St. Celina, Delaware"
  }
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
  const { getBranchById, getAvailableDeliveryBoys } = useAllBranch();
  const [deliveryboys, setDeliveryboys] = useRecoilState(deliveryboyListAtom);

  // useEffect(() => {
  //   if (id) {
  //     getBranchById(id);
  //   }
  // }, [id]);

  useEffect(() => {
    if (id) {
      getBranchById(id);
      getAvailableDeliveryBoys(id).then((data) => {
        setDeliveryboys(data); // Store only the array, not an object
      });
    }
  }, [id]);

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
          {deliveryboys?.length > 0 && (
            <Table
              columns={deliveryColumns}
              rows={deliveryboys?.length > 0 ? deliveryboys : deliveryRows}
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
                    {row.deliveryBoyName}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">
                    {row.emailAddress}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">
                    {row.phoneNumber}
                  </td>
                  <td className="py-3 px-6 text-[#262626]">{row.address}</td>
                </>
              )}
            />
          )}
          {deliveryboys?.length === 0 && (
            <div className="flex justify-center items-center h-[100px]">
              <h1 className="text-xl font-medium font-poppins">
                No Delivery Boy Found
              </h1>
            </div>
          )}
        </div>
        <div>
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
    </div>
  );
};

export default AvailableDeliveryBoy;
