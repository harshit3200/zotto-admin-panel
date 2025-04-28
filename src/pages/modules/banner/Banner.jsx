import React, { useState, useEffect } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import banneroner from "../../../assets/banner-img-one.png";
import BanneronerTwo from "../../../assets/banner-img-two.png";
import banneronerThree from "../../../assets/banner-img-three.png";
import banneronerFour from "../../../assets/banner-img-four.png";
import useBanner from "../../../hooks/banner/useBanner";
import Pagination from "../../../components/Pagination";
import ConfirmationDialog from "../../../utils/ConfirmationDialog";
import PagePath from "../../../components/PagePath";

const customersData = [
  { id: 1, name: "Banner No.1", image: banneroner },
  { id: 2, name: "Banner No.2", image: BanneronerTwo },
  { id: 3, name: "Banner No.3", image: banneronerThree },
  { id: 4, name: "Banner No.4", image: banneronerFour },
];

const Banner = () => {
  const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { fetchbanners, banner, fetchBannerDelete } = useBanner();
  const [selectBanner, setSelectBanner] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    fetchbanners(limit, page);
  }, [limit, page]);

  const onPageChange = (data) => {
    setPage(data);
    fetchbanners(limit, data);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchbanners(data, page);
  };

  const handleDeleteOrder = (banner) => {
    setSelectBanner(banner);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (selectBanner) {
      try {
        await fetchBannerDelete(selectBanner._id);
        fetchbanners(limit, page);
      } catch (error) {
        console.error("Error deleting banner:", error);
      }
      setShowDeleteDialog(false);
    }
  };

  return (
    <>
      {/* <div className="flex justify-between p-6 bg-white shadow-xs rounded-sm items-center">
        <h2 className="text-xl font-semibold">Banner List</h2>
        <Link to="/banner/aadbannerlist">
          <button className="bg-[#FF6584] text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-600">
            <FaPlus /> Add New Banner
          </button>
        </Link>
      </div> */}
      <PagePath text="Banner list" />

      <div className="bg-white p-6 min-h-auto rounded-lg shadow-md mt-2">
        <div className="w-full max-h-[500px] overflow-y-auto scrollbar-hide">
          <table className="w-full rounded-md overflow-hidden">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">Sr. No.</th>
                <th className="p-4">Banner No.</th>
                <th className="p-4">Banner Image</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
           {banner?.banners?.map((item, index) => (
    <tr
      key={item._id}
      className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] items-center"
    >
      {/* Displaying the Sr. No. */}
      <td className="p-4 text-center">{(page - 1) * limit + index + 1}</td>

      {/* Displaying the Banner No. */}
      <td className="p-4 text-center">{item.bannerNo}</td>

      {/* Displaying the Banner Image */}
      <td className="p-4 text-center">
        <img
          src={
            item.images && item.images.length > 0
              ? item.images[0] // Display first image if available
              : item.image // Fallback to single image
          }
          alt={`Banner ${index + 1}`} // Accessibility improvement
          className="h-16 w-auto mx-auto"
        />
      </td>

      {/* Action Buttons (Edit/Delete) */}
      <td className="p-4 flex gap-3 justify-center items-center">
        <Link to={`/banner/editbannerlist/${item._id}`}>
          <button className="text-red-500 hover:text-red-700 cursor-pointer">
            <FiEdit size={20} />
          </button>
        </Link>
        {/* Uncomment below code if delete button is needed */}
        {/* 
        <button
          onClick={() => handleDeleteOrder(item)}
          className="text-red-500 hover:text-red-700 cursor-pointer"
        >
          <FiTrash2 size={20} />
        </button> 
        */}
      </td>
    </tr>
  ))}
</tbody>
          </table>
        </div>

        {/* Pagination Section */}
        <div className="flex justify-between items-center text-lg text-gray-700 mt-10">
          <p className="whitespace-nowrap">
            {banner?.currentPage && banner?.totalBanners ? (
              <>
                Showing {(banner?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(banner?.currentPage * limit, banner?.totalBanners)} of{" "}
                {banner?.totalBanners} Entries
              </>
            ) : (
              "Loading..."
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={banner?.currentPage}
              totalPage={banner?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <ConfirmationDialog
          title="Delete Banner"
          message="Are you sure you want to delete this banner?"
          onConfirm={confirmDelete}
          onCancel={() => setShowDeleteDialog(false)}
        />
      )}
    </>
  );
};

export default Banner;
