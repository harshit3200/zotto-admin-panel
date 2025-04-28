// import { useState, useEffect } from "react"; // ✅ Removed wrong 'use' import
// import useFetch from "../useFetch";
// import { toast } from "react-toastify";
// import { useRecoilState } from "recoil";
// import { branchByIdAtom } from "../../state/branches/branchesState";

// function useAllBranch() {
//   const [fetchData] = useFetch();
//   const [branches, setBranches] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [branchById, setBrancheId] = useRecoilState(branchByIdAtom);

//   // ✅ Define fetchBranches outside useEffect
//   const fetchBranches = async () => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "GET",
//         url: `https://womens-care-be.onrender.com/api/branch/getAllBranches`
//       });
//       if (res) {
//         setBranches(res?.branches || []);
//         setBrancheId(res.branches.id);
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
//       const res = await fetchData({
//         method: "POST",
//         url: `https://womens-care-be.onrender.com/api/branch/createBranch`,
//         data: {
//           id: data.id,
//           branchName: data.branchName,
//           branchManagerName: data.branchManagerName,
//           email: data.email,
//           password: data.password,
//           phoneNumber: data.phoneNumber,
//           fullAddress: data.fullAddress,
//           servicePincode: data.servicePincode
//         }
//       });
//       const newBranchId = res?.id || res?.data?.id;
//       if (res) {
//         toast.success(res?.message || "Branch added successfully!");

//         console.log("New Branch ID:", newBranchId);
//         await fetchBranches(); // ✅ Refresh branches after adding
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

//   // ✅ View branch by ID (now accepts id parameter)
//   const viewBranch = async (id) => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "GET",
//         url: `https://womens-care-be.onrender.com/api/branch/getBranchById/${id}`
//       });
//       if (res) {
//         console.log("Branch details:", res);
//         // You can optionally update branchByIdAtom here if you want
//       }
//     } catch (error) {
//       console.error("Error viewing branch:", error);
//       setError(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { branches, addBranch, viewBranch, loading, error };
// }

// export default useAllBranch;

import { useState, useEffect } from "react"; // ✅ Correct import
import useFetch from "../useFetch";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import { branchByIdAtom } from "../../state/branches/branchesState";

function useAllBranch() {
  const [fetchData] = useFetch();
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [branchById, setBrancheId] = useRecoilState(branchByIdAtom);

  // ✅ Fetch all branches
  const fetchBranches = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `https://womens-care-be.onrender.com/api/branch/getAllBranches`
      });
      if (res) {
        setBranches(res?.branches || []);

        console.log("Branches:", res?.branches);
        console.log("branches length:", res?.branches?.length);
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
      const res = await fetchData({
        method: "POST",
        url: `https://womens-care-be.onrender.com/api/branch/createBranch`,
        data: {
          id: data.newBranch?._id,
          branchName: data.branchName,
          branchManagerName: data.branchManagerName,
          email: data.email,
          password: data.password,
          phoneNumber: data.phoneNumber,
          fullAddress: data.fullAddress,
          servicePincode: data.servicePincode
        }
      });

      if (res) {
        toast.success(res?.message || "Branch added successfully!");

        // ✅ Set branch ID correctly if available
        const newBranchId = res?.newBranch?._id;
        if (newBranchId) {
          setBrancheId(newBranchId);
          console.log("New Branch ID:", newBranchId);
        } else {
          console.warn("No branch ID returned from server");
        }

        await fetchBranches(); // ✅ Refresh branch list after adding
      }
    } catch (error) {
      console.error("Error adding branch:", error);
      toast.error(
        error.response?.data?.message || "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };

  // ✅ View branch by ID
  const SearchByBranch = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `https://womens-care-be.onrender.com/api/branch/getBranchById/${id}`
      });
      if (res) {
        console.log("Branch details:", res);
        console.log("branchById", branchById);
        // Optionally: setBrancheId(res?.id || res?.data?.id);
      }
    } catch (error) {
      console.error("Error viewing branch:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBranch = async (id) => {
    setLoading(true); // Start loading
    try {
      const res = await fetchData({
        method: "DELETE",
        url: `https://womens-care-be.onrender.com/api/branch/deleteBranch/${id}`
      });
      if (res) {
        toast.success(res?.message || "Branch deleted successfully!");

        // ✅ Refresh branches after deleting
        await fetchBranches();
      }
    } catch (error) {
      console.error("Error deleting branch:", error);
      toast.error(error.response?.data?.message || "Failed to delete branch.");
      setError(error);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return { branches, addBranch, SearchByBranch, deleteBranch, loading, error };
}

export default useAllBranch;
