import React from "react";
import AvailableDeliveryBoy from "./AvailableDeliveryBoy";
import AvailableProductDetails from "./AvailableProductDetails";
import Navigator from "../../../components/Navigator";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { useRecoilState } from "recoil";
import { branchByIdAtom } from "../../../state/branches/branchesState";

const ViewBranchInfo = () => {
  const [branchById, setBrancheId] = useRecoilState(branchByIdAtom);

  const infoData = [
    { label: "Phone Number:", value: "+919876543210" },
    { label: "Branch Name:", value: "Supply Wing" },
    { label: "Branch Manager Name:", value: "Wade Warren" },
    { label: "Email:", value: "example@email.com" },
    { label: "Service Pin Code:", value: "39495, 32564, 54698, 48744" },
    { label: "Total Staff:", value: "12" },
    { label: "Open Since:", value: "January 2019" }
  ];

  return (
    <div className="grid gap-6">
      <Navigator to="/branch" title="View Branch Info" />

      <div className="w-full p-6 rounded-lg mx-auto overflow-y-auto bg-[#FFFFFF]">
        <div className="grid gap-6">
          {infoData.map((item, index) => (
            <dl key={index} className="flex gap-2 rounded">
              <dt className="py-4 text-xl font-medium font-poppins">
                {item.label}
              </dt>
              <dd className="px-4 py-5 text-base font-normal font-poppins">
                {item.value}
              </dd>
            </dl>
          ))}

          <AvailableDeliveryBoy
            containerClass="h-[233px]"
            tableContainerClass="h-48 overflow-hidden"
            paginationWrapperClass="hidden"
            NavigatorWrapperClass="hidden"
            seeAllWrapperClass="block"
          />
          <AvailableProductDetails
            containerClass="h-[233px]"
            tableContainerClass="h-48 overflow-hidden"
            paginationWrapperClass="hidden"
            NavigatorWrapperClass="hidden"
            seeAllWrapperClass="block"
          />
        </div>
      </div>
    </div>
  );
};

export default ViewBranchInfo;
