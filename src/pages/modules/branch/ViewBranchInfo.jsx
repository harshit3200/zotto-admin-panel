
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useRecoilState } from "recoil";
import Navigator from "../../../components/Navigator";
import AvailableDeliveryBoy from "./AvailableDeliveryBoy";
import AvailableProductDetails from "./AvailableProductDetails";
import useAllBranch from "../../../hooks/Branch/useAllBranch";
import { branchByIdAtom } from "../../../state/branches/branchesState";
import { deliveryboyListAtom } from "../../../state/branches/branchesState";

const ViewBranchInfo = () => {
  const { id } = useParams();
  const { getBranchById, getAvailableDeliveryBoys } = useAllBranch();
  const [branchData, setBranchData] = useRecoilState(branchByIdAtom);

  useEffect(() => {
    if (id) {
      getBranchById(id);
    }
  }, [id]);

  const [availableDeliveryBoys, setAvailableDeliveryBoys] =
    useRecoilState(deliveryboyListAtom);

  const { branch, availableProductDetails } = branchData || {};

  const infoData = [
    { label: "Phone Number:", value: branch?.phoneNumber || "N/A" },
    { label: "Address:", value: branch?.address || "N/A" },
    { label: "Service Pin Code:", value: branch?.servicePinCode || "N/A" }
  ];

  if (!branch) {
    return <div>Loading branch details...</div>;
  }

  return (
    <div className="grid gap-3">
      <Navigator to="/branch" title="View Branch Info" />
      <div className="w-full px-6 rounded-lg mx-auto overflow-y-auto bg-[#FFFFFF]">
        <div className="grid gap-2">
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
            deliveryBoys={availableDeliveryBoys}
            containerClass="h-[233px]"
            tableContainerClass="h-48 overflow-hidden"
            paginationWrapperClass="hidden"
            NavigatorWrapperClass="hidden"
            seeAllWrapperClass="block"
          />
          <AvailableProductDetails
            products={availableProductDetails}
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
