// import React from "react";
// import AvailableDeliveryBoy from "./AvailableDeliveryBoy";
// import AvailableProductDetails from "./AvailableProductDetails";
// import Navigator from "../../../components/Navigator";
// import useAllBranch from "../../../hooks/Branch/useAllBranch";
// import { useRecoilState } from "recoil";
// import {
//   Allbranches,
//   branchByIdAtom
// } from "../../../state/branches/branchesState";
// import { useEffect } from "react";
// import { useParams } from "react-router-dom";

// const ViewBranchInfo = () => {
//   const { SearchByBranch } = useAllBranch();
//   const [branchById, setBranchById] = useRecoilState(branchByIdAtom);
//   const { id } = useParams();

//   useEffect(() => {
//     if (id) {
//       SearchByBranch(id);
//     }
//   }, [id]);

//   // Automatically fetch the branch details when page loads
//   useEffect(() => {
//     const branchId = "your_branch_id_here"; // TODO: You need to pass correct branch ID
//     if (branchId) {
//       SearchByBranch(branchId);
//     }
//   }, []);
//   // const infoData = [
//   //   { label: "Phone Number:", value: "+919876543210" },
//   //   { label: "Branch Name:", value: "Supply Wing" },
//   //   { label: "Branch Manager Name:", value: "Wade Warren" },
//   //   { label: "Email:", value: "example@email.com" },
//   //   { label: "Service Pin Code:", value: "39495, 32564, 54698, 48744" },
//   //   { label: "Total Staff:", value: "12" },
//   //   { label: "Open Since:", value: "January 2019" }
//   // ];

//   const infoData = [
//     { label: "Phone Number:", value: branchById?.phoneNumber || "N/A" },
//     { label: "Branch Name:", value: branchById?.branchName || "N/A" },
//     {
//       label: "Branch Manager Name:",
//       value: branchById?.branchManagerName || "N/A"
//     },
//     { label: "Email:", value: branchById?.email || "N/A" },
//     { label: "Service Pin Code:", value: branchById?.servicePinCode || "N/A" },
//     { label: "Total Staff:", value: branchById?.totalStaff || "N/A" },
//     { label: "Open Since:", value: branchById?.openSince || "N/A" }
//   ];

//   if (!branchById) {
//     return <div>Loading branch details...</div>;
//   }

//   return (
//     <div className="grid gap-6">
//       <Navigator to="/branch" title="View Branch Info" />

//       <div className="w-full p-6 rounded-lg mx-auto overflow-y-auto bg-[#FFFFFF]">
//         <div className="grid gap-6">
//           {infoData.map((item, index) => (
//             <dl key={index} className="flex gap-2 rounded">
//               <dt className="py-4 text-xl font-medium font-poppins">
//                 {item.label}
//               </dt>
//               <dd className="px-4 py-5 text-base font-normal font-poppins">
//                 {item.value}
//               </dd>
//             </dl>
//           ))}

//           <AvailableDeliveryBoy
//             containerClass="h-[233px]"
//             tableContainerClass="h-48 overflow-hidden"
//             paginationWrapperClass="hidden"
//             NavigatorWrapperClass="hidden"
//             seeAllWrapperClass="block"
//           />
//           <AvailableProductDetails
//             containerClass="h-[233px]"
//             tableContainerClass="h-48 overflow-hidden"
//             paginationWrapperClass="hidden"
//             NavigatorWrapperClass="hidden"
//             seeAllWrapperClass="block"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewBranchInfo;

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

  // const infoData = [
  //   { label: "Phone Number:", value: branch?.phoneNumber || "N/A" },
  //   { label: "Address:", value: branch?.address || "N/A" },
  //   { label: "Service Pin Code:", value: branch?.servicePinCode || "N/A" },
  //   { label: "Email:", value: branchData?.emailAddress || "N/A" },
  //   {
  //     label: "Service Pin Code:",
  //     value: branchData?.servicePinCode || "N/A"
  //   },
  //   { label: "Total Staff:", value: branch?.totalStaff || "N/A" },
  //   { label: "Open Since:", value: branch?.openSince || "N/A" }
  // ];

  const infoData = [
    { label: "Phone Number:", value: branch?.phoneNumber || "N/A" },
    { label: "Address:", value: branch?.address || "N/A" },
    { label: "Service Pin Code:", value: branch?.servicePinCode || "N/A" }
    // Access delivery boy email from the correct location
    // {
    //   label: "Email:",
    //   value: availableDeliveryBoys?.[0]?.emailAddress || "N/A"
    // },
    // { label: "Service Pin Code:", value: branch?.servicePinCode || "N/A" },
    // { label: "Total Staff:", value: branch?.totalStaff || "N/A" },
    // { label: "Open Since:", value: branch?.openSince || "N/A" }
  ];

  if (!branch) {
    return <div>Loading branch details...</div>;
  }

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
