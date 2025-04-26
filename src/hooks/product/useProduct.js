import { useState } from "react";
import useFetch from "../useFetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import {
  productsAtom,
  brandsAtom,
  sizesAtom,
  getProductByIdAtom,
} from "../../state/productState/productState";
import { toast } from "react-toastify";

export const useProduct = () => {
  const [fetchData] = useFetch();

  const [loading, setLoading] = useState(false);
  const [allProducts, setAllProducts] = useRecoilState(productsAtom);
  const [brands, setBrands] = useRecoilState(brandsAtom);
  const [sizes, setSizes] = useRecoilState(sizesAtom);
  const [productById, setProductById] = useRecoilState(getProductByIdAtom);

  // All Products
  const fetchAllProducts = async (limit, page, search) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page,
        searchTitle: search,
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

  // Brands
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

  // Sizes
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

  // Create Product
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

  // Product By ID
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

  return {
    fetchAllProducts,
    fetchAllBrands,
    fetchAllSizes,
    getProductById,
    productById,
    createProduct,
    sizes,
    brands,
    allProducts,
    loading,
  };
};

export default useProduct;
