import useFetch from "../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import { toast } from "react-toastify";
import { bannerAtom, bannerByIdAtom } from "../../state/banner/bannerState";

const useBanner = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [banner, setBanner] = useRecoilState(bannerAtom);
    const [bannerById , setBannerById] = useRecoilState(bannerByIdAtom);
    
    const fetchbanners = async (limit, page) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                limit: limit,
                page: page,
            });
            const res = await fetchData({
                method: "GET",
                url: `https://womens-care-be.onrender.com/api/banner/getAllBanner??${params}`,
            });
            if (res) {
                setBanner(res);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching banners:", error);
            setLoading(false);
        }
    };

    const addBanner = async (data) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "POST",
                url: `${conf.apiBaseUrl}banner/addBanner`,
                data,
            });
            if (res) {
                toast.success(res?.message);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error adding banner:", error);
            toast.error(error.response?.data?.message || "An unexpected error occurred.");
            setLoading(false);
        }
    };

    const fetchBannerById = async (id) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: ` https://womens-care-be.onrender.com/api/banner/getBannerById/${id}`,
            });
            if (res) {
                setBannerById(res?.banner);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching Banner by id:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateBannerById = async (id, data) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}banner/updateBanner/${id}`,
                data,
            });
            if (res) {
                toast.success("Banner updated successfully");
                setLoading(false);
            }
        } catch (error) {
            console.error("Error updating banner:", error);
            toast.error("Failed to update banner");
            setLoading(false);
        }
    };
    const fetchBannerDelete = async (id) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "DELETE",
                url: `${conf.apiBaseUrl}banner/deleteBannerById/${id}`,
                
            });
            if (res) {
                toast.success("Banner deleted successfully");
                setLoading(false);
            }
        } catch (error) {
            console.error("Error deleting banner:", error);
            toast.error("Failed to delete banner");
            setLoading(false);
        }
    };

    const resetBannerdetails =()=>{
        setBannerById(null)
    } 

    return {
       
        banner,
        bannerById,
        fetchbanners,
        addBanner,
        fetchBannerById,
        updateBannerById,
        fetchBannerDelete,
        resetBannerdetails
    };
};

export default useBanner;



//  import useFetch from "../useFetch";
// import { useState } from "react";
// import { useRecoilState } from "recoil";
// import conf from "../../config/index";
// import { toast } from "react-toastify";
// import { bannerAtom, bannerByIdAtom } from "../../state/banner/bannerState";

// const useBanner = () => {
//   const [fetchData] = useFetch();
//   const [loading, setLoading] = useState(false);
//   const [banner, setBanner] = useRecoilState(bannerAtom);
//   const [bannerById, setBannerById] = useRecoilState(bannerByIdAtom);

//   /**
//    * Fetch All Banners
//    * @param {Number} limit
//    * @param {Number} page
//    */
//   const fetchBanners = async (sort = "desc", query = "", page = 1) => {
//     setLoading(true);
//     try {
//       const params = new URLSearchParams({
//         sort: sort,
//         query: query,
//         page: page,
//       });
//       const res = await fetchData({
//         method: "GET",
//         url: `${conf.apiBaseUrl}banner/getAllBanner?${params}`,
//       });
//       if (res?.data) {
//         setBanner(res.data); // Update Recoil state
//         toast.success("Banners fetched successfully!");
//       }
//     } catch (error) {
//       console.error("Error fetching banners:", error);
//       toast.error("Failed to fetch banners.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /**
//    * Add a New Banner
//    * @param {Object} data - Banner data
//    */
//   const addBanner = async (data) => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "POST",
//         url: `${conf.apiBaseUrl}banner/addBanner`,
//         data,
//       });
//       if (res?.data) {
//         toast.success("Banner added successfully!");
//       }
//     } catch (error) {
//       console.error("Error adding banner:", error);
//       toast.error(
//         error.response?.data?.message || "An unexpected error occurred."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   /**
//    * Fetch Banner by ID
//    * @param {String} id - Banner ID
//    */
//   const fetchBannerById = async (id) => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "GET",
//         url: `${conf.apiBaseUrl}banner/getBannerById/${id}`,
//       });
//       if (res?.data) {
//         setBannerById(res.data); // Update Recoil state
//         toast.success("Banner details fetched successfully!");
//       }
//     } catch (error) {
//       console.error("Error fetching Banner by ID:", error);
//       toast.error("Failed to fetch banner details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /**
//    * Update Banner by ID
//    * @param {String} id - Banner ID
//    * @param {Object} data - Updated Banner data
//    */
//   const updateBannerById = async (id, data) => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "PUT",
//         url: `${conf.apiBaseUrl}banner/updateBanner/${id}`,
//         data,
//       });
//       if (res?.data) {
//         toast.success("Banner updated successfully!");
//       }
//     } catch (error) {
//       console.error("Error updating banner:", error);
//       toast.error("Failed to update banner.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /**
//    * Delete Banner by ID
//    * @param {String} id - Banner ID
//    */
//   const deleteBannerById = async (id) => {
//     setLoading(true);
//     try {
//       const res = await fetchData({
//         method: "DELETE",
//         url: `${conf.apiBaseUrl}banner/deleteBanner/${id}`,
//       });
//       if (res?.data) {
//         toast.success("Banner deleted successfully!");
//       }
//     } catch (error) {
//       console.error("Error deleting banner:", error);
//       toast.error("Failed to delete banner.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return {
//     banner,
//     bannerById,
//     loading,
//     fetchBanners,
//     addBanner,
//     fetchBannerById,
//     updateBannerById,
//     deleteBannerById,
//   };
// };

// export default useBanner; 
