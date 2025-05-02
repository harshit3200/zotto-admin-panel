// import { useState, useEffect } from "react"; // ✅ Correct import
// import useFetch from "../useFetch";
// import { toast } from "react-toastify";
// import { useRecoilState } from "recoil";
// import {
//   Allbranches,
//   branchByIdAtom
// } from "../../state/branches/branchesState";
// import conf from "../../config/index";

// function useAllBranch() {
//   const [fetchData] = useFetch();
//   const [branches, setBranches] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [allBranches, setAllBranches] = useRecoilState(Allbranches);
//   const [branchById, setBrancheId] = useRecoilState(branchByIdAtom);

//   // ✅ Fetch all branches
//   const fetchBranches = async (limit, page, search, sortOrder) => {
//     setLoading(true);
//     try {
//       const params = new URLSearchParams({
//         limit: limit,
//         page: page,
//         search: search,

//         sortOrder: sortOrder
//       });
//       const res = await fetchData({
//         method: "GET",
//         url: `${conf.apiBaseUrl}branch/getAllBranches?${params}`
//       });
//       if (res) {
//         setBranches(res?.branches || []);
//         setAllBranches(res?.branches || []);

//         console.log("Branches:", res?.branches);
//         console.log("branches length:", res?.branches?.length);
//       }
//     } catch (error) {
//       console.error("Error fetching branches:", error);
//       setError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBranches();
//   }, []);

//   // ✅ Add new branch
//   const addBranch = async (data) => {
//     setLoading(true);
//     try {
//       const servicePincodeArray = Array.isArray(data.servicePinCode)
//         ? data.servicePinCode
//         : data.servicePinCode.split(",").map((p) => p.trim());

//       const res = await fetchData({
//         method: "POST",
//         url: `https://womens-care-be.onrender.com/api/branch/createBranch`,
//         data: {
//           id: data.newBranch?._id,
//           branchName: data.branchName,
//           branchManagerName: data.branchManagerName,
//           email: data.email,
//           password: data.password,
//           phoneNumber: data.phoneNumber,
//           fullAddress: data.fullAddress,
//           servicePinCode: servicePincodeArray
//         }
//       });

//       if (res) {
//         toast.success(res?.message || "Branch added successfully!");

//         // ✅ Set branch ID correctly if available
//         const newBranchId = res?.newBranch?._id;
//         if (newBranchId) {
//           setBrancheId(newBranchId);
//           console.log("New Branch ID:", newBranchId);
//         } else {
//           console.warn("No branch ID returned from server");
//         }

//         await fetchBranches(); // ✅ Refresh branch list after adding
//       }
//     } catch (error) {
//       console.error("Error adding branch:", error);
//       toast.error(
//         error.response?.data?.message || "An unexpected error occurred."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateBranch = async (id, data) => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "PUT",
//         url: `https://womens-care-be.onrender.com/api/branch/updateBranch/${id}`,
//         data: {
//           branchName: data.branchName,
//           branchManagerName: data.branchManagerName,
//           email: data.email,
//           phoneNumber: data.phoneNumber,
//           fullAddress: data.fullAddress,
//           servicePincode: data.servicePincode
//         }
//       });

//       if (res?.success) {
//         toast.success(res?.message || "Branch updated successfully!");

//         // ✅ Refresh branch list after update
//         await fetchBranches();
//       } else {
//         toast.error(res?.message || "Failed to update branch.");
//       }
//     } catch (error) {
//       console.error("Error updating branch:", error);
//       toast.error(
//         error.response?.data?.message || "An unexpected error occurred."
//       );
//       setError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const SearchByBranch = async (id) => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "GET",
//         url: `https://womens-care-be.onrender.com/api/branch/getBranchById/${id}`
//       });
//       if (res?.success) {
//         console.log("Branch details:", res.branch);
//         console.log("Available delivery boys:", res.availableDeliveryBoys);
//         console.log("Available product details:", res.availableProductDetails);

//         setBrancheId({
//           branch: res.branch,
//           availableDeliveryBoys: res.availableDeliveryBoys || [],
//           availableProductDetails: res.availableProductDetails || []
//         });
//       } else {
//         console.error("Failed to fetch branch details:", res.message);
//       }
//     } catch (error) {
//       console.error("Error viewing branch:", error);
//       setError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteBranch = async (id) => {
//     setLoading(true); // Start loading
//     try {
//       const res = await fetchData({
//         method: "DELETE",
//         url: `https://womens-care-be.onrender.com/api/branch/deleteBranch/${id}`
//       });
//       if (res) {
//         toast.success(res?.message || "Branch deleted successfully!");

//         // ✅ Refresh branches after deleting
//         await fetchBranches();
//       }
//     } catch (error) {
//       console.error("Error deleting branch:", error);
//       toast.error(error.response?.data?.message || "Failed to delete branch.");
//       setError(error);
//     } finally {
//       setLoading(false); // Stop loading
//     }
//   };

//   return {
//     branches,
//     addBranch,
//     updateBranch,
//     SearchByBranch,
//     deleteBranch,
//     loading,
//     error
//   };
// }

