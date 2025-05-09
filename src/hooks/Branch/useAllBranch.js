
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import useFetch from "../useFetch";
import conf from "../../config/index";
import {
  allBranches,
  branchByIdAtom,
  deliveryboyListAtom,
  ProductDetailsAtom
} from "../../state/branches/branchesState";

function useAllBranch() {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [branches, setBranches] = useRecoilState(allBranches);
  const [branchById, setBranchById] = useRecoilState(branchByIdAtom);
  const [deliveryBoys, setDeliveryBoys] = useRecoilState(deliveryboyListAtom);
  const [productDetails, setProductDetails] =
    useRecoilState(ProductDetailsAtom);

  // ✅ Fetch all branches with optional query parameters
  const fetchBranches = async ( limit,page, search) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        searchQuery: search || "",
        limit : limit,
        page: page,
        sortBy: "createdAt",
        sortOrder: "desc",
      });

      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branch/getAllBranches?${params}`
      });

      if (res) {
        setBranches(res);
        console.log(branches);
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
        url: `${conf.apiBaseUrl}branch/createBranch`,
        data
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

  const updateBranch = async (id, data) => {
    setLoading(true);
    try {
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
      console.log(res);
      if (res?.success) {
        setBranchById(res?.branch);
        console.log("Branch details:", res.branch);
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
        method: "PUT",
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
  const getAvailableDeliveryBoys = async (id, limit = 10, page = 1) => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page
      });

      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branch/availableDeliveryBoys/${id}?${params}`
      });

      if (res?.success) {
        return (
          res.deliveryBoys ||
          [] ||
          console.log("Available delivery boys:", res.deliveryBoys)
        );
      } else {
        console.error("Failed to fetch available delivery boys:", res.message);
        return [];
      }
    } catch (error) {
      console.error("Error fetching available delivery boys:", error);
      setError(error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getAvailableProductDetails = async (id, limit = 10, page = 1) => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page
      });

      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branch/availableProducts/${id}?${params}`
      });

      if (res?.success) {
        return (
          res.products ||
          [] ||
          console.log("Available products :", res.products)
        );
      } else {
        console.error("Failed to fetch available products :", res.message);
        return [];
      }
    } catch (error) {
      console.error("Error fetching available products :", error);
      setError(error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const addProductQuantityById = async (id, data) => {
    setLoading(true);
    try {
      const quantity = parseInt(data.quantity);
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}branch/addQuantity/${id}`,
        data: {
          quantity
        }
      });

      if (res?.success) {
        toast.success(res.message || "Quantity added successfully!");
      } else {
        toast.error(res.message || "Failed to add quantity");
      }
    } catch (error) {
      console.error("Error adding quantity:", error);
      toast.error(error?.response?.data?.message || "Add quantity failed");
    } finally {
      setLoading(false);
    }
  };

  const removeProductQuantityById = async (id, data) => {
    setLoading(true);
    const quantity = parseInt(data.quantity);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}branch/removeQuantity/${id}`,
        data: {
          quantity
        }
      });
      if (res?.success) {
        toast.success(res.message || "Quantity removed successfully!");
      } else {
        toast.error(res.message || "Failed to remove quantity");
      }
    } catch (error) {
      console.error("Error remove quantity:", error);
      toast.error(error?.response?.data?.message || "remove quantity failed");
    } finally {
      setLoading(false);
    }
  };
  return {
    branches,
    branchById,
    fetchBranches,
    addBranch,
    updateBranch,
    getBranchById,
    getAvailableDeliveryBoys,
    getAvailableProductDetails,
    removeProductQuantityById,
    addProductQuantityById,
    deleteBranch,

    loading,
    error
  };
}

export default useAllBranch;
