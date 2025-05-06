// export default useAllBranch;

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import useFetch from "../useFetch";
import conf from "../../config/index";
import {
  Allbranches,
  branchByIdAtom,
  deliveryboyListAtom,
  ProductDetailsAtom
} from "../../state/branches/branchesState";

function useAllBranch() {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [allBranches, setAllBranches] = useRecoilState(Allbranches);
  const [branchById, setBranchById] = useRecoilState(branchByIdAtom);
  const [deliveryBoys, setDeliveryBoys] = useRecoilState(deliveryboyListAtom);
  const [productDetails, setProductDetails] =
    useRecoilState(ProductDetailsAtom);

  // ✅ Fetch all branches with optional query parameters
  const fetchBranches = async (
    limit = 15,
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
          branch: res.branch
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

  // const getAvailableProductDetails = async (id) => {
  //   setLoading(true);
  //   try {
  //     const res = await fetchData({
  //       method: "GET",
  //       url: `${conf.apiBaseUrl}branch/availableProducts/${id}`
  //     });

  //     if (res?.success) {
  //       setProductDetails(res.products || []);
  //       console.log("Products:", res.products);
  //       return res; // ✅ Return response to use in component
  //     } else {
  //       console.error("Failed to fetch products:", res.message);
  //       return { products: [] };
  //     }
  //   } catch (error) {
  //     console.error("Error fetching products:", error);
  //     setError(error);
  //     return { products: [] };
  //   } finally {
  //     setLoading(false);
  //   }
  // };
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
        url: `${conf.apiBaseUrl}branch/deleteBranch/${id}`,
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
    allBranches,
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