// export default useAllBranch;

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import useFetch from "../useFetch";
import conf from "../../config/index";
import {
  Allbranches,
  branchByIdAtom
} from "../../state/branches/branchesState";

function useAllBranch() {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [allBranches, setAllBranches] = useRecoilState(Allbranches);
  const [branchById, setBranchById] = useRecoilState(branchByIdAtom);

  // ✅ Fetch all branches with optional query parameters
  const fetchBranches = async (
    limit = 10,
    page = 1,
    search = "",
    sortOrder = "desc"
  ) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: limit.toString(),
        page: page.toString(),
        search,
        sortOrder
      });

      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branch/getAllBranches?${params}`
      });

      if (res) {
        setAllBranches(res?.branches || []);
        console.log("Branches:", res?.branches);
      }
    } catch (error) {
      console.error("Error fetching branches:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  // ✅ Add new branch
  const addBranch = async (data) => {
    setLoading(true);
    try {
      const servicePincodeArray = Array.isArray(data.servicePinCode)
        ? data.servicePinCode
        : data.servicePinCode.split(",").map((p) => p.trim());

      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}branch/createBranch`,
        data: {
          id: data.newBranch?._id,
          branchName: data.branchName,
          branchManagerName: data.branchManagerName,
          email: data.email,
          password: data.password,
          phoneNumber: data.phoneNumber,
          fullAddress: data.fullAddress,
          servicePinCode: servicePincodeArray
        }
      });

      if (res) {
        toast.success(res?.message || "Branch added successfully!");

        const newBranchId = res?.newBranch?._id;
        if (newBranchId) {
          setBranchById(newBranchId);
          console.log("New Branch ID:", newBranchId);
        } else {
          console.warn("No branch ID returned from server");
        }

        await fetchBranches();
      }
    } catch (error) {
      console.error("Error adding branch:", error);
      toast.error(
        error.response?.data?.message || "An unexpected error occurred."
      );
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update existing branch
  // const updateBranch = async (id, data) => {
  //   setLoading(true);
  //   try {
  //     const res = await fetchData({
  //       method: "PUT",
  //       url: `${conf.apiBaseUrl}branch/updateBranch/${id}`,
  //       data: {
  //         branchName: data.branchName,
  //         branchManagerName: data.branchManagerName,
  //         email: data.email,
  //         phoneNumber: data.phoneNumber,
  //         fullAddress: data.fullAddress,
  //         servicePincode: data.servicePincode
  //       }
  //     });

  //     if (res?.success) {
  //       toast.success(res?.message || "Branch updated successfully!");
  //       await fetchBranches();
  //     } else {
  //       toast.error(res?.message || "Failed to update branch.");
  //     }
  //   } catch (error) {
  //     console.error("Error updating branch:", error);
  //     toast.error(
  //       error.response?.data?.message || "An unexpected error occurred."
  //     );
  //     setError(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const updateBranch = async (id, data) => {
    setLoading(true);
    try {
      // Build the payload with only non-empty fields
      const updatedData = {};

      if (data.branchName) updatedData.branchName = data.branchName;
      if (data.branchManagerName)
        updatedData.branchManagerName = data.branchManagerName;
      if (data.email) updatedData.email = data.email;
      if (data.phoneNumber) updatedData.phoneNumber = data.phoneNumber;
      if (data.fullAddress) updatedData.fullAddress = data.fullAddress;
      if (
        Array.isArray(data.servicePinCode) &&
        data.servicePinCode.length > 0
      ) {
        // Filter out empty pin codes
        updatedData.servicePinCode = data.servicePinCode.filter(
          (pin) => pin.trim() !== ""
        );
      }

      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}branch/updateBranch/${id}`,
        data: updatedData
      });

      if (res?.success) {
        toast.success(res?.message || "Branch updated successfully!");
        await fetchBranches();
      } else {
        toast.error(res?.message || "Failed to update branch.");
      }
    } catch (error) {
      console.error("Error updating branch:", error);
      toast.error(
        error.response?.data?.message || "An unexpected error occurred."
      );
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Get branch details by ID
  const getBranchById = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branch/getBranchById/${id}`
      });

      if (res?.success) {
        setBranchById({
          branch: res.branch,
          availableDeliveryBoys: res.availableDeliveryBoys || [],
          availableProductDetails: res.availableProductDetails || []
        });

        console.log("Branch details:", res.branch);
      } else {
        console.error("Failed to fetch branch details:", res.message);
      }
    } catch (error) {
      console.error("Error viewing branch:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete branch
  const deleteBranch = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "DELETE",
        url: `${conf.apiBaseUrl}branch/deleteBranch/${id}`
      });

      if (res) {
        toast.success(res?.message || "Branch deleted successfully!");
        await fetchBranches();
      }
    } catch (error) {
      console.error("Error deleting branch:", error);
      toast.error(error.response?.data?.message || "Failed to delete branch.");
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    allBranches,
    branchById,
    fetchBranches,
    addBranch,
    updateBranch,
    getBranchById,
    deleteBranch,
    loading,
    error
  };
}

export default useAllBranch;
