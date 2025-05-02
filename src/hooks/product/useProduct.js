import { useState } from "react";
import useFetch from "../useFetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import {
  productsAtom,
  brandsAtom,
  sizesAtom,
  getProductByIdAtom,
  getBranchesAtom,
  getAvailableProductQuantityByIdAtom,
  availableQuantityOfProductAtom,
} from "../../state/productState/productState";
import { toast } from "react-toastify";

export const useProduct = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [allProducts, setAllProducts] = useRecoilState(productsAtom);
  const [brands, setBrands] = useRecoilState(brandsAtom);
  const [sizes, setSizes] = useRecoilState(sizesAtom);
  const [productById, setProductById] = useRecoilState(getProductByIdAtom);
  const [branches, setBranches] = useRecoilState(getBranchesAtom);
  const [availableProductById, setAvailableProductById] = useRecoilState(
    getAvailableProductQuantityByIdAtom
  );
  const [availableQuantityOfProduct, setAvailableQuantityOfProduct] =
    useRecoilState(availableQuantityOfProductAtom);

  const fetchAllProducts = async (limit, page, search) => {
    setLoading(true);
    setProductById([]);
    setAvailableQuantityOfProduct(null);
    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page,
        search: search,
      });
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}products/getAllProducts?${params}`,
      });
      if (res) {
        setAllProducts(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  const fetchAllBrands = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}products/getAllBrands`,
      });
      if (res) {
        setBrands(res?.brands);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching Brands:", error);
      setLoading(false);
    }
  };

  const fetchAllSizes = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}products/getAllSizes`,
      });
      if (res) {
        setSizes(res?.sizes);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching Sizes:", error);
      setLoading(false);
    }
  };

  const createProduct = async (data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}products/createProduct`,
        data,
      });
      if (res) {
        setLoading(false);
        toast.success("Product Created Successfully");
      }
    } catch (error) {
      console.error("Error creating product:", error);
      setLoading(false);
      toast.error("Error creating Product");
    }
  };

  const getProductById = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}products/getProductById/${id}`,
      });
      if (res) {
        setProductById(res?.product);
      }
    } catch (error) {
      console.error("Error fetching product by ID:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProductById = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "DELETE",
        url: `${conf.apiBaseUrl}products/deleteProductById/${id}`,
      });
      if (res) {
        setLoading(false);
        toast.success(res?.message);
      }
    } catch (error) {
      console.error("Error deleting Product:", error);
      toast.error(
        error.response?.data?.error || "An unexpected error occurred."
      );
      setLoading(false);
    }
  };

  const fetchAllBranches = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}products/getBranchDropdown`,
      });
      if (res) {
        setBranches(res?.branch);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching Brands:", error);
      setLoading(false);
    }
  };

  const getAvailableProductById = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}products/getAvailableProductQuantity/${id}`,
      });
      if (res) {
        setAvailableProductById(res);
      }
    } catch (error) {
      console.error(
        "Error fetching get Available Product Quantity by ID:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const addProductQuantityById = async (id, data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}products/addProductQuantity/${id}`,
        data: data,
      });

      if (res?.success) {
        toast.success(res.message);
      } else {
        console.error("Update failed:", res);
        toast.error(res.message || "Update failed");
      }
    } catch (error) {
      console.error("Error updating:", error);
      toast.error(error?.response?.data?.error || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const removeProductQuantityById = async (id, data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}products/removeProductQuantity/${id}`,
        data: data,
      });

      if (res?.success) {
        toast.success(res.message);
      } else {
        console.error("Update failed:", res);
        toast.error(res.message || "Update failed");
      }
    } catch (error) {
      console.error("Error updating:", error);
      toast.error(error?.response?.data?.error || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableQuantityOfBranch = async (branchId, productId) => {
    setLoading(true);
    const params = new URLSearchParams({
      branchId: branchId,
      productId: productId,
    });
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}products/getAvailableQuantityOfProduct?${params}`,
      });
      console.log("params", params);
      if (res) {
        setAvailableQuantityOfProduct(res);
        return res;
      }
    } catch (error) {
      console.error(
        "Error fetching get Available Product Quantity by ID:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id, data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}products/updateProduct/${id}`,
        data,
      });
      if (res) {
        setLoading(false);
        toast.success(res?.message);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error(
        error.response?.data?.message || "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };

  const assignProductToBranch = async (data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}products/assignProductToBranch`,
        data,
      });

      if (res?.success) {
        toast.success(res.message);
      } else {
        console.error("failed to assign:", res);
        toast.error(res.message || "failed to assign");
      }
    } catch (error) {
      console.error("Error assigning product to branch:", error);
      toast.error(error?.response?.data?.error || "failed to assign");
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchAllProducts,
    fetchAllBrands,
    fetchAllSizes,
    fetchAllBranches,
    getAvailableProductById,
    addProductQuantityById,
    removeProductQuantityById,
    fetchAvailableQuantityOfBranch,
    updateProduct,
    getProductById,
    createProduct,
    deleteProductById,
    assignProductToBranch,
    availableQuantityOfProduct,
    availableProductById,
    productById,
    branches,
    sizes,
    brands,
    allProducts,
    loading,
  };
};

export default useProduct;
