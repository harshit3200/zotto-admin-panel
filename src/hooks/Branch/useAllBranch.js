import { useState, useEffect } from "react"; // ✅ Correct import
import useFetch from "../useFetch";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import {
  Allbranches,
  branchByIdAtom
} from "../../state/branches/branchesState";

function useAllBranch() {
  const [fetchData] = useFetch();
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [allBranches, setAllBranches] = useRecoilState(Allbranches);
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
        setAllBranches(res?.branches || []);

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

  const updateBranch = async (id, data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `https://womens-care-be.onrender.com/api/branch/updateBranch/${id}`,
        data: {
          branchName: data.branchName,
          branchManagerName: data.branchManagerName,
          email: data.email,
          phoneNumber: data.phoneNumber,
          fullAddress: data.fullAddress,
          servicePincode: data.servicePincode
        }
      });

      if (res?.success) {
        toast.success(res?.message || "Branch updated successfully!");

        // ✅ Refresh branch list after update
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

  const SearchByBranch = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `https://womens-care-be.onrender.com/api/branch/getBranchById/${id}`
      });
      if (res?.success) {
        console.log("Branch details:", res.branch);
        console.log("Available delivery boys:", res.availableDeliveryBoys);
        console.log("Available product details:", res.availableProductDetails);

        setBrancheId({
          branch: res.branch,
          availableDeliveryBoys: res.availableDeliveryBoys || [],
          availableProductDetails: res.availableProductDetails || []
        });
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
    // const updateBranch = async (id, data) => {
    //   setLoading(true);
    //   try {
    //     const res = await fetchData({
    //       method: "PUT",
    //       url: `https://womens-care-be.onrender.com/api/branch/updateBranch/${id}`,
    //       data
    //     });
    //     if (res?.data) {
    //       toast.success("Branch updated successfully!");
    //     }
    //   } catch (error) {
    //     console.error("Error updating branch:", error);
    //     toast.error("Failed to update branch.");
    //   } finally {
    //     setLoading(false);
    //   }
    // };
  };

  return {
    branches,
    addBranch,
    updateBranch,
    SearchByBranch,
    deleteBranch,
    loading,
    error
  };
}

export default useAllBranch;
